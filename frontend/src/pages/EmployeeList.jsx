import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  HiOutlineSearch,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlinePlus,
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import ConfirmModal from "../components/ConfirmModal";
import {
  fetchEmployees,
  deleteEmployee,
} from "../features/employees/employeeSlice";

const useDebounce = (value, delay) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
};

const EmployeeList = () => {
  const dispatch = useDispatch();
  const { list, departments, loading, actionLoading, page, pages, total } =
    useSelector((state) => state.employees);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sortBy, setSortBy] = useState("fullName");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const debouncedSearch = useDebounce(search, 400);

  const loadEmployees = useCallback(() => {
    dispatch(
      fetchEmployees({
        search: debouncedSearch,
        department,
        sortBy,
        sortOrder,
        page: currentPage,
        limit: 8,
      })
    );
  }, [dispatch, debouncedSearch, department, sortBy, sortOrder, currentPage]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, department, sortBy, sortOrder]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const confirmDelete = async () => {
    const result = await dispatch(deleteEmployee(deleteTarget._id));
    if (deleteEmployee.fulfilled.match(result)) {
      toast.success("Employee deleted");
      setDeleteTarget(null);
      loadEmployees();
    } else {
      toast.error(result.payload || "Failed to delete employee");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Employees</h1>
            <p className="mt-1 text-sm text-gray-500">{total} total records</p>
          </div>
          <Link
            to="/employees/add"
            className="flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700"
          >
            <HiOutlinePlus className="h-4 w-4" />
            Add Employee
          </Link>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <HiOutlineSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="All">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split("-");
              setSortBy(field);
              setSortOrder(order);
            }}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="fullName-asc">Name (A-Z)</option>
            <option value="fullName-desc">Name (Z-A)</option>
            <option value="joiningDate-desc">Newest Joined</option>
            <option value="joiningDate-asc">Oldest Joined</option>
            <option value="salary-desc">Salary (High-Low)</option>
            <option value="salary-asc">Salary (Low-High)</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {loading ? (
            <div className="p-10">
              <Spinner fullScreen={false} />
            </div>
          ) : list.length === 0 ? (
            <p className="p-10 text-center text-sm text-gray-500">
              No employees found. Try adjusting your filters.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-3">Employee</th>
                    <th
                      className="cursor-pointer px-4 py-3"
                      onClick={() => handleSort("employeeId")}
                    >
                      ID
                    </th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3">Designation</th>
                    <th
                      className="cursor-pointer px-4 py-3"
                      onClick={() => handleSort("salary")}
                    >
                      Salary
                    </th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {list.map((emp) => (
                    <tr key={emp._id} className="hover:bg-gray-50">
                      <td className="flex items-center gap-3 px-4 py-3">
                        <img
                          src={
                            emp.profileImage?.url ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              emp.fullName
                            )}&background=2563eb&color=fff`
                          }
                          alt={emp.fullName}
                          className="h-9 w-9 rounded-full object-cover"
                        />
                        <span className="font-medium text-gray-900">
                          {emp.fullName}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {emp.employeeId}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {emp.department}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {emp.designation}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        ₹{Number(emp.salary).toLocaleString("en-IN")}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        <div>{emp.email}</div>
                        <div className="text-xs text-gray-400">
                          {emp.mobileNumber}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <Link
                            to={`/employees/edit/${emp._id}`}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-primary-50 hover:text-primary-600"
                            title="Edit"
                          >
                            <HiOutlinePencil className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => setDeleteTarget(emp)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                            title="Delete"
                          >
                            <HiOutlineTrash className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-lg border border-gray-300 p-2 text-gray-600 transition hover:bg-gray-50 disabled:opacity-40"
            >
              <HiChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm text-gray-600">
              Page {page} of {pages}
            </span>
            <button
              disabled={currentPage === pages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-lg border border-gray-300 p-2 text-gray-600 transition hover:bg-gray-50 disabled:opacity-40"
            >
              <HiChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </main>

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Employee"
        message={`Are you sure you want to delete ${deleteTarget?.fullName}? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={actionLoading}
      />
    </div>
  );
};

export default EmployeeList;
