import {

  LayoutDashboard,
  CalendarCheck,
  Wallet,
  CreditCard,
  CalendarDays,
  LogOut,
  UserCircle2

} from "lucide-react";

import {

  Link,
  useLocation,
  useNavigate

} from "react-router-dom";

export default function Sidebar() {

  const location =
    useLocation();

  const navigate =
    useNavigate();

  const role =
    localStorage.getItem("role");

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "role"
    );

    navigate("/");
  };

  const menuClass =
    (path) =>

      `flex items-center gap-3 p-3 rounded-xl transition-all duration-300
      ${
        location.pathname === path

        ? "bg-blue-500 text-white shadow-lg"

        : "hover:bg-gray-800 text-gray-200"
      }`;

  return (

    <div className="w-[270px] bg-gray-900 text-white min-h-screen p-5 flex flex-col justify-between">

      <div>

        <h1 className="text-3xl font-bold mb-10">

          Quản Lý Học Sinh

        </h1>

        <div className="bg-gray-800 p-4 rounded-2xl mb-8 flex items-center gap-3">

          <UserCircle2 size={45} />

          <div>

            <p className="font-bold">

              Admin

            </p>

            <p className="text-sm text-gray-300">

              {role}

            </p>

          </div>

        </div>

        <ul className="space-y-3">

          <li>

            <Link
              to="/dashboard"
              className={
                menuClass(
                  "/dashboard"
                )
              }
            >

              <LayoutDashboard />

              Tổng Quan

            </Link>

          </li>

          <li>

            <Link
              to="/attendance"
              className={
                menuClass(
                  "/attendance"
                )
              }
            >

              <CalendarCheck />

              Điểm Danh

            </Link>

          </li>

          <li>

            <Link
              to="/schedule"
              className={
                menuClass(
                  "/schedule"
                )
              }
            >

              <CalendarDays />

              Lịch Học

            </Link>

          </li>

          <li>

            <Link
              to="/tuition"
              className={
                menuClass(
                  "/tuition"
                )
              }
            >

              <Wallet />

              Học Phí

            </Link>

          </li>

          <li>

            <Link
              to="/payment"
              className={
                menuClass(
                  "/payment"
                )
              }
            >

              <CreditCard />

              Thanh Toán

            </Link>

          </li>

        </ul>

      </div>

      <button
        onClick={logout}
        className="flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 transition-all duration-300 p-3 rounded-xl"
      >

        <LogOut />

        Đăng Xuất

      </button>

    </div>
  );
}