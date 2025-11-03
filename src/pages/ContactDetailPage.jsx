import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { contacts } from '../contacts';
import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';

const ContactDetailPage = () => {
  const { contactId } = useParams();
  const contact = contacts.find(c => c.id === parseInt(contactId));
  const { favoriteIds, toggleFavorite } = useContext(FavoritesContext);

  useEffect(() => {
    if (contact) {
      document.title = contact.name;
    }
  }, [contact]);

  if (!contact) {
    return <p>Контакт не найден</p>;
  }

  const isFavorite = favoriteIds.includes(contact.id);

  return (
    <div>
      <h2>{contact.name}</h2>
      <p>Телефон: {contact.phone}</p>
      <p>Email: {contact.email}</p>
      <button onClick={() => toggleFavorite(contact.id)}>
        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      </button>
    </div>
  );
};

export default ContactDetailPage;