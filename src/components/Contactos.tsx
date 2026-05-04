import React from 'react';
import { useContactsStore } from '../stores/contactsStore';
import { useToastStore } from '../stores/toastStore';
import type { Contact } from '../types';

const Contactos: React.FC = () => {
  const { contacts, filter, addContact, filterContacts, sendPromo } = useContactsStore();
  const showToast = useToastStore((state) => state.showToast);
  const [newName, setNewName] = React.useState('');
  const [newPhone, setNewPhone] = React.useState('');

  const filteredContacts = contacts.filter(
    (c) => c.name.toLowerCase().includes(filter.toLowerCase()) || c.phone.includes(filter)
  );

  const activeCount = contacts.length;

  const handleAdd = async () => {
    if (newName.trim()) {
      await addContact({ name: newName.trim(), phone: newPhone.trim(), tag: 'nuevo' });
      setNewName('');
      setNewPhone('');
      showToast('Contacto agregado', 'success');
    }
  };

  const handleSendPromo = () => {
    sendPromo();
    showToast(`Promo enviada a ${activeCount} contactos`, 'info');
  };

  const getTagColor = (tag: Contact['tag']) => {
    switch (tag) {
      case 'vip': return 'var(--yellow)';
      case 'regular': return 'var(--blue)';
      case 'nuevo': return 'var(--green)';
    }
  };

  return (
    <div className="tab-content">
      <input
        type="text"
        className="search-input"
        placeholder="🔍 Buscar contacto..."
        value={filter}
        onChange={(e) => filterContacts(e.target.value)}
      />

      <div className="promo-banner" onClick={handleSendPromo}>
        <div className="promo-content">
          <h3>Enviar promo masiva</h3>
          <p>{activeCount} contactos activos</p>
        </div>
        <button className="promo-btn">📣</button>
      </div>

      <div className="contacts-list">
        {filteredContacts.map((contact) => (
          <div key={contact.id} className="contact-item">
            <div className="contact-avatar" style={{ backgroundColor: contact.color }}>
              {contact.name[0].toUpperCase()}
            </div>
            <div className="contact-info">
              <div className="contact-name">{contact.name}</div>
              <div className="contact-phone">{contact.phone}</div>
            </div>
            <div className="contact-tag" style={{ backgroundColor: getTagColor(contact.tag) }}>
              {contact.tag}
            </div>
          </div>
        ))}
      </div>

      {/* FAB */}
      <button className="fab" onClick={handleAdd}>+</button>
    </div>
  );
};

export default Contactos;