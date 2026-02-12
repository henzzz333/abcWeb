"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function GradesPage() {
  const [grades, setGrades] = useState([]);

  useEffect(() => {
    const fetchGrades = async () => {
      const snapshot = await getDocs(collection(db, "grades"));
      setGrades(
        snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }))
      );
    };

    fetchGrades();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-heading font-semibold mb-6">
        Student Grades
      </h1>

      <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Subject</th>
              <th className="p-3">Quarter</th>
              <th className="p-3">Score</th>
            </tr>
          </thead>

          <tbody>
            {grades.map((grade) => (
              <tr key={grade.id} className="border-t">
                <td className="p-3">{grade.subject}</td>
                <td className="p-3">{grade.quarter}</td>
                <td className="p-3">{grade.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
