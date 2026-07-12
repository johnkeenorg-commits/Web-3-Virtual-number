/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CreditCard, ArrowRightLeft, Wallet, History, AlertTriangle } from 'lucide-react';

export default function App() {
  const [balance, setBalance] = useState({ gbp: 1250.50, usdt: 450.00 });

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Celo Card Bridge</h1>
        <p className="text-sm text-gray-500">Hybrid FinTech & Web3 Management</p>
      </header>

      {/* Database Constraint Notification */}
      <div className="mb-6 flex items-center gap-3 rounded-lg bg-amber-50 p-4 text-amber-800 border border-amber-200">
        <AlertTriangle className="h-5 w-5" />
        <p className="text-sm">Note: Cloud SQL (PostgreSQL) is currently unavailable. Using Firestore for persistence.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Virtual Card */}
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900">Virtual Card</h2>
            <CreditCard className="h-6 w-6 text-indigo-600" />
          </div>
          <div className="text-3xl font-bold text-gray-900">**** 4421</div>
          <div className="mt-2 text-sm text-gray-500">Balance: £{balance.gbp.toFixed(2)} / {balance.usdt.toFixed(2)} USDT</div>
          <button className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Manage Card</button>
        </div>

        {/* Live FX */}
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900">Live Conversion</h2>
            <ArrowRightLeft className="h-6 w-6 text-emerald-600" />
          </div>
          <div className="text-3xl font-bold text-gray-900">1 GBP = 1.25 USDT</div>
          <div className="mt-2 text-sm text-gray-500">0.5% Fee included</div>
        </div>

        {/* Wallet Withdraw */}
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900">Celo Off-Ramp</h2>
            <Wallet className="h-6 w-6 text-purple-600" />
          </div>
          <button className="w-full rounded-lg border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-800 hover:bg-purple-100">Withdraw to Wallet</button>
        </div>
      </div>

      {/* Transaction History */}
      <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900">Transaction History</h2>
            <History className="h-5 w-5 text-gray-400" />
        </div>
        <p className="text-sm text-gray-500">No transactions yet.</p>
      </div>
    </div>
  );
}
