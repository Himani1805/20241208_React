import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const CountryPage = () => {
  const { countryName } = useParams();
  const [country, setCountry] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    async function load() {
      setCountry(null);
      setError("");
      try {
        const res = await axios.get(
          `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fullText=true`
        );
        if (alive) setCountry(res.data?.[0] || null);
      } catch {
        try {
          const res = await axios.get(
            `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}`
          );
          if (alive) setCountry(res.data?.[0] || null);
        } catch (err) {
          if (alive) setError(err?.response?.data?.message || "Country not found");
        }
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, [countryName]);

  if (error) {
    return (
      <div className="details">
        <p className="status error">{error}</p>
        <Link to="/">Go Back</Link>
      </div>
    );
  }

  if (!country) return <p className="status">Loading...</p>;

  const { name, flags, population, region, capital, subregion, currencies, languages, borders } =
    country;
  const currencyName = currencies ? Object.values(currencies)[0]?.name : "N/A";
  const languageNames = languages ? Object.values(languages).join(", ") : "N/A";
  const capitalLabel = Array.isArray(capital) ? capital.join(", ") : capital || "N/A";

  return (
    <div className="details">
      <img
        className="details-flag"
        src={flags?.png || flags?.svg}
        alt={name?.common}
      />
      <h1>{name.common}</h1>
      <p>
        <strong>Native name:</strong>{" "}
        {Object.values(name.nativeName || {})[0]?.common || "N/A"}
      </p>
      <p>
        <strong>Population:</strong> {(population || 0).toLocaleString()}
      </p>
      <p>
        <strong>Region:</strong> {region || "N/A"}
      </p>
      <p>
        <strong>Sub Region:</strong> {subregion || "N/A"}
      </p>
      <p>
        <strong>Capital:</strong> {capitalLabel}
      </p>
      <p>
        <strong>Currency:</strong> {currencyName}
      </p>
      <p>
        <strong>Languages:</strong> {languageNames}
      </p>
      <p>
        <strong>Border Countries:</strong> {borders ? borders.join(", ") : "N/A"}
      </p>
      <Link to="/">Go Back</Link>
    </div>
  );
};

export default CountryPage;
