
import { useState } from "react";
import Task from "./Task";

const Hero = () => {



  // tasks: our list of task objects. Each task has an id, text, and completed flag.
  const [tasks, setTasks] = useState([]);
  // inputValue: controlled value of the text input.
  const [inputValue, setInputValue] = useState("");
  // editingId: when not null, we are updating the task with this id.
  const [editingId, setEditingId] = useState(null);

  // 1) ADD TASK
  // Creates a new task object and appends it to the tasks array.
  const addTask = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return; // guard: don't add empty tasks

    const newTask = {
      id: Date.now(), // simple unique id based on current timestamp
      text: trimmed,
      completed: false,
    };

    // Functional update: use previous state to build the next state safely.
    setTasks((prevTasks) => [...prevTasks, newTask]);
    setInputValue(""); // clear the input after adding
  };

  // 2) DELETE TASK
  // Removes the task whose id matches. filter() returns a NEW array
  // containing only tasks that do NOT match the given id.
  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));

    // If we were editing this task, cancel edit mode so the form resets.
    if (editingId === id) {
      setEditingId(null);
      setInputValue("");
    }
  };

  // 3) UPDATE TASK (two steps: start editing, then save)
  // Step A: load the selected task's text into the input and remember its id.
  const startUpdateTask = (task) => {
    setEditingId(task.id);
    setInputValue(task.text);
  };

  // Step B: save the edited text back into the tasks array.
  const updateTask = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    // map() creates a NEW array. For the matching task we return a copied
    // object with an updated text; other tasks are returned unchanged.
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === editingId ? { ...task, text: trimmed } : task
      )
    );

    setEditingId(null); // exit edit mode
    setInputValue("");
  };

  // 4) COMPLETE TASK (toggle line-through)
  // Flips the `completed` boolean for the matching task.
  const toggleComplete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Handles form submit (Enter key or button click).
  // Decides whether to add a new task or save an update.
  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from refreshing
    if (editingId !== null) {
      updateTask();
    } else {
      addTask();
    }
  };

  return (
    <main className="min-h-[85vh] w-full  ">
      {/* layout-off-hero */}
      <div className="w-full h-full   p-4 sm:p-6 md:p-10 lg:p-12.5  flex flex-col  gap-2.5  ">
        <div className="header flex  flex-col gap-3 ">
          <span className="text-sm sm:text-lg uppercase text-secondary-container ">
            architecture Learning hub
          </span>
          <span className="text-2xl sm:text-3xl md:text-4xl  capitalize font-bold font-headline  text-on-surface ">
            interactive task matrix
          </span>
        </div>
        <hr className=" border-outline  max-w-full  mb-5 mt-5" />

        {/* input-task-form */}
        <form
          onSubmit={handleSubmit}
          className=" w-full flex  flex-col  justify-center items-center "
        >
          <div className=" w-full min-h-15 p-2 flex flex-row gap-3 sm:gap-0  rounded-lg *:font-sans outline outline-outline-variant hover:outline-on-background  transition-all bg-surface-container">
            <input
              type="text"
              name="task"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full min-w-0  outline-none focus-ring-dark  px-3 sm:px-[16px] py-3 sm:py-0  text-[15px] text-outline "
              placeholder="Enter New React Task Architectural Requirement......"
            />
            <button
              type="submit"
              className="  w-auto sm:min-w-[8.7rem] h-12 rounded-lg bg-primary text-on-primary cursor-pointer font-bold capitalize leading-3 hover:text-primary  hover:bg-on-primary  transition-all  duration-200  active:scale-[0.5] shrink-0 px-3 sm:px-4 text-[15px] whitespace-nowrap"
            >
              {editingId !== null ? "update task" : "+ add task"}
            </button>
          </div>
        </form>

        {/* container-task */}
        <div className="customize w-full flex gap-3 flex-col  mt-5 px-3 overflow-y-auto max-h-96 *:shrink-0 ">
          {tasks.length === 0 ? (
            <p className="text-on-surface-variant text-sm font-body text-center py-6">
              No tasks yet. Add one above.
            </p>
          ) : (
            tasks.map((task) => (
              <Task
                key={task.id}
                task={task}
                onDelete={deleteTask}
                onToggleComplete={toggleComplete}
                onStartUpdate={startUpdateTask}
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
};

export default Hero;
