import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Sun, Moon, Monitor, Check } from 'lucide-react';
import { useTheme } from '../ThemeContext';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);

  const { theme, changeTheme } = useTheme();

  const closeMenu = () => setMenuOpen(false);

  const themeOptions = [
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'system', label: 'System', icon: Monitor },
  ];

  const selectedTheme = themeOptions.find((option) => option.value === theme);
  const SelectedIcon = selectedTheme.icon;

  return (
    <nav className="navbar">
      <NavLink to="/" className="logo" onClick={closeMenu}>
        ifti<span>.dev</span>
      </NavLink>

      <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/work" onClick={closeMenu}>Work</NavLink>
        <NavLink to="/experience" onClick={closeMenu}>Experience</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
      </div>

      <div className="nav-right">
        {/* Theme selector */}
        <div className="theme-selector">
          <button
            className="theme-toggle"
            onClick={() => setThemeOpen(!themeOpen)}
            aria-label="Change theme"
            aria-expanded={themeOpen}
          >
            <SelectedIcon size={18} />
          </button>

          {themeOpen && (
            <div className="theme-dropdown">
              <p className="theme-dropdown-label">Appearance</p>

              {themeOptions.map((option) => {
                const Icon = option.icon;

                return (
                  <button
                    key={option.value}
                    className={`theme-option ${theme === option.value ? 'selected' : ''}`}
                    onClick={(event) => {
                    changeTheme(option.value, event);
                    setThemeOpen(false);
                  }}
                  >
                    <Icon size={16} />
                    <span>{option.label}</span>
                    {theme === option.value && <Check size={15} />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="nav-status">
          <span className="status-dot"></span>
          Open to opportunities
        </div>
      </div>

      

      <button
        className="nav-menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </nav>
  );
}

export default Navbar;