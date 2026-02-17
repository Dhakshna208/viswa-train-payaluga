import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import StationSearch from "./StationSearch";

const SearchForm = ({ compact = false }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [source, setSource] = useState(searchParams.get("source") || "");
  const [destination, setDestination] = useState(
    searchParams.get("destination") || ""
  );
  const [date, setDate] = useState(searchParams.get("date") || "");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!source || !destination || !date) {
      setError("Please fill in all fields to search trains.");
      return;
    }
    setError("");
    navigate(
      `/search?source=${encodeURIComponent(source)}&destination=${encodeURIComponent(
        destination
      )}&date=${encodeURIComponent(date)}`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid gap-4 ${compact ? "md:grid-cols-4" : "md:grid-cols-4"}`}
    >
      <StationSearch
        label="From"
        value={source}
        onChange={setSource}
        placeholder="e.g., New Delhi"
      />
      <StationSearch
        label="To"
        value={destination}
        onChange={setDestination}
        placeholder="e.g., Mumbai"
      />
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-700">Date</label>
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-600 focus:outline-none"
        />
      </div>
      <div className="flex flex-col justify-end">
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-700"
        >
          <Search size={18} />
          Search Trains
        </button>
      </div>
      {error ? (
        <p className="md:col-span-4 text-sm text-red-600">{error}</p>
      ) : null}
    </form>
  );
};

export default SearchForm;
