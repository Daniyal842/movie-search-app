"use client"

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import SuggestionsList from "./Suggestionslist";


type SearchFormProps = {
    query: string;
    setQuery: (value: string) => void;
    onSearch: (e: React.FormEvent) => void;
    loading: boolean;
}

export default function SearchForm({ query, setQuery, onSearch, loading }: SearchFormProps) {
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    useEffect(() => {
        if (!query) {
            setSuggestions([]);
            return;
        }

        const timer = setTimeout(async () => {
            try {
                const res = await fetch(`/api/movies?q=${query}`);
                const data = await res.json();
                if (res.ok && data.Search) {
                    setSuggestions(data.Search.slice(0, 5));
                } else {
                    setSuggestions([]);
                }
            } catch (err) {
                setSuggestions([]);
            }
        }, 400);
        return () => clearTimeout(timer);
    }, [query]);



    return (
        <div className="relative">
            <form onSubmit={onSearch} className="flex gap-2 mb-6">
                <input
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setShowSuggestions(true);
                    }}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                    placeholder="Search for movies...."
                    className="flex-1 bg-neutral-800 border border-neutral-700 text-white 
                    focus:outline-none focuse:border-neutral-500 rounded px-4 py-2"
                />
                <button
                    disabled={loading}
                    type="submit"
                    className="bg-red-600 text-white px-4 py-2 hover:bg-red-700 
          disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
                    <Search size={18} />
                    {loading ? "Searching..." : "Search"}
                </button>
            </form>
            {showSuggestions && <SuggestionsList suggestions={suggestions}/>}
        </div>
    );
}