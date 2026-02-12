"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  getDocs,
} from "firebase/firestore";

export default function GradesInputPage() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    studentId: "",
    subject: "",
    quarter: "",
    score: "",
  });

  const studentsCollection = collection(db, "students");
  const gradesCollection = collection(db, "grades");

  useEffect(() => {
    const fetchStudents = async () => {
      const data = await getDocs(studentsCollection);
      setStudents(
        data.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }))
      );
    };

    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitGrade = async (e) => {
    e.preventDefault();

    await addDoc(gradesCollection, {
      ...formData,
      score: Number(formData.score),
      createdAt: new Date(),
    });

    setFormData({
      studentId: "",
      subject: "",
      quarter: "",
      score: "",
    });

    alert("Grade submitted!");
  };

  return (
    <div>
      <h1 className="text-3xl font-heading font-semibold mb-6">
        Input Grades
      </h1>

      <form
        onSubmit={submitGrade}
        className="bg-white p-6 rounded-xl shadow grid grid-cols-2 gap-4"
      >
        <select
          name="studentId"
          className="border p-2 rounded-lg col-span-2"
          value={formData.studentId}
          onChange={handleChange}
          required
        >
          <option value="">Select Student</option>
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}
        </select>

        <input
          name="subject"
          placeholder="Subject"
          className="border p-2 rounded-lg"
          value={formData.subject}
          onChange={handleChange}
          required
        />

        <input
          name="quarter"
          placeholder="Quarter (1-4)"
          className="border p-2 rounded-lg"
          value={formData.quarter}
          onChange={handleChange}
          required
        />

        <input
          name="score"
          placeholder="Score"
          type="number"
          className="border p-2 rounded-lg col-span-2"
          value={formData.score}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-full col-span-2 font-medium transition"
        >
          Submit Grade
        </button>
      </form>
    </div>
  );
}
