import Card from "./Card";
import Pagination from "./Pagination";

interface Result {
  id: number;
  backdrop_path?: string;
  poster_path?: string;
  overview: string;
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  vote_count: number;
}

interface ResultsProps {
  results: Result[];
  currentPage: number;
}

const Results = ({ results, currentPage }: ResultsProps) => {
  return (
    <div>
      <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 max-w-6xl mx-auto py-4">
        {results.map((result) => (
          <Card key={result.id} results={result} />
        ))}
      </div>

      <div className="flex justify-center mt-8 space-x-4">
        <Pagination currentPage={currentPage} />
      </div>
    </div>
  );
};
export default Results;
