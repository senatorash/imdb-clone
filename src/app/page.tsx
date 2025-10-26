import Results from "./components/Results";

const API_KEY = process.env.API_KEY;
type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
const Home = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const genre = params.genre || "fetchTrending";
  const res = await new Promise<Response>((resolve) => {
    setTimeout(async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3${
          genre === `fetchTopRated` ? `/movie/top_rated` : `/trending/all/week`
        }?api_key=${API_KEY}&language=en-US&page=1`,
        {
          next: { revalidate: 1000 },
        }
      );
      resolve(response);
    }, 2000);
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  const results = data.results;
  return (
    <div>
      <Results results={results} />
    </div>
  );
};

export default Home;
