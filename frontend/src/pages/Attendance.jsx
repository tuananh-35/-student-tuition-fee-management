import { useEffect, useState }
from "react";

import axios from "axios";
import { API_BASE_URL } from "../services/api";

import Sidebar from
"../components/Sidebar";
import AttendanceHistory
from "../components/AttendanceHistory";

export default function Attendance() {

  const [students, setStudents] =
    useState([]);

  const [schedules, setSchedules] =
    useState([]);

  const [selectedSchedule,
    setSelectedSchedule] =
    useState("");

  const [selectedScheduleInfo,
    setSelectedScheduleInfo] =
    useState(null);
    const [selectedStudent,
setSelectedStudent] =
useState(null);

  const token =
    localStorage.getItem("token");

  const fetchStudents =
    async () => {

      try {

        const res =
          await axios.get(
            `${API_BASE_URL}/api/students?page=1`,
            {
              headers: {
                Authorization: token,
              },
            }
          );

        setStudents(
          res.data.students
        );

      } catch (err) {

        console.log(err);
      }
    };

  const fetchSchedules =
    async () => {

      try {

        const res =
          await axios.get(
            `${API_BASE_URL}/api/schedules`,
            {
              headers: {
                Authorization: token,
              },
            }
          );

        setSchedules(
          res.data
        );

      } catch (err) {

        console.log(err);
      }
    };

  useEffect(() => {

    fetchStudents();

    fetchSchedules();

  }, []);

  const handleSelectSchedule =
    (value) => {

      setSelectedSchedule(value);

      const found =
        schedules.find(
          (s) => s._id === value
        );

      setSelectedScheduleInfo(
        found
      );
    };

  const markAttendance =
    async (
      studentId,
      status
    ) => {

      if (!selectedSchedule) {

        return alert(
          "Vui lòng chọn lịch học"
        );
      }

      try {

        await axios.post(
          `${API_BASE_URL}/api/attendance`,
          {

            studentId,

            scheduleId:
              selectedSchedule,

            status

          },
          {
            headers: {
              Authorization: token,
            },
          }
        );

        alert(
          "Điểm danh thành công"
        );

      } catch (err) {

        console.log(err);

        alert(
          "Lỗi điểm danh"
        );
      }
    };

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold mb-5">

          Điểm Danh

        </h1>

        <div className="bg-white p-5 rounded-2xl shadow mb-5">

          <h2 className="text-2xl font-bold mb-3">

            Chọn Lịch Học

          </h2>

          <select
            className="border p-3 rounded w-full"
            onChange={(e) =>
              handleSelectSchedule(
                e.target.value
              )
            }
          >

            <option value="">
              Chọn lịch học
            </option>

            {schedules.map((s) => (

              <option
                key={s._id}
                value={s._id}
              >

                {s.className}
                {" | "}
                {s.date}
                {" | "}
                {s.startTime}
                {" - "}
                {s.endTime}

              </option>
            ))}

          </select>

          {selectedScheduleInfo && (

            <div className="mt-5 bg-blue-50 border border-blue-200 p-4 rounded-xl">

              <h3 className="text-xl font-bold text-blue-700">

                Thông Tin Buổi Học

              </h3>

              <p className="mt-2">

                <span className="font-bold">

                  Lớp:

                </span>

                {" "}

                {
                  selectedScheduleInfo.className
                }

              </p>

              <p>

                <span className="font-bold">

                  Ngày:

                </span>

                {" "}

                {
                  selectedScheduleInfo.date
                }

              </p>

              <p>

                <span className="font-bold">

                  Thời Gian:

                </span>

                {" "}

                {
                  selectedScheduleInfo.startTime
                }

                {" - "}

                {
                  selectedScheduleInfo.endTime
                }

              </p>

            </div>
          )}

        </div>

        <table className="w-full bg-white shadow rounded-xl overflow-hidden">

          <thead className="bg-blue-500 text-white">

            <tr>

              <th className="p-3">

                Họ Tên

              </th>

              <th className="p-3">

                Lớp

              </th>

              <th className="p-3">

                Điểm Danh

              </th>

            </tr>

          </thead>

          <tbody>

            {students.map((student) => (

              <tr
                key={student._id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-3">

                  {student.fullName}

                </td>

                <td className="p-3">

                  {student.className}

                </td>

                <td className="p-3 flex gap-2 flex-wrap">

  <button
    onClick={() =>
      markAttendance(
        student._id,
        "Đi học"
      )
    }
    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
  >

    Có Mặt

  </button>

  <button
    onClick={() =>
      markAttendance(
        student._id,
        "Vắng"
      )
    }
    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
  >

    Vắng

  </button>

  <button
    onClick={() =>
      setSelectedStudent(
        student
      )
    }
    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
  >

    Xem Lịch Sử

  </button>
  {
  selectedStudent && (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-[700px] max-h-[90vh] overflow-y-auto p-6 rounded-3xl">

        <div className="flex justify-between items-center mb-5">

          <h1 className="text-3xl font-bold">

            {
              selectedStudent.fullName
            }

          </h1>

          <button
            onClick={() =>
              setSelectedStudent(
                null
              )
            }
            className="bg-red-500 text-white px-4 py-2 rounded"
          >

            Đóng

          </button>

        </div>

        <AttendanceHistory
          student={
            selectedStudent
          }
        />

      </div>

    </div>
  )
}

</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}