"use client";

import React, { useState } from "react";
import Swal from "sweetalert2";

const CONTACT_API_URL =
  "https://6b0fc380c997849d0c510232.mockapi.io/api/v1/product";

export default function ContactPage() {
  const [form, setForm] = useState({
    txt_name: "",
    txt_email: "",
    txt_subject: "",
    txt_message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const hasEmpty =
      !form.txt_name.trim() ||
      !form.txt_email.trim() ||
      !form.txt_subject.trim() ||
      !form.txt_message.trim();

    if (hasEmpty) {
      await Swal.fire({
        icon: "warning",
        title: "ข้อมูลไม่ครบถ้วน (status: 400)",
        text: "กรุณากรอกข้อมูลให้ครบทุกช่องก่อนส่งข้อความ",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#fecc00",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.txt_name.trim(),
          email: form.txt_email.trim(),
          subject: form.txt_subject.trim(),
          message: form.txt_message.trim(),
        }),
      });

      const rawText = await response.text();
      let result = {};
      try {
        result = rawText ? JSON.parse(rawText) : {};
      } catch {
        result = { message: rawText };
      }

      if (response.status === 201 || response.status === 200 || response.ok) {
        await Swal.fire({
          icon: "success",
          title: `ส่งข้อความสำเร็จ (status: ${response.status})`,
          text: "เราได้รับข้อความของคุณเรียบร้อยแล้ว จะติดต่อกลับโดยเร็วที่สุด",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#2563eb",
        });
        setForm({
          txt_name: "",
          txt_email: "",
          txt_subject: "",
          txt_message: "",
        });
      } else if (response.status === 400) {
        await Swal.fire({
          icon: "warning",
          title: `ข้อมูลไม่ถูกต้อง (status: ${response.status})`,
          text: result.message || "กรุณาตรวจสอบข้อมูลที่กรอกอีกครั้ง",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fecc00",
        });
      } else if (response.status >= 500) {
        await Swal.fire({
          icon: "error",
          title: `ระบบขัดข้อง (status: ${response.status})`,
          text: result.message || "เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ กรุณาลองใหม่ภายหลัง",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#dc2626",
        });
      } else {
        await Swal.fire({
          icon: "info",
          title: `สถานะการตอบกลับ (status: ${response.status})`,
          text: result.message || "ได้รับผลลัพธ์จากระบบแล้ว",
          confirmButtonText: "ตกลง",
        });
      }
    } catch (error) {
      console.error("Contact submit error:", error);
      const isOffline =
        typeof navigator !== "undefined" && !navigator.onLine;
      await Swal.fire({
        icon: "error",
        title: "เชื่อมต่อเน็ตไม่ได้",
        text: isOffline
          ? "ไม่มีการเชื่อมต่ออินเทอร์เน็ต กรุณาตรวจสอบการเชื่อมต่อแล้วลองใหม่"
          : "ไม่สามารถส่งข้อความถึงเซิร์ฟเวอร์ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#dc2626",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
            ติดต่อเรา
          </h1>
          <p className="text-slate-600 mt-2">
            สอบถามข้อมูลเพิ่มเติม แจ้งปัญหา หรือฝากข้อความถึงทีมงาน WE HOUSE
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* ฝั่งซ้าย: ช่องทางติดต่อ */}
          <div className="bg-slate-900 text-slate-200 rounded-2xl p-6 shadow-lg flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-white">ข้อมูลการติดต่อ</h2>
              <div>
                <p className="text-xs uppercase tracking-wider text-blue-400 font-semibold">
                  ที่อยู่
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  123 ถนนตัวอย่าง ตำบลช้างเผือก อำเภอเมือง เชียงใหม่ 50300
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-blue-400 font-semibold">
                  โทรศัพท์
                </p>
                <p className="text-sm text-slate-300 mt-1">053-000-000</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-blue-400 font-semibold">
                  อีเมล
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  contact@wehouse.local
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-blue-400 font-semibold">
                  เวลาทำการ
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  จันทร์ - เสาร์ 08:30 - 17:30 น.
                </p>
              </div>
            </div>
          </div>

          {/* ฝั่งขวา: ฟอร์มส่งข้อความ */}
          <div className="md:col-span-2 bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              ส่งข้อความถึงเรา
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    ชื่อ-นามสกุล
                  </label>
                  <input
                    type="text"
                    name="txt_name"
                    value={form.txt_name}
                    onChange={handleChange}
                    placeholder="กรอกชื่อของคุณ"
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    อีเมล
                  </label>
                  <input
                    type="email"
                    name="txt_email"
                    value={form.txt_email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  หัวข้อเรื่อง
                </label>
                <input
                  type="text"
                  name="txt_subject"
                  value={form.txt_subject}
                  onChange={handleChange}
                  placeholder="เช่น สอบถามสถานะห้องพัก"
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  ข้อความ
                </label>
                <textarea
                  name="txt_message"
                  rows={4}
                  value={form.txt_message}
                  onChange={handleChange}
                  placeholder="พิมพ์รายละเอียดที่ต้องการติดต่อ..."
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow transition disabled:opacity-60"
              >
                {isSubmitting ? "กำลังส่งข้อความ..." : "ส่งข้อความ"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}