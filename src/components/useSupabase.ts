import { createClient } from '@supabase/supabase-js';
import { useState, useEffect, useCallback } from 'react';

// Assuming supabase client is initialized in a separate file as per SUPABASE_INTEGRATION_SUMMARY.md
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// A simple type definition for a transaction based on the schema
export interface Transaction {
  id: string;
  client_name: string;
  amount: number;
  fee: number;
  total_amount: number;
  exchange_rate: number;
  from_currency: string;
  to_currency: string;
  recipient_name: string;
  recipient_phone: string;
  recipient_bank_name?: string;
  recipient_bank_account_number?: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
  updated_at: string;
  notes?: string;
}

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (e: any) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const createTransaction = async (newTransaction: Omit<Transaction, 'id' | 'created_at'>) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('transactions')
        .insert([newTransaction])
        .select();

      if (error) throw error;
      if (data) {
        setTransactions(prev => [data[0], ...prev]);
      }
      return data;
    } catch (e: any) {
      setError(e);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateTransactionStatus = async (transactionId: string, newStatus: 'pending' | 'completed' | 'failed') => {
    setLoading(true);
    try {
      // First, fetch the current transaction to check its status
      const { data: currentTransaction, error: fetchError } = await supabase
        .from('transactions')
        .select('status')
        .eq('id', transactionId)
        .single();

      if (fetchError) throw fetchError;

      // Prevent updates if the transaction is already completed
      if (currentTransaction?.status === 'completed') {
        const completedError = new Error('Completed transactions cannot be modified.');
        setError(completedError);
        console.error(completedError.message);
        return null;
      }

      // Proceed with the update if not completed
      const { data, error } = await supabase
        .from('transactions')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', transactionId)
        .select();

      if (error) throw error;

      if (data) {
        setTransactions(prev => prev.map(t => t.id === transactionId ? data[0] : t));
      }
      return data;
    } catch (e: any) {
      setError(e);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { transactions, loading, error, createTransaction, updateTransactionStatus, fetchTransactions };
}
