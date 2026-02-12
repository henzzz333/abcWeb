"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function SubjectsManagePage() {
  const [subjects, setSubjects] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    units: "",
    schedule: "",
    teacherName: "",
  });

  const subjectsCollection = collection(db, "subjects");

  const fetchSubjects = async () => {
    const snapshot = await getDocs(subjectsCollection);
    setSubjects(
      snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }))
    );
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addSubject = async (e) => {
    e.preventDefault();

    await addDoc(subjectsCollection, {
      ...formData,
      units: Number(formData.units),
      createdAt: new Date(),
    });

    setFormData({
      name: "",
      code: "",
      units: "",
      schedule: "",
      teacherName: "",
    });

    fetchSubjects();
  };

  const deleteSubject = async (id) => {
    await deleteDoc(doc(db, "subjects", id));
    fetchSubjects();
  };

  return (
    <div>
      <h1 className="text-3xl font-heading font-semibold mb-6">
        Manage Subjects
      </h1>

      {/* FORM */}
      <form
        onSubmit={addSubject}
        className="bg-white p-6 rounded-xl shadow mb-8 grid grid-cols-2 gap-4"
      >
        <h2 className="text-xl font-heading col-span-2">
          Add Subject
        </h2>

        <input name="name" placeholder="Subject Name" className="border p-2 rounded-lg" value={formData.name} onChange={handleChange} />
        <input name="code" placeholder="Subject Code" className="border p-2 rounded-lg" value={formData.code} onChange={handleChange} />
        <input name="units" placeholder="Units" type="number" className="border p-2 rounded-lg" value={formData.units} onChange={handleChange} />
        <input name="teacherName" placeholder="Teacher Name" className="border p-2 rounded-lg" value={formData.teacherName} onChange={handleChange} />

        <input name="schedule" placeholder="Schedule (e.g. Mon 8-9AM)" className="border p-2 rounded-lg col-span-2" value={formData.schedule} onChange={handleChange} />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-full col-span-2 font-medium transition"
        >
          Add Subject
        </button>
      </form>

      {/* TABLE */}
      <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Code</th>
              <th className="p-3">Units</th>
              <th className="p-3">Schedule</th>
              <th className="p-3">Teacher</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {subjects.map((subject) => (
              <tr key={subject.id} className="border-t">
                <td className="p-3">{subject.name}</td>
                <td className="p-3">{subject.code}</td>
                <td className="p-3">{subject.units}</td>
                <td className="p-3">{subject.schedule}</td>
                <td className="p-3">{subject.teacherName}</td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => deleteSubject(subject.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-full text-sm transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
