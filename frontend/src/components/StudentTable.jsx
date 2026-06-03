import axios from "axios";
import { API_BASE_URL } from "../services/api";

export default function StudentTable({
  students,
  fetchStudents
}) {

  const token = localStorage.getItem(
    "token"
  );

  const handleDelete = async (id) => {

    try {

      await axios.delete(
        `${API_BASE_URL}/api/students/${id}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      fetchStudents();

    } catch (err) {

      console.log(err);
    }
  };

  const handleEdit = async (student) => {

    const fullName = prompt(
      "Enter new name",
      student.fullName
    );

    const age = prompt(
      "Enter new age",
      student.age
    );

    if (!fullName || !age) return;

    try {

      await axios.put(
        `${API_BASE_URL}/api/students/${student._id}`,
        {
          fullName,
          age
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      fetchStudents();

    } catch (err) {

      console.log(err);
    }
  };

  return (

    <table className="w-full bg-white shadow rounded-xl overflow-hidden">

      <thead className="bg-blue-500 text-white">

        <tr>

          <th className="p-3">
            Name
          </th>

          <th className="p-3">
            Age
          </th>

          <th className="p-3">
            Class
          </th>

          <th className="p-3">
            Phone
          </th>

          <th className="p-3">
            Action
          </th>

        </tr>

      </thead>

      <tbody>

        {students.map((student) => (

          <tr
            key={student._id}
            className="border-b"
          >

            <td className="p-3">
              {student.fullName}
            </td>

            <td className="p-3">
              {student.age}
            </td>

            <td className="p-3">
              {student.className}
            </td>

            <td className="p-3">
              {student.phone}
            </td>

            <td className="p-3 flex gap-2">

              <button
                onClick={() =>
                  handleEdit(student)
                }
                className="bg-yellow-500 text-white px-4 py-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  handleDelete(student._id)
                }
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete
              </button>

            </td>

          </tr>
        ))}

      </tbody>

    </table>
  );
}