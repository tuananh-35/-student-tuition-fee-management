import { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../services/api";

export default function AddStudent({
  fetchStudents
}) {

  const [form, setForm] = useState({

    fullName: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    className: ""

  });

  const token = localStorage.getItem(
    "token"
  );

  const handleSubmit = async () => {

    try {

      await axios.post(
        `${API_BASE_URL}/api/students`,
        form,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      alert("Student Added");

      fetchStudents();

    } catch (err) {

      console.log(err);
    }
  };

  return (

    <div className="bg-white p-5 rounded-2xl shadow mb-5">

      <h2 className="text-2xl font-bold mb-5">
        Add Student
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <input
          placeholder="Full Name"
          className="border p-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              fullName: e.target.value
            })
          }
        />

        <input
          placeholder="Age"
          className="border p-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              age: e.target.value
            })
          }
        />

        <input
          placeholder="Gender"
          className="border p-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              gender: e.target.value
            })
          }
        />

        <input
          placeholder="Phone"
          className="border p-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value
            })
          }
        />

        <input
          placeholder="Address"
          className="border p-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              address: e.target.value
            })
          }
        />

        <input
          placeholder="Class"
          className="border p-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              className: e.target.value
            })
          }
        />

      </div>

      <button
        onClick={handleSubmit}
        className="mt-5 bg-green-500 text-white px-5 py-3 rounded"
      >
        Add Student
      </button>

    </div>
  );
}