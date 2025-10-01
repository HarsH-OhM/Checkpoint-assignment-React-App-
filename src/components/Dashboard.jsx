import React, { useMemo, useState } from "react";
import useCoins from "../hooks/useCoins";
import CoinTable from "./CoinTable";
import ColumnFilters from "./ColumnFilters";
import ThemeToggle from "./ThemeToggle";
import TablePagination from "./TablePagination";

export default function Dashboard() {
  const [sizePerPage] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const { data, loading, error, totalCount } = useCoins({
    per_page: sizePerPage,
    page_number: pageNumber,
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortKey, setSortKey] = useState("market_cap_desc");

  const totalPages = Math.ceil(totalCount / sizePerPage);

  const filtered = useMemo(() => {
    let marketData = [...data];

    if (search) {
      const q = search.toLowerCase();
      marketData = marketData.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.symbol.toLowerCase().includes(q)
      );
    }

    if (filter === "gainers") {
      marketData = marketData.filter((c) => c.price_change_percentage_24h > 0);
    }
    if (filter === "losers") {
      marketData = marketData.filter((c) => c.price_change_percentage_24h < 0);
    }

    switch (sortKey) {
      case "price_asc":
        marketData.sort((a, b) => a.current_price - b.current_price);
        break;
      case "price_desc":
        marketData.sort((a, b) => b.current_price - a.current_price);
        break;
      case "change_desc":
        marketData.sort(
          (a, b) =>
            b.price_change_percentage_24h - a.price_change_percentage_24h
        );
        break;
      default:
        marketData.sort((a, b) => b.market_cap - a.market_cap);
    }

    return marketData;
  }, [data, search, filter, sortKey]);

  return (
    <div>
      {loading && (
        <div className="flex justify-center items-center py-4 space-x-2">
          <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
          <span className="text-gray-500 text-sm">Loading...</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded">
          <strong>Error:</strong>{" "}
          {error.message || "Something went wrong. Please try again later."}
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="flex justify-end mb-4">
            <ThemeToggle />
          </div>

          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between">
              <ColumnFilters
                search={search}
                setSearch={setSearch}
                filter={filter}
                setFilter={setFilter}
                sortKey={sortKey}
                setSortKey={setSortKey}
              />

              <TablePagination
                pageNumber={pageNumber}
                totalPages={totalPages}
                onPageChange={setPageNumber}
              />
            </div>
          </div>

          <CoinTable coins={filtered} />
        </>
      )}
    </div>
  );
}
