"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";

const TOTAL_DAYS_IN_CYCLE = 30;
const CURRENT_DAY_OF_CYCLE = 3; // วันที่ 3 ของรอบบิล 30 วัน -> เหลืออีก 27 วัน

const INITIAL_ROOMS = [
  { id: "101", roomName: "ห้อง 101", status: "occupied", tenant: "คุณกานดา", rent: 4500, dueDay: 3 },
  { id: "102", roomName: "ห้อง 102", status: "available", tenant: "-", rent: 4500, dueDay: 3 },
  { id: "103", roomName: "ห้อง 103", status: "occupied", tenant: "คุณธนา", rent: 4500, dueDay: 3 },
  { id: "104", roomName: "ห้อง 104", status: "available", tenant: "-", rent: 4500, dueDay: 3 },
  { id: "105", roomName: "ห้อง 105", status: "occupied", tenant: "คุณพิมพ์ชนก", rent: 4800, dueDay: 3 },
  { id: "106", roomName: "ห้อง 106", status: "available", tenant: "-", rent: 4500, dueDay: 3 },
  { id: "107", roomName: "ห้อง 107", status: "occupied", tenant: "คุณวรเมธ", rent: 4800, dueDay: 3 },
  { id: "108", roomName: "ห้อง 108", status: "available", tenant: "-", rent: 4500, dueDay: 3 },
  { id: "109", roomName: "ห้อง 109", status: "occupied", tenant: "คุณสโรชา", rent: 4500, dueDay: 3 },
  { id: "110", roomName: "ห้อง 110", status: "available", tenant: "-", rent: 4500, dueDay: 3 },
];

