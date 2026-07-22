import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineArrowLeft } from "react-icons/hi";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import EmployeeForm from "../components/EmployeeForm";
import {
  fetchEmployeeById,
  updateEmployee,
  clearSelectedEmployee,
} from "../features/employees/employeeSlice";

const EditEmployee = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedEmployee, loading, actionLoading } = useSelector(
    (state) => state.employees
  );

  useEffect(() => {
    dispatch(fetchEmployeeById(id));
    return () => dispatch(clearSelectedEmployee());
  }, [dispatch, id]);

  const handleSubmit = async (formData) => {
    const result = await dispatch(updateEmployee({ id, formData }));
    if (updateEmployee.fulfilled.match(result)) {
      toast.success("Employee updated successfully");
      navigate("/employees");
    } else {
      toast.error(result.payload || "Failed to update employee");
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
            Edit Employee
          </h1>

          {loading || !selectedEmployee ? (
            <Spinner fullScreen={false} />
          ) : (
            <EmployeeForm
              initialData={selectedEmployee}
              onSubmit={handleSubmit}
              loading={actionLoading}
              submitLabel="Save Changes"
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default EditEmployee;
