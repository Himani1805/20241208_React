import { Link } from "react-router-dom";

const Card = ({ country }) => {
  const { name, flags, population, region, capital } = country;
  const capitalLabel = Array.isArray(capital) ? capital.join(", ") : capital || "N/A";

  return (
    <article className="card">
      <div className="card-flag-wrap">
        <img src={flags?.png || flags?.svg} alt={flags?.alt || name?.common || "flag"} loading="lazy" />
      </div>
      <div className="card-body">
        <h2>{name?.common}</h2>
        <ul>
          <li>
            <span>Population</span>
            <strong>{(population || 0).toLocaleString()}</strong>
          </li>
          <li>
            <span>Region</span>
            <strong>{region || "N/A"}</strong>
          </li>
          <li>
            <span>Capital</span>
            <strong>{capitalLabel}</strong>
          </li>
        </ul>
        <Link className="card-link" to={`/country/${encodeURIComponent(name.common)}`}>
          More details
        </Link>
      </div>
    </article>
  );
};

export default Card;
