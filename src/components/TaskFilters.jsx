export default function TaskFilters({ current, onChange, onPurge }) {
  return (
    <div className="cyber-controls">
      <div className="btn-group">
        <button onClick={() => onChange('all')} className={current === 'all' ? 'active' : ''}>[ ALL ]</button>
        <button onClick={() => onChange('active')} className={current === 'active' ? 'active' : ''}>[ ACTIVE ]</button>
        <button onClick={() => onChange('completed')} className={current === 'completed' ? 'active' : ''}>[ DONE ]</button>
      </div>
      <button onClick={onPurge} className="purge-btn">:: PURGE DATA ::</button>
    </div>
  );
}