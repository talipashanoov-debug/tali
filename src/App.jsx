import { useState, useEffect } from 'react'
import './App.css'
import TaskInput from './components/TaskInput'
import TaskFilters from './components/TaskFilters'
import TaskList from './components/TaskList'

function App() {
  // טעינה מהזיכרון
  const [tasks, setTasks] = useState(() => {
    const localData = localStorage.getItem('tali_system_v1');
    return localData ? JSON.parse(localData) : [];
  });
  
  const [view, setView] = useState('all');

  // שמירה בזיכרון
  useEffect(() => {
    localStorage.setItem('tali_system_v1', JSON.stringify(tasks));
  }, [tasks]);

  // הוספה
  const addTask = (txt) => {
    setTasks([{ id: Date.now(), text: txt, completed: false }, ...tasks]);
  };

  // מחיקה
  const removeTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  
  // שינוי סטטוס
  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // עריכה
  const updateTask = (id, newTxt) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: newTxt } : t));
  };

  // מחיקת כל מה שבוצע
  const clearDone = () => {
    if(confirm('WARNING: Delete all completed tasks?')) {
      setTasks(tasks.filter(t => !t.completed));
    }
  };

  // סינון
  const finalTasks = tasks.filter(t => {
    if (view === 'active') return !t.completed;
    if (view === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="cyber-wrapper">
      <div className="terminal-box">
        <header>
          <h1>SYSTEM_TASKS // V.1.0</h1>
          <p>USER: TALI | STATUS: ONLINE</p>
        </header>

        <TaskInput onAdd={addTask} />
        <TaskFilters current={view} onChange={setView} onPurge={clearDone} />
        <TaskList list={finalTasks} onRemove={removeTask} onCheck={toggleTask} onUpdate={updateTask} />
        
        <div className="footer-status">
          :: OPEN_TASKS: {tasks.filter(t => !t.completed).length} ::
        </div>
      </div>
    </div>
  )
}

export default App