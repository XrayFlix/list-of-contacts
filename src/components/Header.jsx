import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';

const Header = () => {
  const { favoriteIds } = useContext(FavoritesContext);

  return (
    <header>
      <nav>
        <Link to="/contacts">Контакты</Link>
        <span> Избранных: {favoriteIds.length}</span>
      </nav>
    </header>
  );
};

export default Header;