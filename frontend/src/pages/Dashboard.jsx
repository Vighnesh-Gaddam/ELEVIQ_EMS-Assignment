import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { HiOutlineUsers, HiOutlineOfficeBuilding, HiOutlinePlus } from "react-icons/hi";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import { fetchEmployees } from "../features/employees/employeeSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const { list, total, departments, loading } = useSelector(
    (state) => state.employees
  );
  
  const RECENT_LIMIT = 4;
  useEffect(() => {
    dispatch(fetchEmployees({ limit: RECENT_LIMIT, sortBy: "createdAt", sortOrder: "desc" }));
  }, [dispatch]);


  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {userInfo?.name} 👋
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Here's a quick overview of your organization.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-primary-50 p-3">
                <HiOutlineUsers className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Employees</p>
                <p className="text-2xl font-bold text-gray-900">{total}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-green-50 p-3">
                <HiOutlineOfficeBuilding className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Departments</p>
                <p className="text-2xl font-bold text-gray-900">
                  {departments.length}
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/employees/add"
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-primary-300 bg-primary-50 p-6 text-primary-700 shadow-sm transition hover:bg-primary-100"
          >
            <HiOutlinePlus className="h-5 w-5" />
            <span className="font-medium">Add New Employee</span>
          </Link>
        </div>

        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Recently Added
            </h2>
            <Link
              to="/employees"
              className="text-sm font-medium text-primary-600 hover:underline"
            >
              View all →
            </Link>
          </div>

          {loading ? (
            <Spinner fullScreen={false} />
          ) : list.length === 0 ? (
            <p className="text-sm text-gray-500">No employees added yet.</p>
          ) : (
            <div className="divide-y divide-gray-100">
              {list.slice(0, RECENT_LIMIT).map((emp) => (
                <div
                  key={emp._id}
                  className="flex items-center justify-between py-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        emp.profileImage?.url ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          emp.fullName
                        )}&background=2563eb&color=fff`
                      }
                      alt={emp.fullName}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {emp.fullName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {emp.designation} · {emp.department}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                    {emp.employeeId}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
