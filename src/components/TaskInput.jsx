import { useState } from 'react';

export default function TaskInput({ onAdd }) {
  const [txt, setTxt] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!txt.trim()) return;
    onAdd(txt);
    setTxt('');
  };

  return (
    <form onSubmit={handleSend} className="cyber-input">
      <input 
        type="text" 
        placeholder=">> Initialize new task..." 
        value={txt}
        onChange={(e) => setTxt(e.target.value)}
      />
      <button type="submit">EXECUTE</button>
    </form>
  );
}