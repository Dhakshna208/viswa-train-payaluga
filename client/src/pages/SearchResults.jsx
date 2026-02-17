import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SearchForm from "../components/SearchForm";
import TrainCard from "../components/TrainCard";
import LoadingSpinner from "../components/LoadingSpinner";
import api from "../services/api";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cached, setCached] = useState(false);

  const query = useMemo(
    () => ({
      source: searchParams.get("source") || "",
      destination: searchParams.get("destination") || "",
      date: searchParams.get("date") || "",
    }),
    [searchParams]
  );

  useEffect(() => {
    const fetchTrains = async () => {
      if (!query.source || !query.destination || !query.date) {
        setError("Please provide source, destination, and date.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await api.get("/api/trains/search", { params: query });
        setTrains(response.data.results || []);
        setCached(Boolean(response.data.cached));
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to fetch trains right now. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTrains();
  }, [query]);

  return (
    <div className="px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-500">
              Search Results
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              {query.source && query.destination
                ? `${query.source} → ${query.destination}`
                : "Plan your trip"}
            </h2>
            {query.date ? (
              <p className="text-sm text-slate-500">Date: {query.date}</p>
            ) : null}
          </div>
          <Link
            to="/"
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
          >
            New Search
          </Link>
        </div>

        <section className="rounded-3xl bg-white p-6 shadow-sm">
          <SearchForm compact />
        </section>

        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-sm text-red-600">
            {error}
          </div>
        ) : trains.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            No trains found for the selected route. Try another search.
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <p>{trains.length} trains found</p>
              {cached ? <p>Cached response</p> : <p>Live response</p>}
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {trains.map((train) => (
                <TrainCard key={`${train.trainNumber}-${train.trainName}`} train={train} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
