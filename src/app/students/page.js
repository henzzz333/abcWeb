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

export default function StudentsPage() {
  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    lrn: "",
    grade: "",
    section: "",
    gender: "",
  });

  const studentsCollection = collection(db, "students");

  const fetchStudents = async () => {
    const data = await getDocs(studentsCollection);
    setStudents(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addStudent = async (e) => {
    e.preventDefault();

    await addDoc(studentsCollection, {
      ...formData,
      createdAt: new Date(),
    });

    setFormData({
      name: "",
      lrn: "",
      grade: "",
      section: "",
      gender: "",
    });

    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await deleteDoc(doc(db, "students", id));
    fetchStudents();
  };

  return (
    <div>
      <h1 className="text-3xl font-heading font-semibold mb-6">
        Students Management
      </h1>

      {/* FORM */}
      <form
        onSubmit={addStudent}
        className="bg-white p-6 rounded-xl shadow mb-8 grid grid-cols-2 gap-4"
      >
        <h2 className="text-xl font-heading col-span-2">
          Add New Student
        </h2>

        <input name="name" placeholder="Full Name" className="border p-2 rounded-lg" value={formData.name} onChange={handleChange} />
        <input name="lrn" placeholder="LRN" className="border p-2 rounded-lg" value={formData.lrn} onChange={handleChange} />
        <input name="grade" placeholder="Grade Level" className="border p-2 rounded-lg" value={formData.grade} onChange={handleChange} />
        <input name="section" placeholder="Section" className="border p-2 rounded-lg" value={formData.section} onChange={handleChange} />

        <select name="gender" className="border p-2 rounded-lg col-span-2" value={formData.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-full col-span-2 font-medium transition"
        >
          Add Student
        </button>
      </form>

      {/* TABLE */}
      <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Name</th>
              <th className="p-3">LRN</th>
              <th className="p-3">Grade</th>
              <th className="p-3">Section</th>
              <th className="p-3">Gender</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-t">
                <td className="p-3">{student.name}</td>
                <td className="p-3">{student.lrn}</td>
                <td className="p-3">{student.grade}</td>
                <td className="p-3">{student.section}</td>
                <td className="p-3">{student.gender}</td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => deleteStudent(student.id)}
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
