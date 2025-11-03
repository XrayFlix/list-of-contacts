import React from 'react';
import { Link } from 'react-router-dom';
import { contacts } from '../contacts';

const ContactListPage = () => {
  return (
    <div>
      <h2>Список контактов</h2>
      <ul>
        {contacts.map(contact => (
          <li key={contact.id}>
            <Link to={`/contacts/${contact.id}`}>{contact.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContactListPage;