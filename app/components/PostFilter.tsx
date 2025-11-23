import React from "react";

type PostFilterProps = {
  searchQuerry: string;
  onSearchChange: (valeu: string) => void;
};

const PostFilter = ({ searchQuerry, onSearchChange }: PostFilterProps) => {
  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="Search Posts..."
        value={searchQuerry}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

export default PostFilter;
