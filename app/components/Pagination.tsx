import React from "react";

type PaginationProps = {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  totalPages,
  currentPage,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div>
      <div className="flex  justify-center gap-2 mt-8">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            className={`px-3 py-1 rounded cursor-pointer ${currentPage === index + 1 ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-200"}`}
            onClick={() => onPageChange(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <p className="text-center mt-3 text-sm text-gray-300">View more pages</p>
    </div>
  );
};

export default Pagination;
