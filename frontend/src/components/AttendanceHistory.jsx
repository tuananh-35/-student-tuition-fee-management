import { useEffect,
useState } from "react";

import axios from "axios";
import { API_BASE_URL } from "../services/api";

export default function AttendanceHistory({

  student

}) {

  const [data,
    setData] =
    useState(null);

  const token =
    localStorage.getItem(
      "token"
    );

  useEffect(() => {
    if (!student) return;

    fetchData();
  }, [student]);

  const fetchData =
    async () => {

      try {

        const res =
          await axios.get(

            `${API_BASE_URL}/api/attendance/summary/${student._id}`,

            {
              headers: {
                Authorization:
                  token,
              },
            }
          );

        setData(
          res.data
        );

      } catch (err) {

        console.log(err);
      }
    };

  if (!data)
    return null;

  return (

    <div className="mt-4 bg-gray-50 p-4 rounded-2xl">

      <div className="grid grid-cols-2 gap-4 mb-5">

        <div className="bg-green-100 p-4 rounded-xl">

          <p className="text-lg font-bold">

            Số Buổi Có Mặt

          </p>

          <p className="text-3xl">

            {data.totalPresent}

          </p>

        </div>

        <div className="bg-red-100 p-4 rounded-xl">

          <p className="text-lg font-bold">

            Số Buổi Vắng

          </p>

          <p className="text-3xl">

            {data.totalAbsent}

          </p>

        </div>

      </div>

      <h2 className="text-2xl font-bold mb-4">

        Lịch Sử Học

      </h2>

      <div className="space-y-3 max-h-[400px] overflow-y-auto">

        {data.history.map((item) => (

          <div
            key={item._id}
            className="bg-white p-4 rounded-xl shadow"
          >

            <p>

              <span className="font-bold">

                Ngày:

              </span>

              {" "}

              {
                item.scheduleId?.date
              }

            </p>

            <p>

              <span className="font-bold">

                Ca học:

              </span>

              {" "}

              {
                item.scheduleId?.startTime
              }

              {" - "}

              {
                item.scheduleId?.endTime
              }

            </p>

            <p>

              <span className="font-bold">

                Lớp:

              </span>

              {" "}

              {
                item.scheduleId?.className
              }

            </p>

            <p>

              <span className="font-bold">

                Trạng thái:

              </span>

              {" "}

              {item.status ===
              "Đi học"

                ? (
                  <span className="text-green-600 font-bold">

                    Có mặt

                  </span>
                )

                : (
                  <span className="text-red-600 font-bold">

                    Vắng

                  </span>
                )}

            </p>

          </div>
        ))}

      </div>

    </div>
  );
}