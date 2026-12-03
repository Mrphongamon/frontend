"use client";

import React, { useState } from "react";
import Swal from "sweetalert2";

export default function FormRegister() {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    txt_firstname: "",
    txt_roomid: "",
    txt_username: "",
    txt_password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    // ตรวจสอบว่ามีช่องใดว่างหรือไม่ (trim() เพื่อกันกรณีพิมพ์แค่เว้นวรรค)
    const hasEmptyField =
      !form.txt_firstname.trim() ||
      !form.txt_roomid.trim() ||
      !form.txt_username.trim() ||
      !form.txt_password.trim();

    if (hasEmptyField) {
      await Swal.fire({
        icon: "warning",
        title: "ข้อมูลไม่ถูกต้อง (status: 400)",
        text: "กรุณากรอกข้อมูลให้ครบทุกช่อง",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#fecc00",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        "https://6b0fc380c997849d0c510232.mockapi.io/api/v1/product",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstname: form.txt_firstname.trim(),
            roomid: form.txt_roomid.trim(),
            username: form.txt_username.trim(),
            password: form.txt_password,
          }),
        }
      );

      // อ่าน response แบบปลอดภัย กันกรณีฝั่ง server ไม่ได้ส่ง JSON กลับมา
      const rawText = await response.text();
      let result = {};
      try {
        result = rawText ? JSON.parse(rawText) : {};
      } catch {
        result = { message: rawText };
      }

      if (response.status === 201) {
        await Swal.fire({
          icon: "success",
          title: `สร้างข้อมูลสำเร็จ (status: ${response.status})`,
          text: result.message || "สร้างบัญชีผู้ใช้และข้อมูลใหม่เรียบร้อยแล้ว",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#2E75B6",
        });
        setForm({ txt_firstname: "", txt_roomid: "", txt_username: "", txt_password: "" });
      } else if (response.status === 200 || response.ok) {
        await Swal.fire({
          icon: "success",
          title: `บันทึกสำเร็จ (status: ${response.status})`,
          text: result.message || "ดำเนินการเรียบร้อยแล้ว",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#2E75B6",
        });
        setForm({ txt_firstname: "", txt_roomid: "", txt_username: "", txt_password: "" });
      } else if (response.status === 400) {
        await Swal.fire({
          icon: "warning",
          title: `ข้อมูลไม่ถูกต้อง (status: ${response.status})`,
          text: result.message || "ข้อมูลที่ส่งไปไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fecc00",
        });
      } else if (response.status === 401 || response.status === 403) {
        await Swal.fire({
          icon: "warning",
          title: `ไม่มีสิทธิ์เข้าถึง (status: ${response.status})`,
          text: result.message || "กรุณาตรวจสอบสิทธิ์หรือการยืนยันตัวตน",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#f59e0b",
        });
      } else if (response.status === 404) {
        await Swal.fire({
          icon: "error",
          title: `ไม่พบข้อมูลหรือ Endpoint (status: ${response.status})`,
          text: result.message || "ไม่พบเส้นทาง API ที่ร้องขอ",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#d33",
        });
      } else if (response.status === 409) {
        await Swal.fire({
          icon: "warning",
          title: `ข้อมูลซ้ำในระบบ (status: ${response.status})`,
          text: result.message || "มีข้อมูลนี้อยู่แล้วในระบบ",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fecc00",
        });
      } else if (response.status === 422) {
        await Swal.fire({
          icon: "warning",
          title: `ข้อมูลไม่เป็นไปตามเงื่อนไข (status: ${response.status})`,
          text: result.message || "รูปแบบข้อมูลไม่ถูกต้อง",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fecc00",
        });
      } else if (response.status >= 500) {
        await Swal.fire({
          icon: "error",
          title: `เชื่อมเซิร์ฟเวอร์ไม่ได้ (status: ${response.status})`,
          text: result.message || "เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ กรุณาลองใหม่อีกครั้งในภายหลัง",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#d33",
        });
      } else {
        await Swal.fire({
          icon: "info",
          title: `สถานะการตอบกลับ (status: ${response.status})`,
          text: result.message || "ได้รับผลลัพธ์จากเซิร์ฟเวอร์",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#4f8ef7",
        });
      }
    } catch (error) {
      console.error(error);
      const isOffline = typeof navigator !== "undefined" && !navigator.onLine;
      await Swal.fire({
        icon: "error",
        title: "เชื่อมเซิร์ฟเวอร์ไม่ได้",
        text: isOffline
          ? "เชื่อมเซิร์ฟเวอร์ไม่ได้  (ไม่มีการเชื่อมต่ออินเทอร์เน็ต กรุณาตรวจสอบการเชื่อมต่อแล้วลองใหม่)"
          : "เชื่อมเซิร์ฟเวอร์ไม่ได้  กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตหรือเซิร์ฟเวอร์แล้วลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#d33",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 sm:p-6 transition-colors duration-300 ${
        darkMode
          ? "bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950"
          : "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100"
      }`}
    >
      <div className="w-full max-w-xl flex flex-col gap-4">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm shadow-xl active:scale-95 transition-all duration-200 border-2 ${
              darkMode
                ? "bg-amber-400 border-amber-300 text-slate-900 hover:bg-amber-300 shadow-amber-500/10 animate-pulse"
                : "bg-slate-900 border-slate-800 text-white hover:bg-slate-800 shadow-slate-950/20"
            }`}
          >
            {darkMode ? (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
                <span>เปิดโหมดสว่าง (Light)</span>
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
                <span>เปิดโหมดมืด (Dark)</span>
              </>
            )}
          </button>
        </div>

        <div
          className={`backdrop-blur rounded-2xl shadow-xl transition-all duration-300 border border-solid ${
            darkMode
              ? "bg-slate-900/95 shadow-indigo-950/20 border-slate-800"
              : "bg-white/90 shadow-indigo-100 border-slate-200"
          }`}
        >
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 sm:px-8 py-7 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-white">
                  ระบบดูสถานะห้องพัก
                </h1>
                <p className="text-blue-100 text-sm mt-0.5">
                  กรอกข้อมูลด้านล่างเพื่อสร้างบัญชีผู้ใช้ใหม่
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  className={`text-sm font-medium block mb-1.5 ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  ชื่อ
                </label>
                <input
                  type="text"
                  name="txt_firstname"
                  value={form.txt_firstname}
                  onChange={handleChange}
                  className={`w-full border rounded-lg px-4 py-2.5 outline-none transition focus:ring-2 placeholder:text-slate-400 ${
                    darkMode
                      ? "text-white bg-slate-800 border-slate-700 focus:border-indigo-500 focus:ring-indigo-950"
                      : "text-slate-900 bg-white border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                  }`}
                  placeholder="firstname"
                />
              </div>

              <div>
                <label
                  className={`text-sm font-medium block mb-1.5 ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  room_id
                </label>
                <input
                  type="text"
                  name="txt_roomid"
                  value={form.txt_roomid}
                  onChange={handleChange}
                  className={`w-full border rounded-lg px-4 py-2.5 outline-none transition focus:ring-2 placeholder:text-slate-400 ${
                    darkMode
                      ? "text-white bg-slate-800 border-slate-700 focus:border-indigo-500 focus:ring-indigo-950"
                      : "text-slate-900 bg-white border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                  }`}
                  placeholder="roomid"
                />
              </div>
            </div>

            <div>
              <label
                className={`text-sm font-medium block mb-1.5 ${
                  darkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                username (username)
              </label>
              <input
                type="text"
                name="txt_username"
                value={form.txt_username}
                onChange={handleChange}
                className={`w-full border rounded-lg px-4 py-2.5 outline-none transition focus:ring-2 placeholder:text-slate-400 ${
                  darkMode
                    ? "text-white bg-slate-800 border-slate-700 focus:border-indigo-500 focus:ring-indigo-950"
                    : "text-slate-900 bg-white border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                }`}
                placeholder="ชื่อผู้ใช้"
              />
            </div>

            <div>
              <label
                className={`text-sm font-medium block mb-1.5 ${
                  darkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                รหัสผ่าน (Password)
              </label>
              <input
                type="password"
                name="txt_password"
                value={form.txt_password}
                onChange={handleChange}
                className={`w-full border rounded-lg px-4 py-2.5 outline-none transition focus:ring-2 placeholder:text-slate-400 ${
                  darkMode
                    ? "text-white bg-slate-800 border-slate-700 focus:border-indigo-500 focus:ring-indigo-950"
                    : "text-slate-900 bg-white border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                }`}
                placeholder="password"
              />
            </div>

            <div className="pt-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg shadow-md shadow-blue-200 hover:shadow-lg hover:shadow-blue-300 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150"
              >
                {loading ? "กำลังบันทึก..." : "บันทึกข้อมูล"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}