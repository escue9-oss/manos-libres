import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Contact } from '../types';
import { supabase } from '../lib/supabase';

interface ContactsState {
  contacts: Contact[];
  filter: string;
  addContact: (contact: Omit<Contact, 'id' | 'color'>) => Promise<void>;
  filterContacts: (query: string) => void;
  sendPromo: () => void;
}

const generateColor = () => {
  const colors = ['#d4275a', '#3d8fd4', '#3aab4a', '#f5c518', '#6b4fb5', '#f07830'];
  return colors[Math.floor(Math.random() * colors.length)];
};

const contactsStore = create<ContactsState>()(
  persist(
    (set) => ({
      contacts: [],
      filter: '',
      addContact: async (contact) => {
        const newContact = { ...contact, id: Date.now(), color: generateColor() };
        set((state) => ({
          contacts: [...state.contacts, newContact],
        }));

        // Sync to Supabase
        const { error } = await supabase.from('contacts').insert({
          name: contact.name,
          phone: contact.phone,
          tag: contact.tag,
          color: newContact.color,
        });
        if (error) console.error('Error adding contact:', error);
      },
      filterContacts: (query) => set({ filter: query }),
      sendPromo: () => {
        const { contacts } = contactsStore.getState();
        const active = contacts.length;
        // TODO: send promo logic
        console.log(`Promo sent to ${active} contacts`);
      },
    }),
    { name: 'contacts-store' }
  )
);

export const useContactsStore = contactsStore;