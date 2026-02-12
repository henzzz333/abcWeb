"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const fetchSubjects = async () => {
      const snapshot = await getDocs(collection(db, "subjects"));
      setSubjects(
        snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }))
      );
    };

    fetchSubjects();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-heading font-semibold mb-6">
        My Subjects
      </h1>

      <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Subject</th>
              <th className="p-3">Code</th>
              <th className="p-3">Units</th>
              <th className="p-3">Schedule</th>
              <th className="p-3">Teacher</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
