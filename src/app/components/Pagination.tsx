import Link from "next/link";

const Pagination = ({ currentPage }: { currentPage: number }) => {
  return (
    <div className="flex justify-center mt-8 space-x-4 mb-10">
      {currentPage > 1 && (
        <Link
          href={`/?page=${currentPage - 1}`}
          className="px-10 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 dark:bg-amber-500 font-bold"
        >
          Previous
        </Link>
      )}

      <Link
        href={`/?page=${currentPage + 1}`}
        className="px-10 py-2 bg-gray-700 text-white rounded hover:bg-gray-600  dark:bg-amber-500 font-bold"
      >
        Next
      </Link>
    </div>
  );
};
export default Pagination;
