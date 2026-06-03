export default function Statistics({

  totalStudents,

  totalAttendance,

  totalTuition

}) {

  return (

    <div className="grid grid-cols-3 gap-5 mb-5">

      <div className="bg-white p-5 rounded-2xl shadow">

        <h2 className="text-xl font-bold">

          Học Sinh

        </h2>

        <p className="text-3xl mt-3">

          {totalStudents}

        </p>

      </div>

      <div className="bg-white p-5 rounded-2xl shadow">

        <h2 className="text-xl font-bold">

          Buổi Học

        </h2>

        <p className="text-3xl mt-3">

          {totalAttendance}

        </p>

      </div>

      <div className="bg-white p-5 rounded-2xl shadow">

        <h2 className="text-xl font-bold">

          Tổng Học Phí

        </h2>

        <p className="text-3xl mt-3">

          {totalTuition.toLocaleString()}đ

        </p>

      </div>

    </div>
  );
}