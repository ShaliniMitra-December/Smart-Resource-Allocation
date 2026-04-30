"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function Home() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold mb-4">Tasks</h1>

      <Link href="/create" className="bg-blue-500 text-white px-3 py-1">
        Add Task
      </Link>

      {tasks.map(task => (
        <div key={task.id} className="border p-3 mt-3">
          <h2>{task.title}</h2>
          <p>{task.description}</p>
          <p>Volunteer: {task.volunteer}</p>

          <Link href={`/edit/${task.id}`} className="mr-2 text-blue-500">
            Edit
          </Link>

          <button onClick={() => deleteTask(task.id)} className="text-red-500">
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}