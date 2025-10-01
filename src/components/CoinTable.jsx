import React from 'react'
import { formatCurrency } from '../utils/format'

export default function CoinTable({ coins }) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-left">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            <th className="p-3">#</th>
            <th className="p-3">Name</th>
            <th className="p-3">Price</th>
            <th className="p-3">Market Cap</th>
            <th className="p-3">24h %</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((c) => (
            <tr key={c.id} className="border-t hover:bg-gray-50 dark:hover:bg-gray-900">
              <td className="p-3">{c.market_cap_rank}</td>
              <td className="p-3 flex items-center gap-3">
                <img src={c.image} alt="" className="w-6 h-6 rounded-full" />
                <div>
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{c.symbol.toUpperCase()}</div>
                </div>
              </td>
              <td className="p-3">{formatCurrency(c.current_price)}</td>
              <td className="p-3">{formatCurrency(c.market_cap)}</td>
              <td className={`p-3 ${c.price_change_percentage_24h > 0 ? 'text-green-500' : 'text-red-400'}`}>
                {c.price_change_percentage_24h?.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
