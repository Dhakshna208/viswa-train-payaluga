import { useState, useEffect, useRef } from "react";
import { searchStations } from "../services/api";

const StationSearch = ({ label, value, onChange, placeholder }) => {
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const wrapperRef = useRef(null);

    // Sync internal query with external value (e.g. from URL params)
    useEffect(() => {
        if (value && !query) {
            setQuery(value);
        }
    }, [value]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (query.length < 2) {
                setSuggestions([]);
                return;
            }

            // If query matches a currently selected value, don't re-fetch
            if (query === value || query.includes("(")) return;

            setIsLoading(true);
            try {
                const results = await searchStations(query);
                setSuggestions(results);
                setShowSuggestions(true);
            } catch (err) {
                console.error("Failed to fetch stations", err);
            } finally {
                setIsLoading(false);
            }
        };

        const timeoutId = setTimeout(fetchSuggestions, 300);
        return () => clearTimeout(timeoutId);
    }, [query, value]);

    const handleSelect = (station) => {
        const displayValue = `${station.name} (${station.code})`;
        setQuery(displayValue);
        onChange(station.code);
        setShowSuggestions(false);
    };

    return (
        <div className="flex flex-col gap-2 relative" ref={wrapperRef}>
            <label className="text-sm font-semibold text-slate-700">{label}</label>
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value.toUpperCase())}
                onFocus={() => query.length >= 2 && setShowSuggestions(true)}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-600 focus:outline-none w-full"
                placeholder={placeholder}
            />
            {isLoading && (
                <div className="absolute right-3 bottom-3">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                </div>
            )}
            {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 z-50 mt-1 max-h-60 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
                    {suggestions.map((station) => (
                        <div
                            key={station.code}
                            onClick={() => handleSelect(station)}
                            className="cursor-pointer px-4 py-3 text-sm hover:bg-slate-50 border-b border-slate-100 last:border-none flex justify-between items-center"
                        >
                            <span className="font-medium text-slate-900">{station.name}</span>
                            <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                                {station.code}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default StationSearch;