export default function HomePage() {
  const [rooms] = useState(INITIAL_ROOMS);
  const [filterStatus, setFilterStatus] = useState("all"); // all | available | occupied
  const [countdown, setCountdown] = useState({
    daysLeft: TOTAL_DAYS_IN_CYCLE - CURRENT_DAY_OF_CYCLE,
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  // นับถอยหลังแบบเรียลไทม์ (อ้างอิงวันที่ 3 ของรอบ 30 วัน เหลืออีก 27 วัน)
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        }
        if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        if (prev.daysLeft > 0) {
          return {
            ...prev,
            daysLeft: prev.daysLeft - 1,
            hours: 23,
            minutes: 59,
            seconds: 59,
          };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const summary = useMemo(() => {
    const total = rooms.length;
    const available = rooms.filter((r) => r.status === "available").length;
    const occupied = rooms.filter((r) => r.status === "occupied").length;
    const occupancyRate = Math.round((occupied / total) * 100);
    const estimatedMonthlyIncome = rooms
      .filter((r) => r.status === "occupied")
      .reduce((sum, r) => sum + r.rent, 0);

    return { total, available, occupied, occupancyRate, estimatedMonthlyIncome };
  }, [rooms]);

  const filteredRooms = useMemo(() => {
    if (filterStatus === "all") return rooms;
    return rooms.filter((r) => r.status === filterStatus);
  }, [rooms, filterStatus]);

  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round((CURRENT_DAY_OF_CYCLE / TOTAL_DAYS_IN_CYCLE) * 100))
  );

  const pad2 = (num) => String(num).padStart(2, "0");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* ส่วนหัว */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700 mb-2">
              WE HOUSE • ภาพรวมหอพักและรอบบิล
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
              หน้าหลักสถานะห้องพักและการชำระค่าเช่า
            </h1>
            <p className="text-slate-600 text-sm mt-1">
              ติดตามห้องว่าง ระยะเวลารอบบิลรายเดือน 30 วัน และข้อมูลผู้เช่าได้ในหน้าเดียว
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/register"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition shadow-sm"
            >
              + ลงทะเบียนผู้เช่า
            </Link>
            <Link
              href="/user"
              className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-sm font-medium transition shadow-sm"
            >
              จัดการข้อมูลผู้ใช้
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-sm font-medium transition"
            >
              ติดต่อเรา
            </Link>
          </div>
        </div>

        {/* การ์ดสรุปจำนวนห้อง */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500">ห้องพักทั้งหมด</p>
            <p className="text-3xl font-extrabold text-slate-800 mt-1">
              {summary.total} <span className="text-base font-normal text-slate-500">ห้อง</span>
            </p>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200 shadow-sm">
            <p className="text-sm text-emerald-700 font-medium">ห้องว่างพร้อมเข้าอยู่</p>
            <p className="text-3xl font-extrabold text-emerald-700 mt-1">
              {summary.available} <span className="text-base font-normal">ห้อง</span>
            </p>
          </div>

          <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200 shadow-sm">
            <p className="text-sm text-amber-800 font-medium">ห้องที่มีผู้เช่าแล้ว</p>
            <p className="text-3xl font-extrabold text-amber-800 mt-1">
              {summary.occupied} <span className="text-base font-normal">ห้อง</span>
            </p>
          </div>

          <div className="bg-indigo-50 rounded-2xl p-5 border border-indigo-200 shadow-sm">
            <p className="text-sm text-indigo-700 font-medium">อัตราการเข้าพัก / รายรับโดยประมาณ</p>
            <p className="text-2xl font-extrabold text-indigo-800 mt-1">
              {summary.occupancyRate}% • ฿{summary.estimatedMonthlyIncome.toLocaleString()}
            </p>
          </div>
        </div>

        {/* การ์ดแสดงระยะเวลาจ่ายค่าเช่ารายเดือน 30 วัน และตัวนับถอยหลัง */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-2xl p-6 sm:p-7 shadow-lg border border-slate-800">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-medium">
                <span>รอบบิลค่าเช่ารายเดือน: {TOTAL_DAYS_IN_CYCLE} วัน</span>
                <span>•</span>
                <span>ปัจจุบันวันที่ {CURRENT_DAY_OF_CYCLE} ของรอบบิล</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">
                นับถอยหลังระยะเวลาการชำระค่าเช่าห้องพัก
              </h2>
              <p className="text-slate-300 text-sm">
                กำหนดรอบการจ่ายค่าเช่าทุก {TOTAL_DAYS_IN_CYCLE} วัน ขณะนี้อยู่ที่วันที่{" "}
                <strong className="text-white">วันที่ {CURRENT_DAY_OF_CYCLE}</strong> เหลือระยะเวลานับถอยหลังอีก{" "}
                <strong className="text-amber-300">{countdown.daysLeft} วัน</strong> ก่อนครบกำหนดรอบบิล 30 วัน
              </p>

              {/* แถบความคืบหน้ารอบ 30 วัน */}
              <div className="pt-2">
                <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                  <span>วันที่ {CURRENT_DAY_OF_CYCLE} / {TOTAL_DAYS_IN_CYCLE} วัน</span>
                  <span>ผ่านไปแล้ว {progressPercent}%</span>
                </div>
                <div className="w-full h-3 bg-white/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* กล่องนับถอยหลัง วัน : ชั่วโมง : นาที : วินาที */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3 shrink-0">
              <div className="bg-white/10 backdrop-blur rounded-xl px-3 py-3 text-center min-w-[72px] border border-white/10">
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">
                  {pad2(countdown.daysLeft)}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">วัน</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl px-3 py-3 text-center min-w-[72px] border border-white/10">
                <div className="text-2xl sm:text-3xl font-extrabold text-white">
                  {pad2(countdown.hours)}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">ชั่วโมง</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl px-3 py-3 text-center min-w-[72px] border border-white/10">
                <div className="text-2xl sm:text-3xl font-extrabold text-white">
                  {pad2(countdown.minutes)}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">นาที</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl px-3 py-3 text-center min-w-[72px] border border-white/10">
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-300">
                  {pad2(countdown.seconds)}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">วินาที</div>
              </div>
            </div>
          </div>
        </div>

        {/* ส่วนรายการห้องพักทั้ง 10 ห้อง + ปุ่มกรองสถานะ */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-800">
              ผังสถานะห้องพัก (10 ห้อง — ว่าง {summary.available} ห้อง)
            </h2>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setFilterStatus("all")}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition ${
                  filterStatus === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50"
                }`}
              >
                ทั้งหมด (10)
              </button>
              <button
                type="button"
                onClick={() => setFilterStatus("available")}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition ${
                  filterStatus === "available"
                    ? "bg-emerald-600 text-white"
                    : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50"
                }`}
              >
                ห้องว่าง (5)
              </button>
              <button
                type="button"
                onClick={() => setFilterStatus("occupied")}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition ${
                  filterStatus === "occupied"
                    ? "bg-amber-600 text-white"
                    : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50"
                }`}
              >
                มีผู้เช่า (5)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {filteredRooms.map((room) => {
              const isAvailable = room.status === "available";
              return (
                <div
                  key={room.id}
                  className={`rounded-2xl p-5 border transition shadow-sm flex flex-col justify-between ${
                    isAvailable
                      ? "bg-white border-emerald-200 hover:border-emerald-400"
                      : "bg-white border-amber-200 hover:border-amber-400"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-lg font-bold text-slate-800">
                        {room.roomName}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          isAvailable
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {isAvailable ? "ว่าง" : "มีผู้เช่า"}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500">ผู้เช่าปัจจุบัน</p>
                    <p className="text-sm font-semibold text-slate-700 mb-2">
                      {room.tenant}
                    </p>

                    <p className="text-xs text-slate-500">ค่าเช่ารายเดือน (30 วัน)</p>
                    <p className="text-base font-bold text-blue-600">
                      ฿{room.rent.toLocaleString()} / เดือน
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      เหลืออีก {countdown.daysLeft} วัน
                    </span>
                    {isAvailable ? (
                      <Link
                        href="/register"
                        className="font-semibold text-emerald-700 hover:underline"
                      >
                        จอง / สมัคร →
                      </Link>
                    ) : (
                      <Link
                        href="/contact"
                        className="font-semibold text-slate-600 hover:underline"
                      >
                        แจ้งเรื่อง →
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}