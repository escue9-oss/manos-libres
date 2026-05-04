import React from 'react';
import { useAttendanceStore } from '../stores/attendanceStore';
import { useToastStore } from '../stores/toastStore';

const staff = [
  { name: 'Rocío', key: 'rocio', gradient: 'linear-gradient(135deg, #d4275a, #6b4fb5)', initial: 'R' },
  { name: 'Yamila', key: 'yamila', gradient: 'linear-gradient(135deg, #3d8fd4, #3aab4a)', initial: 'Y' },
];

const Personal: React.FC = () => {
  const { records, checkIn, toggleDay } = useAttendanceStore();
  const showToast = useToastStore((state) => state.showToast);

  const handleCheckIn = async (person: string, present: boolean) => {
    await checkIn(person, present);
    showToast(`${person} marcada como ${present ? 'presente' : 'ausente'}`, 'success');
  };

  const today = new Date().toISOString().slice(0, 10);
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().slice(0, 10);
  }).reverse();

  const getStatus = (person: string, date: string) => records[person]?.[date];

  const getBadge = (person: string) => {
    const status = getStatus(person, today);
    if (status === true) return { text: 'Presente', color: 'var(--green)' };
    if (status === false) return { text: 'Ausente', color: 'var(--crimson)' };
    return { text: 'Sin marcar', color: 'var(--muted)' };
  };

  const totalDays = staff.reduce((sum, s) => {
    const personDays = Object.values(records[s.key] || {}).filter(v => v === true).length;
    return sum + personDays;
  }, 0);

  return (
    <div className="tab-content">
      {staff.map((person) => (
        <div key={person.key} className="staff-card">
          <div className="staff-header">
            <div className="staff-avatar" style={{ background: person.gradient }}>
              {person.initial}
            </div>
            <div className="staff-info">
              <div className="staff-name">{person.name}</div>
              <div className="staff-role">Cocinera</div>
            </div>
            <div className="staff-badge" style={{ color: getBadge(person.key).color }}>
              {getBadge(person.key).text}
            </div>
          </div>
          <div className="calendar">
            <div className="calendar-header">
              {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((day, i) => (
                <div key={i} className="day-label">{day}</div>
              ))}
            </div>
            <div className="calendar-grid">
              {weekDays.map((date) => {
                const status = getStatus(person.key, date);
                return (
                  <div
                    key={date}
                    className={`day-dot ${date === today ? 'today' : ''} ${status === true ? 'present' : status === false ? 'absent' : ''}`}
                    onClick={() => toggleDay(person.key, date)}
                  >
                    {status === true && '✓'}
                    {status === false && '✗'}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="staff-actions">
            <button className="btn-success" onClick={() => handleCheckIn(person.key, true)}>✓ Presente</button>
            <button className="btn-secondary" onClick={() => handleCheckIn(person.key, false)}>✗ Ausente</button>
          </div>
        </div>
      ))}

      <div className="summary">
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--green)' }}>{Object.values(records.rocio || {}).filter(v => v === true).length}</div>
          <div className="stat-label">Rocío</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--blue)' }}>{Object.values(records.yamila || {}).filter(v => v === true).length}</div>
          <div className="stat-label">Yamila</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--yellow)' }}>{totalDays}</div>
          <div className="stat-label">Total</div>
        </div>
      </div>
    </div>
  );
};

export default Personal;