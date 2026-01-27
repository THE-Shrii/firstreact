import React, { useState } from "react";

function App() {

  // Task title store karne ke liye state
  const [title, setTitle] = useState("");

  // Task details store karne ke liye state
  const [details, setDetails] = useState("");

  // Saare tasks ko store karne ke liye state (array)
  const [tasks, setTasks] = useState([]);

  // New task add karne ka function
  const addTask = (e) => {
    e.preventDefault(); // form submit par page reload rokta hai

    // Agar title ya details empty ho to task add nahi hoga
    if (title === "" || details === "") return;

    // New task ka object
    const newTask = {
      title: title,
      details: details,
      completed: false, // default task incomplete rahega
    };

    // Purane tasks ke saath new task add
    setTasks([...tasks, newTask]);

    // Input fields reset karna
    setTitle("");
    setDetails("");
  };

  // Task delete karne ka function
  const deleteTask = (index) => {
    // Selected index ke alawa baaki tasks ko rakhna
    const newTasks = tasks.filter((task, i) => i !== index);
    setTasks(newTasks);
  };

  // Task complete / undo toggle karne ka function
  const toggleComplete = (index) => {
    const newTasks = tasks.map((task, i) => {
      if (i === index) {
        // Selected task ka completed status change
        return { ...task, completed: !task.completed };
      }
      return task;
    });

    setTasks(newTasks);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">

        {/* Task create karne ka form */}
        <div className="w-full lg:w-1/3 bg-zinc-900 p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-center">
            Create Task
          </h2>

          <form onSubmit={addTask} className="flex flex-col gap-3">

            {/* Task title input */}
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="p-2 rounded bg-black border border-gray-600"
            />

            {/* Task details input */}
            <textarea
              placeholder="Task details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="p-2 rounded bg-black border border-gray-600 h-24"
            />

            {/* Add task button */}
            <button className="bg-white text-black py-2 rounded">
              Add Task
            </button>
          </form>
        </div>

        {/* Task list section */}
        <div className="w-full lg:w-2/3">
          <h1 className="text-2xl font-bold mb-5">
            Your Tasks
          </h1>

          {/* Jab koi task available na ho */}
          {tasks.length === 0 && (
            <p className="text-gray-400">
              No tasks added yet.
            </p>
          )}

          {/* Tasks ko grid layout me dikhana */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tasks.map((task, index) => (
              <div
                key={index}
                className={`p-5 rounded-xl border border-gray-700
                  ${task.completed ? "opacity-60" : ""}`}
              >

                {/* Task title */}
                <h3
                  className={`font-semibold text-lg
                    ${task.completed ? "line-through" : ""}`}
                >
                  {task.title}
                </h3>

                {/* Task details */}
                <p
                  className={`text-sm mt-2
                    ${task.completed ? "line-through" : ""}`}
                >
                  {task.details}
                </p>

                {/* Action buttons */}
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => toggleComplete(index)}
                    className="flex-1 bg-green-600 py-1 rounded"
                  >
                    {task.completed ? "Undo" : "Complete"}
                  </button>

                  <button
                    onClick={() => deleteTask(index)}
                    className="flex-1 bg-red-600 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
