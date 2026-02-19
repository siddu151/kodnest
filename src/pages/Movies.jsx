import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API_KEY = "d5532af3";
const OMDB_URL = "https://www.omdbapi.com/";

export default function Movies() {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(null);
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const a = JSON.parse(localStorage.getItem("auth") || "{}");
    setAuth(a);
  }, []);

  function handleLogout() {
    localStorage.removeItem("auth");
    navigate("/login");
  }

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `${OMDB_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query.trim())}`
      );
      const data = await res.json();
      if (data.Response === "True") {
        setMovies(data.Search || []);
      } else {
        setMovies([]);
        setError(data.Error || "No results found.");
      }
    } catch (err) {
      setError("Failed to fetch movies.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <h1 className="text-xl font-bold text-red-600">Movies</h1>
        <div className="flex items-center gap-4">
          <span className="text-zinc-400 text-sm">{auth?.name || auth?.email}</span>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex gap-2 max-w-xl">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies..."
              className="flex-1 p-3 rounded-lg bg-zinc-800 border border-white/10 outline-none focus:ring-2 focus:ring-red-600"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold disabled:opacity-50 transition"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </form>

        {error && (
          <p className="text-red-400 mb-4">{error}</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {movies.map((m) => (
            <div
              key={m.imdbID}
              className="bg-zinc-800/50 rounded-xl overflow-hidden border border-white/10 hover:border-red-600/50 transition"
            >
              <img
                src={m.Poster !== "N/A" ? m.Poster : "https://via.placeholder.com/300x450?text=No+Poster"}
                alt={m.Title}
                className="w-full aspect-[2/3] object-cover"
              />
              <div className="p-3">
                <h3 className="font-semibold text-sm line-clamp-2">{m.Title}</h3>
                <p className="text-zinc-400 text-xs mt-1">{m.Year} · {m.Type}</p>
              </div>
            </div>
          ))}
        </div>

        {!loading && !error && movies.length === 0 && query && (
          <p className="text-zinc-500 text-center py-8">No movies found. Try another search.</p>
        )}
        {!query && !loading && (
          <p className="text-zinc-500 text-center py-8">Search for movies above.</p>
        )}
      </div>
    </div>
  );
}
