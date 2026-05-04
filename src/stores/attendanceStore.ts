import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AttendanceRecord } from '../types';
import { supabase } from '../lib/supabase';

interface AttendanceState {
  records: AttendanceRecord;
  checkIn: (person: string, present: boolean) => Promise<void>;
  toggleDay: (person: string, dateKey: string) => Promise<void>;

}

const attendanceStore = create<AttendanceState>()(
  persist(
    (set) => ({
      records: {},
      checkIn: async (person, present) => {
        const today = new Date().toISOString().slice(0, 10);
        const personRecords = attendanceStore.getState().records[person] || {};
        const newRecords = {
          ...attendanceStore.getState().records,
          [person]: { ...personRecords, [today]: present },
        };
        set({ records: newRecords });

        // Sync to Supabase
        const { error } = await supabase.from('attendance').upsert({
          person,
          day_key: today,
          present,
        });
        if (error) console.error('Error saving attendance:', error);
      },
      toggleDay: async (person, dateKey) => {
        const personRecords = attendanceStore.getState().records[person] || {};
        const current = personRecords[dateKey];
        let next: boolean | null;
        if (current === null || current === undefined) next = true;
        else if (current === true) next = false;
        else next = null;

        const newRecords = {
          ...attendanceStore.getState().records,
          [person]: { ...personRecords, [dateKey]: next },
        };
        set({ records: newRecords });

        // Sync to Supabase
        if (next !== null) {
          const { error } = await supabase.from('attendance').upsert({
            person,
            day_key: dateKey,
            present: next,
          });
          if (error) console.error('Error updating attendance:', error);
        } else {
          // Delete if null
          const { error } = await supabase.from('attendance').delete().eq('person', person).eq('day_key', dateKey);
          if (error) console.error('Error deleting attendance:', error);
        }
      },
    }),
    { name: 'attendance-store' }
  )
);

export const useAttendanceStore = attendanceStore;