import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Card from "../components/Card";

const ALL_URL =
  "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3";

const Home = () => {
  const [countries, setCountries] = useState([]);
  const [region, setRegion] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(ALL_URL);
        if (alive) setCountries(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        if (alive) {
          setCountries([]);
          setError(err?.response?.data?.message || "Failed to load countries");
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
    } else if (sortBy === "name") {
      list = [...list].sort((a, b) =>
        String(a.name?.common || "").localeCompare(String(b.name?.common || ""))
      );
    }
    return list;
  }, [countries, region, sortBy, search]);

  return (
    <div className="home">
      <div className="controls">
        <input
          className="search"
          type="search"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="">Filter by Region</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <button type="button" onClick={() => setSortBy("population")}>
          Sort by Population
        </button>
        <button type="button" onClick={() => setSortBy("name")}>
          Sort by Name
        </button>
      </div>

      {loading && <p className="status">Loading countries...</p>}
      {!loading && error && <p className="status error">{error}</p>}
      {!loading && !error && filteredCountries.length === 0 && (
        <p className="status">No countries found.</p>
      )}

      <div className="grid">
        {filteredCountries.map((country) => (
          <Card key={country.cca3 || country.name.common} country={country} />
        ))}
      </div>
    </div>
  );
};

export default Home;
