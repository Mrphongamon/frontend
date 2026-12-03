"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";

const API_URL = "https://6b0fc380c997849d0c510232.mockapi.io/api/v1/product";

export default function UsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  // State สำหรับการแก้ไขข้อมูล (Edit Modal)
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    firstname: "",
    lastname: "",
    username: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    setIsAuth(true);
    fetchUsers();
  }, [router]);

  // 1. ดึงข้อมูลผู้ใช้ทั้งหมด (Read)
  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL, { cache: "no-store" });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data = await response.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Fetch error:", error);
      Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: "ไม่สามารถโหลดข้อมูลผู้ใช้ได้",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // 2. ฟังก์ชันลบข้อมูล (Delete)
  const handleDelete = async (id, name) => {
    const result = await Swal.fire({
      title: "ยืนยันการลบ?",
      text: `คุณต้องการลบผู้ใช้ "${name}" (ID: ${id}) ใช่หรือไม่?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "ใช่, ลบเลย!",
      cancelButtonText: "ยกเลิก",
    });

    if (result.isConfirmed) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          await Swal.fire({
            icon: "success",
            title: "ลบสำเร็จ!",
            text: "ลบข้อมูลผู้ใช้งานเรียบร้อยแล้ว",
            timer: 1500,
            showConfirmButton: false,
          });
          fetchUsers(); // รีโหลดข้อมูลตารางใหม่
        } else {
          throw new Error(`Status ${response.status}`);
        }
      } catch (error) {
        console.error("Delete error:", error);
        Swal.fire({
          icon: "error",
          title: "ลบไม่สำเร็จ",
          text: "เกิดข้อผิดพลาดจากเซิร์ฟเวอร์ในการลบข้อมูล",
        });
      }
    }
  };

  // 3. เริ่มต้นแก้ไขข้อมูล (เปิด Pop-up Modal)
  const handleStartEdit = (user) => {
    setEditingUser(user);
    setEditForm({
      firstname: user.firstname || user.first_name || "",
      lastname: user.lastname || user.last_name || "",
      username: user.username || "",
    });
  };

  // 4. ฟังก์ชันบันทึกการแก้ไขข้อมูล (Update / PUT)
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingUser) return;

    try {
      const response = await fetch(`${API_URL}/${editingUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstname: editForm.firstname,
          lastname: editForm.lastname,
          username: editForm.username,
        }),
      });

      if (response.ok) {
        await Swal.fire({
          icon: "success",
          title: "แก้ไขสำเร็จ!",
          text: "อัปเดตข้อมูลผู้ใช้งานเรียบร้อยแล้ว",
          timer: 1500,
          showConfirmButton: false,
        });
        setEditingUser(null);
        fetchUsers(); // รีโหลดตารางใหม่
      } else {
        throw new Error(`Status ${response.status}`);
      }
    } catch (error) {
      console.error("Update error:", error);
      Swal.fire({
        icon: "error",
        title: "แก้ไขไม่สำเร็จ",
        text: "เกิดข้อผิดพลาดในการอัปเดตข้อมูล",
      });
    }
  };

  if (isLoading) {
    if (!isAuth) return null;
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600 font-medium">กำลังโหลดข้อมูลผู้ใช้...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-slate-800">จัดการข้อมูลผู้ใช้งาน</h1>
          <div className="flex gap-2">
            <Link
              href="/register"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition font-medium"
            >
              + เพิ่มผู้ใช้ใหม่
            </Link>
            <button
              onClick={fetchUsers}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm transition"
            >
              รีเฟรชข้อมูล
            </button>
          </div>
        </div>

        {/* ตารางแสดงข้อมูลผู้ใช้ */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 text-sm">
                <th className="p-4">ID</th>
                <th className="p-4">ชื่อ</th>
                <th className="p-4">นามสกุล</th>
                <th className="p-4">Username</th>
                <th className="p-4 text-center">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
              {users.length > 0 ? (
                users.map((item) => {
                  const firstName = item.firstname || item.first_name || "";
                  const lastName = item.lastname || item.last_name || "";
                  return (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="p-4 font-mono">{item.id}</td>
                      <td className="p-4">{firstName || "-"}</td>
                      <td className="p-4">{lastName || "-"}</td>
                      <td className="p-4">{item.username || "-"}</td>
                      <td className="p-4 text-center flex justify-center gap-2">
                        {/* ปุ่มเปิดแก้ไข */}
                        <button
                          onClick={() => handleStartEdit(item)}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-md transition text-xs font-medium"
                        >
                          แก้ไข
                        </button>
                        {/* ปุ่มลบ */}
                        <button
                          onClick={() => handleDelete(item.id, `${firstName} ${lastName}`)}
                          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-md transition text-xs font-medium"
                        >
                          ลบ
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-slate-400">
                    ไม่พบข้อมูลผู้ใช้งาน
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pop-up Modal สำหรับแก้ไขข้อมูล */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4">
              แก้ไขข้อมูลผู้ใช้ (ID: {editingUser.id})
            </h2>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">ชื่อ</label>
                <input
                  type="text"
                  value={editForm.firstname}
                  onChange={(e) => setEditForm({ ...editForm, firstname: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">นามสกุล</label>
                <input
                  type="text"
                  value={editForm.lastname}
                  onChange={(e) => setEditForm({ ...editForm, lastname: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Username</label>
                <input
                  type="text"
                  value={editForm.username}
                  onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium transition"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-sm font-medium transition"
                >
                  บันทึกการแก้ไข
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}