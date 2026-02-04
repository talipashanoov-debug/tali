import { useState } from 'react';

export default function TaskItem({ data, onRemove, onCheck, onUpdate }) {
  const [isEdit, setIsEdit] = useState(false);
  const [val, setVal] = useState(data.text);

  const saveEdit = () => {
    onUpdate(data.id, val);
    setIsEdit(false);
  };

  return (
    <div className={`cyber-row ${data.completed ? 'finished' : ''}`}>
      {isEdit ? (
        <div className="edit-zone">
          <input value={val} onChange={(e) => setVal(e.target.value)} autoFocus />
          <button onClick={saveEdit}>SAVE</button>
        </div>
      ) : (
        <>
          <div className="info" onClick={() => onCheck(data.id)}>
            <span className="marker">{data.completed ? '[ X ]' : '[ _ ]'}</span>
            <span className="text">{data.text}</span>
          </div>
          <div className="tools">
            <button onClick={() => setIsEdit(true)}>EDIT</button>
            <button onClick={() => onRemove(data.id)} className="kill-btn">DEL</button>
          </div>
        </>
      )}
    </div>
  );
}