import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <Link to="/" className="brand">
        <span className="brand-mark" aria-hidden>
          ◆
        </span>
        <span>
          <strong>Country Finder</strong>
          <small>World atlas</small>
        </span>
      </Link>
      <button type="button" className="theme-btn" onClick={toggleTheme}>
        {theme === "light" ? "Dark mode" : "Light mode"}
      </button>
    </header>
  );
};

export default Header;
