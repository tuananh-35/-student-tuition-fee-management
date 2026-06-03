import { useEffect, useState }
from "react";

import axios
from "axios";
import { API_BASE_URL } from "../services/api";

export default function Viewer() {

  const [students,
    setStudents] =
    useState([]);

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData =
    async () => {

      try {

        const res =
          await axios.get(
            `${API_BASE_URL}/api/public/overview`
          );

        setStudents(
          res.data
        );

      } catch (err) {

        console.log(err);
      }
    };

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-8">

        Tra Cứu Học Sinh

      </h1>

      {students.map(
        (student) => (

        <div
          key={student._id}
          className="
          bg-white
          rounded-2xl
          shadow
          p-6
          mb-8
          "
        >

          <div className="mb-5">

            <h2 className="text-2xl font-bold">

              {student.fullName}

            </h2>

            <p>

              Lớp:
              {" "}
              {student.className}

            </p>

            <p>

              Số buổi học:
              {" "}
              {student.totalLessons}

            </p>

            <p>

              Học phí / buổi:
              {" "}
              {student.tuitionPerSession?.toLocaleString()}
              đ

            </p>

            <p className="font-bold text-red-500">

              Tổng học phí:
              {" "}
              {student.tuition.toLocaleString()}
              đ

            </p>

            <p className="font-bold text-green-600">

              Đã đóng:
              {" "}
              {student.paidAmount?.toLocaleString() ?? 0}
              đ

            </p>

            <p className="font-bold text-blue-600">

              Còn lại:
              {" "}
              {student.remainingTuition?.toLocaleString() ?? 0}
              đ

            </p>

          </div>

          <div className="mb-5">

            <h3 className="text-xl font-bold mb-2">

              Lịch Sử Điểm Danh

            </h3>

            <table className="w-full border">

              <thead>

                <tr className="bg-gray-200">

                  <th className="p-2">

                    Ngày

                  </th>

                  <th className="p-2">

                    Trạng thái

                  </th>

                </tr>

              </thead>

              <tbody>

                {student.attendanceHistory
                .map((a) => (

                  <tr
                    key={a._id}
                    className="border-b"
                  >

                    <td className="p-2">

                      {
                        a.scheduleId?.date
                      }

                    </td>

                    <td className="p-2">

                      {a.status}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-2">

              Lịch Học Sắp Tới

            </h3>

            <table className="w-full border">

              <thead>

                <tr className="bg-gray-200">

                  <th className="p-2">

                    Ngày

                  </th>

                  <th className="p-2">

                    Giờ học

                  </th>

                </tr>

              </thead>

              <tbody>

                {student
                .upcomingSchedules
                .map((s) => (

                  <tr
                    key={s._id}
                    className="border-b"
                  >

                    <td className="p-2">

                      {s.date}

                    </td>

                    <td className="p-2">

                      {s.startTime}
                      {" - "}
                      {s.endTime}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      ))}

    </div>
  );
}