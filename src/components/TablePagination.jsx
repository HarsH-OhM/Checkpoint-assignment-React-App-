// 📌 TablePagination.jsx
export default function TablePagination({ pageNumber, totalPages, onPageChange }) {
  return (
    <div className="flex items-center justify-between mt-6">
      {/* Prev */}
      <button
        onClick={() => onPageChange(Math.max(pageNumber - 1, 1))}
        disabled={pageNumber === 1}
        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50 hover:bg-gray-300"
      >
        Prev
      </button>

      {/* Info */}
      <span className="text-gray-600 font-medium">
        Page {pageNumber} of {totalPages}
      </span>

      {/* Next */}
      <button
        onClick={() => onPageChange(Math.min(pageNumber + 1, totalPages))}
        disabled={pageNumber === totalPages}
        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50 hover:bg-gray-300"
      >
        Next
      </button>
    </div>
  );
}
