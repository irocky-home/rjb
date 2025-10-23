import React from 'react';
import { Transaction } from './useSupabase';

interface TransactionPDFPreviewProps {
  transaction: Transaction | null;
  companyName?: string;
}

const TransactionPDFPreview: React.FC<TransactionPDFPreviewProps> = ({
  transaction,
  companyName = "RJB TRANZ",
}) => {
  if (!transaction) {
    return (
      <div className="p-8 border rounded-lg max-w-2xl mx-auto bg-white text-gray-500">
        <p>No transaction selected or data available.</p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="p-8 border rounded-lg max-w-2xl mx-auto bg-white text-gray-800 font-sans">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-800">{companyName}</h1>
        <p className="text-lg font-semibold">Transaction Receipt</p>
      </div>

      {/* Meta Info */}
      <div className="flex justify-between mb-6 border-b pb-4">
        <div className="text-sm">
          <p className="font-bold">Transaction ID:</p>
          <p className="font-mono text-xs">{transaction.id}</p>
        </div>
        <div className="text-sm text-right">
          <p className="font-bold">Date:</p>
          <p>{formatDate(transaction.created_at)}</p>
        </div>
      </div>

      {/* Sender and Receiver Details */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="text-lg font-semibold border-b pb-2 mb-3">Sender Details</h2>
          <p><span className="font-medium">Name:</span> {transaction.client_name}</p>
          {/* Assuming client_phone and client_email will be added to Transaction */}
          {/* <p><span className="font-medium">Phone:</span> {transaction.client_phone}</p> */}
          {/* <p><span className="font-medium">Email:</span> {transaction.client_email}</p> */}
        </div>
        <div>
          <h2 className="text-lg font-semibold border-b pb-2 mb-3">Receiver Details</h2>
          <p><span className="font-medium">Name:</span> {transaction.recipient_name}</p>
          <p><span className="font-medium">Phone:</span> {transaction.recipient_phone}</p>
          {transaction.recipient_bank_name && (
            <p><span className="font-medium">Bank:</span> {transaction.recipient_bank_name}</p>
          )}
          {transaction.recipient_bank_account_number && (
            <p><span className="font-medium">Account:</span> {transaction.recipient_bank_account_number}</p>
          )}
        </div>
      </div>

      {/* Financial Summary */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h2 className="text-lg font-semibold mb-4 text-center">Financial Summary</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Amount to Send:</span>
            <span className="font-medium">{transaction.amount.toFixed(2)} {transaction.from_currency}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Fee:</span>
            <span className="font-medium">{transaction.fee.toFixed(2)} {transaction.from_currency}</span>
          </div>
          <div className="flex justify-between font-bold border-t pt-2 mt-2">
            <span>Total Paid:</span>
            <span>{transaction.total_amount.toFixed(2)} {transaction.from_currency}</span>
          </div>
        </div>
        <div className="text-center text-xs text-gray-500 my-4">
          Exchange Rate: 1 {transaction.from_currency} = {transaction.exchange_rate.toFixed(4)} {transaction.to_currency}
        </div>
        <div className="flex justify-between items-center text-xl font-bold bg-blue-100 p-3 rounded">
          <span>Amount Received:</span>
          <span>{(transaction.amount * transaction.exchange_rate).toFixed(2)} {transaction.to_currency}</span>
        </div>
      </div>

      {/* Status */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">Status</p>
        <p className={`font-bold text-lg capitalize`}>{transaction.status}</p>
      </div>

      {/* Footer/Notes */}
      {transaction.notes && (
        <div className="mt-6 border-t pt-4 text-sm text-gray-600">
          <p className="font-bold">Notes:</p>
          <p>{transaction.notes}</p>
        </div>
      )}
    </div>
  );
};

export default TransactionPDFPreview;
