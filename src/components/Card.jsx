import { Link } from "react-router-dom";

const Card = ({ country }) => {
  const { name, flags, population, region, capital } = country;
  const capitalLabel = Array.isArray(capital) ? capital.join(", ") : capital || "N/A";

  return (
    <div className="card">
      <img src={flags?.png || flags?.svg} alt={name?.common || "flag"} loading="lazy" />
      <h2>{name?.common}</h2>
      <p>
        <strong>Population:</strong> {(population || 0).toLocaleString()}
      </p>
      <p>
        <strong>Region:</strong> {region || "N/A"}
      </p>
      <p>
        <strong>Capital:</strong> {capitalLabel}
      </p>
      <Link to={`/country/${encodeURIComponent(name.common)}`}>
        <button type="button">More Details</button>
      </Link>
    </div>
  );
};

export default Card;
