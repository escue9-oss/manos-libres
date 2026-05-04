export type ProductKey = 'empanada' | 'pizza' | 'bondiola';

export interface Sale {
  id: number;
  items: Record<ProductKey, number>;
  total: number;
  time: string; // "HH:MM"
  date: string; // "DD/MM/YYYY"
  dayKey: string; // "YYYY-MM-DD"
}

export interface Contact {
  id: number;
  name: string;
  phone: string;
  tag: 'vip' | 'regular' | 'nuevo';
  color: string; // hex
}

export type AttendanceRecord = Record<string, Record<string, boolean | null>>;
// { 'rocio': { '2026-05-04': true, '2026-05-03': false }, ... }