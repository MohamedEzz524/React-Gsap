import { NavLink } from 'react-router-dom';
import { logo } from '../assets/images';

const Header = () => {
  return (
    <header className="header">
      <NavLink to="/">
        <img src={logo} alt="logo" className="h-18 w-18 object-contain" />
      </NavLink>
      <nav className="flex gap-7 text-lg font-medium">
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? 'text-blue-600' : 'text-black'
          }
        >
          About
        </NavLink>
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? 'text-blue-600' : 'text-black'
          }
        >
          Projects
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? 'text-blue-600' : 'text-black'
          }
        >
          Contact
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
