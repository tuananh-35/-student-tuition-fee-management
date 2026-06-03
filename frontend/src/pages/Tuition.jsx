import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import { API_BASE_URL } from "../services/api";

export default function Tuition() {

  const [attendance, setAttendance] =
    useState([]);

  const [feePerSession,
    setFeePerSession] =
    useState(100000);

  const token =
    localStorage.getItem("token");

  const role =
    localStorage.getItem("role");

  const fetchAttendance =
    async () => {

      try {

        const res =
          await axios.get(
            `${API_BASE_URL}/api/attendance`,
            {
              headers: {
                Authorization: token,
              },
            }
          );

        setAttendance(
          res.data
        );

      } catch (err) {

        console.log(err);

        alert(
          "Không tải được dữ liệu điểm danh"
        );
      }
    };

  const fetchSetting = async () => {

  try {

    const res =
      await axios.get(
        `${API_BASE_URL}/api/settings`,
        {
          headers: {
            Authorization: token
          }
        }
      );

    setFeePerSession(
      res.data.tuitionPerSession
    );

  } catch (err) {

    console.log(err);
  }
};
  const saveSetting =
    async () => {

      try {

        await axios.put(
          `${API_BASE_URL}/api/settings`,
          {
            tuitionPerSession:
              feePerSession
          },
          {
            headers: {
              Authorization: token
            }
          }
        );

        alert(
          "Đã cập nhật học phí"
        );

      } catch (err) {

        console.log(err);

        alert(
          "Không thể cập nhật học phí"
        );
      }
    };

  useEffect(() => {

    fetchAttendance();

    fetchSetting();

  }, []);

  const groupedData = {};

  attendance.forEach((item) => {

    if (
      item.status !== "Đi học"
    ) return;

    const studentName =
      item.studentId?.fullName ||
      "Không xác định";

    if (
      !groupedData[
        studentName
      ]
    ) {

      groupedData[
        studentName
      ] = {

        fullName:
          studentName,

        className:
          item.studentId
            ?.className || "",

        totalLessons: 0

      };
    }

    groupedData[
      studentName
    ].totalLessons++;
  });

  const data =
    Object.values(
      groupedData
    ).map((item) => ({

      ...item,

      tuitionPerLesson:
        feePerSession,

      totalTuition:
        item.totalLessons *
        feePerSession

    }));

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold mb-6">

          Quản Lý Học Phí

        </h1>

        {role === "admin" && (

          <div className="bg-white p-5 rounded-2xl shadow mb-6">

            <h2 className="text-xl font-bold mb-3">

              Học phí mỗi buổi

            </h2>

            <div className="flex gap-3">

              <input
                type="number"
                value={feePerSession}
                onChange={(e) =>
                  setFeePerSession(
                    Number(
                      e.target.value
                    )
                  )
                }
                className="border p-3 rounded w-64"
              />

              <button
                onClick={
                  saveSetting
                }
                className="bg-blue-500 text-white px-5 py-3 rounded"
              >
                Lưu
              </button>

            </div>

          </div>

        )}

        <div className="bg-white rounded-2xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-blue-500 text-white">

              <tr>

                <th className="p-4">
                  Học Sinh
                </th>

                <th className="p-4">
                  Lớp
                </th>

                <th className="p-4">
                  Số Buổi Học
                </th>

                <th className="p-4">
                  Học Phí / Buổi
                </th>

                <th className="p-4">
                  Tổng Học Phí
                </th>

              </tr>

            </thead>

            <tbody>

              {data.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center p-8 text-gray-500"
                  >

                    Chưa có dữ liệu điểm danh

                  </td>

                </tr>

              ) : (

                data.map(
                  (
                    item,
                    index
                  ) => (

                    <tr
                      key={index}
                      className="border-b hover:bg-gray-50"
                    >

                      <td className="p-4">
                        {
                          item.fullName
                        }
                      </td>

                      <td className="p-4">
                        {
                          item.className
                        }
                      </td>

                      <td className="p-4 font-bold">
                        {
                          item.totalLessons
                        }
                      </td>

                      <td className="p-4">
                        {item.tuitionPerLesson.toLocaleString()}
                        đ
                      </td>

                      <td className="p-4 font-bold text-red-500">
                        {item.totalTuition.toLocaleString()}
                        đ
                      </td>

                    </tr>
                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}