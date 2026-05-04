import { supabase } from './supabase';
import type { Sale, ProductKey, AttendanceRecord, Contact } from '../types';
import { useSalesStore as salesStore } from '../stores/salesStore';
import { useAttendanceStore as attendanceStore } from '../stores/attendanceStore';
import { useContactsStore as contactsStore } from '../stores/contactsStore';

export async function loadSalesData() {
  // Load prices
  const { data: pricesData, error: pricesError } = await supabase.from('prices').select('*');
  if (!pricesError && pricesData) {
    const prices: Record<ProductKey, number> = { empanada: 850, pizza: 2200, bondiola: 3500 };
    pricesData.forEach((p) => {
      prices[p.product as ProductKey] = p.price;
    });
    salesStore.setState((state: any) => ({ ...state, prices }));
  }

  // Load recent sales
  const { data: salesData, error: salesError } = await supabase
    .from('sales')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);
  if (!salesError && salesData) {
    const history: Sale[] = salesData.map((s) => ({
      id: s.id,
      items: { empanada: s.empanadas, pizza: s.pizzas, bondiola: s.bondiola },
      total: s.total,
      time: new Date(s.created_at).toTimeString().slice(0, 5),
      date: new Date(s.created_at).toLocaleDateString('es-ES'),
      dayKey: s.day_key,
    }));
    salesStore.setState((state: any) => ({ ...state, history }));
  }

  // Subscribe to changes
  supabase
    .channel('sales')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'sales' }, (payload) => {
      const s = payload.new;
      const sale: Sale = {
        id: s.id,
        items: { empanada: s.empanadas, pizza: s.pizzas, bondiola: s.bondiola },
        total: s.total,
        time: new Date(s.created_at).toTimeString().slice(0, 5),
        date: new Date(s.created_at).toLocaleDateString('es-ES'),
        dayKey: s.day_key,
      };
      salesStore.setState((state: any) => ({ ...state, history: [sale, ...state.history] }));
    })
    .subscribe();
}

export async function loadAttendanceData() {
  const { data, error } = await supabase.from('attendance').select('*');
  if (!error && data) {
    const records: AttendanceRecord = {};
    data.forEach((a) => {
      if (!records[a.person]) records[a.person] = {};
      records[a.person][a.day_key] = a.present;
    });
    attendanceStore.setState((state: any) => ({ ...state, records }));
  }

  // Subscribe to changes
  supabase
    .channel('attendance')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'attendance' }, (payload) => {
      attendanceStore.setState((state: any) => {
        const newRecords = { ...state.records };
        if (!newRecords[(payload as any).new.person]) newRecords[(payload as any).new.person] = {};
        if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
          newRecords[(payload as any).new.person][(payload as any).new.day_key] = (payload as any).new.present;
        } else if (payload.eventType === 'DELETE') {
          delete newRecords[(payload as any).old.person][(payload as any).old.day_key];
        }
        return { ...state, records: newRecords };
      });
    })
    .subscribe();
}

export async function loadContactsData() {
  const { data, error } = await supabase.from('contacts').select('*').order('created_at', { ascending: false });
  if (!error && data) {
    const contacts: Contact[] = data.map((c) => ({
      id: c.id,
      name: c.name,
      phone: c.phone,
      tag: c.tag,
      color: c.color,
    }));
    contactsStore.setState((state: any) => ({ ...state, contacts }));
  }

  // Subscribe to changes
  supabase
    .channel('contacts')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'contacts' }, (payload) => {
      const c = payload.new;
      const contact: Contact = {
        id: c.id,
        name: c.name,
        phone: c.phone,
        tag: c.tag,
        color: c.color,
      };
      contactsStore.setState((state: any) => ({ ...state, contacts: [contact, ...state.contacts] }));
    })
    .subscribe();
}