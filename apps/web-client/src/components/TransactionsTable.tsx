import { useMemo, memo } from "react";
import { ArrowDownLeft, ArrowUpRight, Search } from "lucide-react";
import { Badge } from "./ui/Badge";
import { Input } from "./ui/Input";

interface Transaction {
  id: string;
  date: string;
  counterparty: string;
  amount: number;
  type: "DEBIT" | "CREDIT";
  status: "POSTED" | "PENDING" | "FAILED";
}

// Mock Data moved outside component to ensure reference stability
const MOCK_DATA: Transaction[] = [
  { id: "1", date: "2023-10-24", counterparty: "Netflix Subscription", amount: 15.99, type: "DEBIT", status: "POSTED" },
  { id: "2", date: "2023-10-23", counterparty: "Payroll Deposit", amount: 3500.00, type: "CREDIT", status: "POSTED" },
  { id: "3", date: "2023-10-22", counterparty: "Starbucks", amount: 5.40, type: "DEBIT", status: "POSTED" },
  { id: "4", date: "2023-10-21", counterparty: "John Smith", amount: 50.00, type: "DEBIT", status: "PENDING" },
  { id: "5", date: "2023-10-20", counterparty: "Amazon AWS", amount: 120.50, type: "DEBIT", status: "POSTED" },
];

// 1. Memoized Row Component
// This prevents every single row from re-rendering if only one row changes
// or if the parent re-renders but props stay the same.
const TransactionRow = memo(({ txn }: { txn: Transaction }) => (
  <tr className="bg-gray-900/50 hover:bg-gray-800/50 transition-colors">
    <td className="px-6 py-4 font-medium whitespace-nowrap">{txn.date}</td>
    <td className="px-6 py-4">
      <div className="flex items-center gap-2">
        <div className={`p-1 rounded-full ${txn.type === 'CREDIT' ? 'bg-green-900/20 text-green-400' : 'bg-gray-800 text-gray-400'}`}>
          {txn.type === 'CREDIT' ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
        </div>
        <span className="text-gray-200">{txn.counterparty}</span>
      </div>
    </td>
    <td className="px-6 py-4">
      <Badge variant={txn.status === 'POSTED' ? 'success' : 'warning'}>
        {txn.status}
      </Badge>
    </td>
    <td className={`px-6 py-4 text-right font-semibold ${txn.type === 'CREDIT' ? 'text-green-400' : 'text-white'}`}>
      {txn.type === 'DEBIT' ? '-' : '+'} ${txn.amount.toFixed(2)}
    </td>
  </tr>
));

export const TransactionsTable = () => {
  // 2. Expensive Calculations (Sorting/Filtering)
  // useMemo ensures we don't re-sort the array on every render unless MOCK_DATA changes
  const sortedData = useMemo(() => {
    return [...MOCK_DATA].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
          <Input placeholder="Search transactions..." className="pl-9" />
        </div>
      </div>

      <div className="relative overflow-x-auto rounded-lg border border-gray-800">
        <table className="w-full text-left text-sm text-gray-400">
          <thead className="bg-gray-900 text-xs uppercase text-gray-400">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {sortedData.map((txn) => (
              <TransactionRow key={txn.id} txn={txn} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};