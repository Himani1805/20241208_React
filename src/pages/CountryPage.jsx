import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCountryByName } from "../services/countriesApi";

const CountryPage = () => {
  const { countryName } = useParams();
  const [country, setCountry] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    async function load() {
      setLoading(true);
      setCountry(null);
      setError("");
      try {
        const data = await getCountryByName(countryName);
        if (!alive) return;
        if (!data) setError("Country not found");
        else setCountry(data);
      } catch (err) {
        if (alive) setError(err?.message || "Country not found");
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, [countryName]);

  if (loading) return <p className="status-box">Loading...</p>;

  if (error || !country) {
    return (
      <div className="details">
        <div className="status-box error">
          <p>{error || "Country not found"}</p>
          <Link to="/">Go back</Link>
        </div>
      </div>
    );
  }

  const { name, flags, population, region, capital, subregion, currencies, languages, borders, area } =
    country;
  const currencyName = currencies ? Object.values(currencies)[0]?.name : "N/A";
  const languageNames = languages ? Object.values(languages).join(", ") : "N/A";
  const capitalLabel = Array.isArray(capital) ? capital.join(", ") : capital || "N/A";
  const native =
    Object.values(name.nativeName || {})[0]?.common ||
    Object.values(name.nativeName || {})[0]?.official ||
    "N/A";

  return (
    <main className="details">
      <Link className="back-link" to="/">
        ← Back to all countries
      </Link>
      <div className="details-card">
        <img className="details-flag" src={flags?.png || flags?.svg} alt={name?.common} />
        <div>
          <p className="eyebrow">{region || "World"}</p>
          <h1>{name.common}</h1>
          <p className="official">{name.official}</p>
          <div className="details-grid">
            <div>
              <span>Native name</span>
              <strong>{native}</strong>
            </div>
            <div>
              <span>Population</span>
              <strong>{(population || 0).toLocaleString()}</strong>
            </div>
            <div>
              <span>Subregion</span>
              <strong>{subregion || "N/A"}</strong>
            </div>
            <div>
              <span>Capital</span>
              <strong>{capitalLabel}</strong>
            </div>
            <div>
              <span>Currency</span>
              <strong>{currencyName}</strong>
            </div>
            <div>
              <span>Languages</span>
              <strong>{languageNames}</strong>
            </div>
            <div>
              <span>Area</span>
              <strong>{area ? `${area.toLocaleString()} km²` : "N/A"}</strong>
            </div>
            <div>
              <span>Borders</span>
              <strong>{borders?.length ? borders.join(", ") : "None"}</strong>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CountryPage;
