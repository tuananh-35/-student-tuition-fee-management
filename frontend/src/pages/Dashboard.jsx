import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../services/api";

import Sidebar from "../components/Sidebar";
import StudentTable from "../components/StudentTable";
import AddStudent from "../components/AddStudent";
import Statistics from "../components/Statistics";
import TuitionChart from "../components/TuitionChart";
import ExportExcel from
"../components/ExportExcel";
import ExportPDF from
"../components/ExportPDF";

export default function Dashboard() {

  const [students, setStudents] =
    useState([]);

  const [attendance, setAttendance] =
    useState([]);

  const [page, setPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  const [search, setSearch] =
    useState("");

  const token =
    localStorage.getItem("token");

  const fetchStudents = async () => {

    try {

      const res = await axios.get(
        `${API_BASE_URL}/api/students?page=${page}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setStudents(
        res.data.students
      );

      setTotalPages(
        res.data.totalPages
      );

    } catch (err) {

      console.log(err);
    }
  };

  const fetchAttendance = async () => {

    try {

      const res = await axios.get(
        `${API_BASE_URL}/api/attendance`,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setAttendance(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  useEffect(() => {

    fetchStudents();

    fetchAttendance();

  }, [page]);

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("role");

    window.location.href = "/";
  };

  const totalStudents =
    students.length;

  const totalAttendance =
    attendance.filter(
      (a) => a.status === "Đi học"
    ).length;

  const totalTuition =
    totalAttendance * 100000;

  const chartData = [];

  const grouped = {};

  attendance.forEach((item) => {

    if (
      item.status !== "Đi học"
    ) return;

    const name =
      item.studentId?.fullName;

    if (!grouped[name]) {

      grouped[name] = 0;
    }

    grouped[name]++;
  });

  Object.keys(grouped).forEach(
    (name) => {

      chartData.push({

        name,

        total:
          grouped[name] * 100000

      });
    }
  );

  const filteredStudents =
    students.filter((student) =>
      student.fullName
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <div className="flex justify-between items-center mb-5">

          <h1 className="text-4xl font-bold">
            Dashboard
          </h1>
          <ExportExcel
  students={students}
/>
<ExportPDF
  students={students}
/>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-3 rounded-xl"
          >
            Logout
          </button>

        </div>

        <Statistics
          totalStudents={totalStudents}
          totalAttendance={totalAttendance}
          totalTuition={totalTuition}
        />

        <TuitionChart
          data={chartData}
        />

        <div className="mt-5">

          <AddStudent
            fetchStudents={fetchStudents}
          />

        </div>

        <input
          type="text"
          placeholder="Search student..."
          className="border p-3 rounded mb-5 w-full"
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        <StudentTable
          students={filteredStudents}
          fetchStudents={fetchStudents}
        />

        <div className="flex gap-3 mt-5 items-center">

          <button
            onClick={() =>
              setPage(page - 1)
            }
            disabled={page === 1}
            className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
          >
            Prev
          </button>

          <span className="text-xl font-bold">

            {page} / {totalPages}

          </span>

          <button
            onClick={() =>
              setPage(page + 1)
            }
            disabled={
              page === totalPages
            }
            className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}