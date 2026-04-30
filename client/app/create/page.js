"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Create() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [volunteer, setVolunteer] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/tasks", {
      title,
      description,
      volunteer
    });

    router.push("/");
  };

  return (
    <form onSubmit={handleSubmit} className="p-5">
      <input placeholder="Title" onChange={e => setTitle(e.target.value)} className="border p-2 block mb-2" />
      <input placeholder="Description" onChange={e => setDescription(e.target.value)} className="border p-2 block mb-2" />
      <input placeholder="Volunteer Name" onChange={e => setVolunteer(e.target.value)} className="border p-2 block mb-2" />

      <button className="bg-green-500 text-white px-3 py-1">Create</button>
    </form>
  );
}