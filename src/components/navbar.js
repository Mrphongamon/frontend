"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABLE_PATH = "/user"; // เปลี่ยนเป็น "/users" ได้หากไฟล์ตารางอยู่ที่ src/app/users/page.js

export default function Navbar() {
  const pathname = usePathname();
  const [token, setToken] = useState(null);

  useEffect(() => {
    const syncToken = () => {
      setToken(localStorage.getItem("token"));
    };

    syncToken();
    window.addEventListener("storage", syncToken);
    return () => window.removeEventListener("storage", syncToken);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    window.location.href = "/";
  };

  return (
    <nav className="bg-slate-900 text-slate-200 border-b border-slate-800 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 hover:opacity-80 transition-all duration-300 transform hover:scale-105"
          >
          ระบบดูสถานะห้องพัก
          </Link>

          {/* Main Menu */}
          <div className="hidden md:flex items-center space-x-2">
            <Link
              href="/home"
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-200 transform hover:-translate-y-1"
            >
              หน้าแรก
            </Link>

            <Link
              href="/about"
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-200 transform hover:-translate-y-1"
            >
              เกี่ยวกับ
            </Link>

            <Link
              href="/service"
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-200 transform hover:-translate-y-1"
            >
              บริการของเรา
            </Link>

            <Link
              href="/contact"
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-200 transform hover:-translate-y-1"
            >
              ติดต่อ
            </Link>

            {token && (
              <Link
                href={TABLE_PATH}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 transform hover:-translate-y-1 ${
                  pathname.startsWith(TABLE_PATH)
                    ? "bg-blue-600 text-white"
                    : "text-blue-300 hover:text-white hover:bg-slate-800"
                }`}
              >
                จัดการข้อมูล
              </Link>
            )}
          </div>

          {/* Auth Menu (สลับตาม Token) */}
          <div className="flex items-center gap-3">
            {token ? (
              <>
                <Link
                  href={TABLE_PATH}
                  className="md:hidden px-3.5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-all duration-200"
                >
                  จัดการข้อมูล
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-5 py-2 text-sm font-semibold text-white bg-red-600 rounded-full hover:bg-red-500 shadow-lg shadow-red-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:shadow-red-500/50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all duration-200"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-500 shadow-lg shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:shadow-blue-500/50"
                >
                  สมัครสมาชิก
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}