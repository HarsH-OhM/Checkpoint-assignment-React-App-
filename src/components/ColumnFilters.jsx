import React from 'react';

export default function ColumnFilters({ search, setSearch, filter, setFilter, sortKey, setSortKey }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-start md:items-end mb-4 text-black">
      
      <label className="flex flex-col items-start text-sm font-medium w-full md:w-64">
        <span className='dark:text-white'>Search By Name</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Name or symbol..."
          className="p-2 border rounded-md mt-1 w-full"
        />
      </label>

      <label className="flex flex-col items-start text-sm font-medium w-full md:w-48">
        <span className='dark:text-white'>Filter By Price % Change</span>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 border rounded-md mt-1 w-full"
        >
          <option value="all">All</option>
          <option value="gainers">Gainers (24h % &gt; 0)</option>
          <option value="losers">Losers (24h % &lt; 0)</option>
        </select>
      </label>

      <label className="flex flex-col items-start text-sm font-medium w-full md:w-56">
        <span className='dark:text-white'>Sort By (Price)</span>
        <select
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value)}
          className="p-2 border rounded-md mt-1 w-full"
        >
          <option value="market_cap_desc">Market Cap (desc)</option>
          <option value="price_asc">Price (asc)</option>
          <option value="price_desc">Price (desc)</option>
          <option value="change_desc">24h % (desc)</option>
        </select>
      </label>

    </div>
  );
}