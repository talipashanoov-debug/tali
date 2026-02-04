import TaskItem from './TaskItem';

export default function TaskList({ list, onRemove, onCheck, onUpdate }) {
  if (list.length === 0) return <div className="system-msg">:: SYSTEM IDLE :: NO TASKS ::</div>;

  return (
    <div className="cyber-list">
      {list.map(item => (
        <TaskItem 
          key={item.id} 
          data={item} 
          onRemove={onRemove} 
          onCheck={onCheck}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}