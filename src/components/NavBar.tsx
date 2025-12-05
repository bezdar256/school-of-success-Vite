import React from 'react';
import { NavLink } from 'react-router-dom';

const NavBar: React.FC = () => {
  return (
    <nav>
      <NavLink to="/">Главная</NavLink>
      <NavLink to="/videos">Видео</NavLink>
      <NavLink to="/iq">IQ NTCN</NavLink>
      <NavLink to="/terms">Словарь</NavLink>
    </nav>
  );
};

export default NavBar;
