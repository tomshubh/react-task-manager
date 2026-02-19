function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li style={{ marginBottom: "10px" }}>
      <span
        onClick={() => onToggle(task.id)}
        style={{
          cursor: "pointer",
          textDecoration: task.completed ? "line-through" : "none",
          marginRight: "10px"
        }}
      >
        {task.text}
      </span>

      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}

export default TaskItem;
