
const Task = ({ task, onDelete, onToggleComplete, onStartUpdate }) => {

  return (
    <div className="flex flex-row items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 bg-surface-container border border-outline-variant rounded-lg group hover:border-outline transition-colors">
      {/* check-box + task text */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
       <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          className=" w-5 h-5 shrink-0 rounded border border-outline cursor-pointer"
        />
        <span
          className={`font-body text-sm sm:text-base wrap-break-word min-w-0 ${
            task.completed
              ? "line-through text-on-surface-variant opacity-60"
              : "text-on-surface"
          }`}
        >
          {task.text}
        </span>
      </div>

      {/* action buttons */}
      <div className="flex items-center gap-2 opacity-100 md:opacity-80 md:group-hover:opacity-100 transition-opacity shrink-0">
        <button
          type="button"
          onClick={() => onStartUpdate(task)}
          className=" px-3 py-2 border border-outline-variant text-primary hover:border-outline rounded text-xs font-label capitalize whitespace-nowrap cursor-pointer"
        >
          update task
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className=" w-10 h-10 text-error hover:bg-error-container/20 rounded shrink-0 cursor-pointer"
          aria-label="Delete task"
        >
          <span className="material-symbols-outlined text-sm">delete</span>
        </button>
      </div>
    </div>
  );
};

export default Task;
