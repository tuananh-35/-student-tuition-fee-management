
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../services/api";
import Sidebar from "../components/Sidebar";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function Schedule() {

  const [schedules, setSchedules] =
    useState([]);

  const [selectedDate,
    setSelectedDate] =
    useState("");

  const [form, setForm] =
    useState({
      className: "",
      startTime: "",
      endTime: ""
    });

  const token =
    localStorage.getItem("token");

  const role =
    localStorage.getItem("role");

  const fetchSchedules =
    async () => {

      try {

        const res =
          await axios.get(
            `${API_BASE_URL}/api/schedules`,
            {
              headers: {
                Authorization: token
              }
            }
          );

        setSchedules(res.data);

      } catch (err) {

        console.log(err);
      }
    };

  useEffect(() => {

    fetchSchedules();

  }, []);

  const createSchedule =
    async () => {

      if (
        !form.className ||
        !selectedDate ||
        !form.startTime ||
        !form.endTime
      ) {

        return alert(
          "Vui lòng nhập đầy đủ thông tin"
        );
      }

      try {

        await axios.post(
          `${API_BASE_URL}/api/schedules`,
          {
            ...form,
            date: selectedDate,
            createdBy: role
          },
          {
            headers: {
              Authorization: token
            }
          }
        );

        alert(
          "Tạo lịch học thành công"
        );

        setForm({
          className: "",
          startTime: "",
          endTime: ""
        });

        fetchSchedules();

      } catch (err) {

        console.log(err);
      }
    };

  const deleteSchedule =
    async (id) => {

      if (
        !window.confirm(
          "Bạn có chắc muốn xóa lịch học này?"
        )
      ) {
        return;
      }

      try {

        await axios.delete(
          `${API_BASE_URL}/api/schedules/${id}`,
          {
            headers: {
              Authorization: token
            }
          }
        );

        alert(
          "Đã xóa lịch học"
        );

        fetchSchedules();

      } catch (err) {

        console.log(err);

        alert(
          "Xóa thất bại"
        );
      }
    };

  const events =
    schedules.map((item) => ({
      title:
        `${item.className} (${item.startTime})`,
      date: item.date
    }));

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold mb-5">

          Quản Lý Lịch Học

        </h1>

        {role === "admin" && (

          <div className="bg-white p-5 rounded-2xl shadow mb-5">

            <h2 className="text-2xl font-bold mb-4">

              Tạo Lịch Học

            </h2>

            <div className="grid grid-cols-2 gap-4">

              <input
                type="text"
                value={form.className}
                placeholder="Tên lớp"
                className="border p-3 rounded"
                onChange={(e) =>
                  setForm({
                    ...form,
                    className:
                      e.target.value
                  })
                }
              />

              <input
                type="date"
                className="border p-3 rounded"
                value={selectedDate}
                onChange={(e) =>
                  setSelectedDate(
                    e.target.value
                  )
                }
              />

              <input
                type="time"
                className="border p-3 rounded"
                value={form.startTime}
                onChange={(e) =>
                  setForm({
                    ...form,
                    startTime:
                      e.target.value
                  })
                }
              />

              <input
                type="time"
                className="border p-3 rounded"
                value={form.endTime}
                onChange={(e) =>
                  setForm({
                    ...form,
                    endTime:
                      e.target.value
                  })
                }
              />

            </div>

            <button
              onClick={createSchedule}
              className="
                mt-5
                bg-blue-500
                hover:bg-blue-600
                text-white
                px-5
                py-3
                rounded-xl
              "
            >
              Tạo Lịch
            </button>

          </div>
        )}

        <div className="bg-white p-5 rounded-2xl shadow mb-5">

          <FullCalendar
            plugins={[
              dayGridPlugin,
              interactionPlugin
            ]}
            initialView="dayGridMonth"
            events={events}
            height="80vh"
            dateClick={(info) => {

              if (role === "admin") {

                setSelectedDate(
                  info.dateStr
                );
              }
            }}
          />

        </div>

        <div className="bg-white p-5 rounded-2xl shadow">

          <h2 className="text-2xl font-bold mb-4">

            Danh Sách Lịch Học

          </h2>

          <table className="w-full">

            <thead className="bg-blue-500 text-white">

              <tr>

                <th className="p-3">
                  Lớp
                </th>

                <th className="p-3">
                  Ngày
                </th>

                <th className="p-3">
                  Bắt Đầu
                </th>

                <th className="p-3">
                  Kết Thúc
                </th>

                {role === "admin" && (

                  <th className="p-3">
                    Thao Tác
                  </th>

                )}

              </tr>

            </thead>

            <tbody>

              {schedules.map((s) => (

                <tr
                  key={s._id}
                  className="border-b"
                >

                  <td className="p-3">
                    {s.className}
                  </td>

                  <td className="p-3">
                    {s.date}
                  </td>

                  <td className="p-3">
                    {s.startTime}
                  </td>

                  <td className="p-3">
                    {s.endTime}
                  </td>

                  {role === "admin" && (

                    <td className="p-3">

                      <button
                        onClick={() =>
                          deleteSchedule(
                            s._id
                          )
                        }
                        className="
                          bg-red-500
                          hover:bg-red-600
                          text-white
                          px-4
                          py-2
                          rounded-lg
                        "
                      >
                        Xóa
                      </button>

                    </td>

                  )}

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

