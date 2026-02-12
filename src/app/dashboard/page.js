"use client";

import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, getDocs } from "firebase/firestore";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [studentCount, setStudentCount] = useState(0);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/login");
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // 🔥 FETCH STUDENT POPULATION
  useEffect(() => {
    const fetchStudents = async () => {
      const snapshot = await getDocs(collection(db, "students"));
      setStudentCount(snapshot.size);
    };

    fetchStudents();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  const linkStyle = (path) =>
    `block px-5 py-2 rounded-full transition duration-200 ${
      pathname === path
        ? "bg-white text-blue-800 font-semibold shadow-sm"
        : "hover:bg-blue-700"
    }`;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex h-screen">

      {/* SIDEBAR */}
      <aside className="w-72 bg-gradient-to-b from-blue-600 to-blue-800 text-white flex flex-col">

        {/* HEADER */}
        <div className="p-6 border-b border-blue-400">
          <h2 className="text-2xl font-heading font-semibold">
            ABC School
          </h2>
        </div>

        {/* NAVIGATION */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          <div>
            <Link href="/dashboard" className={linkStyle("/dashboard")}>
              Home
            </Link>
          </div>

          <hr className="border-blue-400" />

          <div>
            <p className="text-xs tracking-widest text-blue-200 mb-3 font-heading">
              STUDENT
            </p>

            <div className="space-y-3">
              <Link href="/dashboard/grades" className="block px-5 py-2 rounded-full hover:bg-blue-700 transition">
                Grades
              </Link>

              <Link href="/dashboard/subjects" className="block px-5 py-2 rounded-full hover:bg-blue-700 transition">
                Subjects
              </Link>

              <Link href="/dashboard/students" className={linkStyle("/dashboard/students")}>
                Student Info
              </Link>
            </div>
          </div>

          <hr className="border-blue-400" />

          <div>
            <p className="text-xs tracking-widest text-blue-200 mb-3 font-heading">
              SHS DEPARTMENT
            </p>

            <div className="space-y-3">
              <Link href="#" className="block px-5 py-2 rounded-full hover:bg-blue-700 transition">
                Announcements
              </Link>

              <Link href="#" className="block px-5 py-2 rounded-full hover:bg-blue-700 transition">
                Student Council
              </Link>

              <Link href="#" className="block px-5 py-2 rounded-full hover:bg-blue-700 transition">
                Bulletin Board
              </Link>

              <Link href="#" className="block px-5 py-2 rounded-full hover:bg-blue-700 transition">
                Semesters
              </Link>
            </div>
          </div>
        </div>

        {/* LOGOUT BUTTON */}
        <div className="p-6 border-t border-blue-400">
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 py-2 rounded-full font-medium transition duration-200"
          >
            Logout
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 bg-gray-100 overflow-y-auto p-8">

        {/* 🔥 STUDENT POPULATION CARD */}
        <div className="bg-white p-6 rounded-xl shadow mb-6 w-80">
          <h2 className="text-xl font-heading mb-2">
            Student Population
          </h2>

          <p className="text-4xl font-heading font-semibold text-blue-600">
            {studentCount}
          </p>
        </div>

        {children}

      </main>

    </div>
  );
}
