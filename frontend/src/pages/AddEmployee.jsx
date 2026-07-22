import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineArrowLeft } from "react-icons/hi";
import Navbar from "../components/Navbar";
import EmployeeForm from "../components/EmployeeForm";
import { createEmployee } from "../features/employees/employeeSlice";

const AddEmployee = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { actionLoading } = useSelector((state) => state.employees);

  const handleSubmit = async (formData) => {
    const result = await dispatch(createEmployee(formData));
    if (createEmployee.fulfilled.match(result)) {
      toast.success("Employee added successfully");
      navigate("/employees");
    } else {
      toast.error(result.payload || "Failed to add employee");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Link
          to="/employees"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700"
        >
          <HiOutlineArrowLeft className="h-4 w-4" />
          Back to employees
        </Link>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="mb-6 text-xl font-bold text-gray-900">
            Add New Employee
          </h1>
          <EmployeeForm
            onSubmit={handleSubmit}
            loading={actionLoading}
            submitLabel="Add Employee"
          />
        </div>
      </main>
    </div>
  );
};

export default AddEmployee;
