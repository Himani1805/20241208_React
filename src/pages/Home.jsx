import { useEffect, useMemo, useState } from "react";
import Card from "../components/Card";
import { getAllCountries } from "../services/countriesApi";

const Home = () => {
  const [countries, setCountries] = useState([]);
  const [region, setRegion] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await getAllCountries();
        if (alive) setCountries(data);
      } catch (err) {
        if (alive) {
          setCountries([]);
          setError(err?.message || "Failed to load countries");
        }
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, []);

  const regions = useMemo(
    () =>
      [...new Set(countries.map((c) => c.region).filter(Boolean))].sort((a, b) =>
        a.localeCompare(b)
      ),
    [countries]
  );

  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = countries.filter((country) => {
      const matchRegion = region ? country.region === region : true;
      const matchSearch = q
        ? String(country.name?.common || "")
            .toLowerCase()
            .includes(q)
        : true;
      return matchRegion && matchSearch;
    });

    if (sortBy === "population") {
      list = [...list].sort((a, b) => (b.population || 0) - (a.population || 0));
    } else {
      list = [...list].sort((a, b) =>
        String(a.name?.common || "").localeCompare(String(b.name?.common || ""))
      );
    }
    return list;
  }, [countries, region, sortBy, search]);

  return (
    <main className="home">
      <section className="hero">
        <p className="eyebrow">Explore the world</p>
        <h2>Find any country in seconds</h2>
        <p className="hero-copy">
          Search, filter by region, and sort by population — clean cards with flags and key facts.
        </p>
      </section>

      <section className="controls-panel">
        <input
          className="search"
          type="search"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search country"
        />
        <select value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Filter by region">
          <option value="">All regions</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <div className="sort-group">
          <button
            type="button"
            className={sortBy === "name" ? "active" : ""}
            onClick={() => setSortBy("name")}
          >
            Name
          </button>
          <button
            type="button"
            className={sortBy === "population" ? "active" : ""}
            onClick={() => setSortBy("population")}
          >
            Population
          </button>
        </div>
      </section>

      <div className="meta-row">
        {!loading && !error && (
          <p>
            Showing <strong>{filteredCountries.length}</strong> of {countries.length} countries
          </p>
        )}
      </div>

      {loading && (
        <div className="grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="card skeleton" />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="status-box error">
          <p>{error}</p>
          <button type="button" onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && filteredCountries.length === 0 && (
        <div className="status-box">No countries match your filters.</div>
      )}

      {!loading && !error && (
        <div className="grid">
          {filteredCountries.map((country) => (
            <Card key={country.cca3 || country.name.common} country={country} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Home;
