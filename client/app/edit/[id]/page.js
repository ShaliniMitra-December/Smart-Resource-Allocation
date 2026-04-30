"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";

export default function Edit() {
  const { id } = useParams();
  const router = useRouter();

  const [task, setTask] = useState({
    title: "",
    description: "",
    volunteer: ""
  });

  useEffect(() => {
    fetchTask();
  }, []);

  const fetchTask = async () => {
    const res = await axios.get(`http://localhost:5000/tasks/${id}`);
    setTask(res.data);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    await axios.put(`http://localhost:5000/tasks/${id}`, task);
    router.push("/");
  };

  return (
    <form onSubmit={handleUpdate} className="p-5">
      <input value={task.title} onChange={e => setTask({...task, title: e.target.value})} className="border p-2 block mb-2" />
      <input value={task.description} onChange={e => setTask({...task, description: e.target.value})} className="border p-2 block mb-2" />
      <input value={task.volunteer} onChange={e => setTask({...task, volunteer: e.target.value})} className="border p-2 block mb-2" />

      <button className="bg-yellow-500 text-white px-3 py-1">Update</button>
    </form>
  );
}