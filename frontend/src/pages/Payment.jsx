import { useEffect, useState }
from "react";

import axios from "axios";
import { API_BASE_URL } from "../services/api";

import Sidebar from
"../components/Sidebar";

export default function Payment() {

  const [students, setStudents] =
    useState([]);

  const [attendance, setAttendance] =
    useState([]);

  const [payments, setPayments] =
    useState([]);

  const [selectedStudent,
    setSelectedStudent] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const token =
    localStorage.getItem("token");

  const [feePerSession,
    setFeePerSession] =
    useState(100000);

  const fetchData =
    async () => {

      try {

        const studentRes =
          await axios.get(
            `${API_BASE_URL}/api/students?page=1`,
            {
              headers: {
                Authorization: token,
              },
            }
          );

        setStudents(
          studentRes.data.students
        );

        const attendanceRes =
          await axios.get(
            `${API_BASE_URL}/api/attendance`,
            {
              headers: {
                Authorization: token,
              },
            }
          );

        setAttendance(
          attendanceRes.data
        );

        const paymentRes =
          await axios.get(
            `${API_BASE_URL}/api/payments`,
            {
              headers: {
                Authorization: token,
              },
            }
          );

        setPayments(
          paymentRes.data
        );

      } catch (err) {

        console.log(err);
      }
    };

  const fetchSetting =
    async () => {

      try {
        const res = await axios.get(
          `${API_BASE_URL}/api/settings`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        setFeePerSession(
          res.data.tuitionPerSession
        );
      } catch (err) {
        console.log(err);
      }
    };

  useEffect(() => {

    fetchData();
    fetchSetting();

  }, []);

  const addPayment =
    async () => {

      const amountNumber =
        Number(amount);

      if (
        !selectedStudent ||
        !amountNumber ||
        amountNumber <= 0
      ) {
        return alert(
          "Vui lòng chọn học sinh và nhập số tiền hợp lệ"
        );
      }

      try {

        await axios.post(
          `${API_BASE_URL}/api/payments`,
          {
            studentId:
              selectedStudent,
            amount: amountNumber
          },
          {
            headers: {
              Authorization: token,
            },
          }
        );

        alert("Thanh toán đã được lưu");
        setAmount("");
        fetchData();

      } catch (err) {

        console.log(err);
        alert(
          err.response?.data?.message ||
            "Lỗi khi lưu thanh toán"
        );
      }
    };

  const calculateSessions =
    (studentId) => {

      return attendance.filter(
        (a) =>

          a.studentId?._id ===
          studentId &&

          a.status ===
          "Đi học"

      ).length;
    };

  const calculatePaid =
    (studentId) => {

      return payments

      .filter(
        (p) =>
          p.studentId?._id ===
          studentId
      )

      .reduce(
        (sum, item) =>
          sum + item.amount,
        0
      );
    };

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold mb-5">

          Thanh toán học phí

        </h1>

        <div className="bg-white p-5 rounded-2xl shadow mb-5">

          <h2 className="text-2xl font-bold mb-4">

           Thêm thanh toán

          </h2>

          <div className="flex gap-4">

            <select
              className="border p-3 rounded flex-1"
              onChange={(e) =>
                setSelectedStudent(
                  e.target.value
                )
              }
            >

              <option value="">
                Chọn học sinh
              </option>

              {students.map((s) => (

                <option
                  key={s._id}
                  value={s._id}
                >
                  {s.fullName}
                </option>
              ))}

            </select>

            <input
              type="number"
              placeholder="Nhập số tiền"
              className="border p-3 rounded flex-1"
              onChange={(e) =>
                setAmount(
                  e.target.value
                )
              }
            />

            <button
              onClick={addPayment}
              className="bg-blue-500 text-white px-5 py-3 rounded"
            >
              Xác nhận
            </button>

          </div>

        </div>

        <table className="w-full bg-white shadow rounded-xl overflow-hidden">

          <thead className="bg-blue-500 text-white">

            <tr>

              <th className="p-3">
                Học sinh
              </th>

              <th className="p-3">
                Tổng học phí
              </th>

              <th className="p-3">
                Đã đóng
              </th>

              <th className="p-3">
                Còn thiếu
              </th>

              <th className="p-3">
                Trạng thái
              </th>

            </tr>

          </thead>

          <tbody>

            {students.map((student) => {

              const sessions =
                calculateSessions(
                  student._id
                );

              const total =
                sessions *
                feePerSession;

              const paid =
                calculatePaid(
                  student._id
                );

              const remaining =
                total - paid;

              return (

                <tr
                  key={student._id}
                  className="border-b"
                >

                  <td className="p-3">

                    {student.fullName}

                  </td>

                  <td className="p-3">

                    {total.toLocaleString()}đ

                  </td>

                  <td className="p-3 text-green-600 font-bold">

                    {paid.toLocaleString()}đ

                  </td>

                  <td className="p-3 text-red-600 font-bold">

                    {remaining.toLocaleString()}đ

                  </td>

                  <td className="p-3">

                    {remaining <= 0 ? (

                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">

                        Đã đóng

                      </span>

                    ) : (

                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">

                        Chưa đóng

                      </span>

                    )}

                  </td>

                </tr>
              );
            })}

          </tbody>

        </table>

      </div>

    </div>
  );
}