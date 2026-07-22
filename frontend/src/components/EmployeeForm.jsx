import { useState, useEffect } from "react";
import { HiOutlineUpload } from "react-icons/hi";

const DEPARTMENT_OPTIONS = [
  "Engineering",
  "Human Resources",
  "Sales",
  "Marketing",
  "Finance",
  "Operations",
  "Customer Support",
  "Design",
];

const EmployeeForm = ({ initialData, onSubmit, loading, submitLabel }) => {
  const [formData, setFormData] = useState({
    employeeId: "",
    fullName: "",
    email: "",
    mobileNumber: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        employeeId: initialData.employeeId || "",
        fullName: initialData.fullName || "",
        email: initialData.email || "",
        mobileNumber: initialData.mobileNumber || "",
        department: initialData.department || "",
        designation: initialData.designation || "",
        salary: initialData.salary || "",
        joiningDate: initialData.joiningDate
          ? initialData.joiningDate.substring(0, 10)
          : "",
      });
      setPreviewUrl(initialData.profileImage?.url || "");
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.employeeId.trim()) errs.employeeId = "Employee ID is required";
    if (!formData.fullName.trim()) errs.fullName = "Full name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      errs.email = "Enter a valid email";
    if (!formData.mobileNumber.trim())
      errs.mobileNumber = "Mobile number is required";
    else if (!/^[0-9]{10}$/.test(formData.mobileNumber))
      errs.mobileNumber = "Enter a valid 10-digit mobile number";
    if (!formData.department) errs.department = "Department is required";
    if (!formData.designation.trim())
      errs.designation = "Designation is required";
    if (!formData.salary) errs.salary = "Salary is required";
    else if (Number(formData.salary) <= 0)
      errs.salary = "Salary must be greater than 0";
    if (!formData.joiningDate) errs.joiningDate = "Joining date is required";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (imageFile) data.append("profileImage", imageFile);

    onSubmit(data);
  };

  const inputClass = (field) =>
    `w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-primary-500 ${
      errors[field] ? "border-red-400" : "border-gray-300"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Profile image */}
      <div className="flex items-center gap-4">
        <img
          src={
            previewUrl ||
            `https://ui-avatars.com/api/?name=Employee&background=e5e7eb&color=6b7280`
          }
          alt="Preview"
          className="h-20 w-20 rounded-full border border-gray-200 object-cover"
        />
        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50">
          <HiOutlineUpload className="h-4 w-4" />
          Upload Photo
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Employee ID
          </label>
          <input
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            placeholder="EMP001"
            className={inputClass("employeeId")}
          />
          {errors.employeeId && (
            <p className="mt-1 text-xs text-red-500">{errors.employeeId}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Jane Doe"
            className={inputClass("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="jane@company.com"
            className={inputClass("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Mobile Number
          </label>
          <input
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleChange}
            placeholder="9876543210"
            className={inputClass("mobileNumber")}
          />
          {errors.mobileNumber && (
            <p className="mt-1 text-xs text-red-500">{errors.mobileNumber}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Department
          </label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={inputClass("department")}
          >
            <option value="">Select department</option>
            {DEPARTMENT_OPTIONS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && (
            <p className="mt-1 text-xs text-red-500">{errors.department}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Designation
          </label>
          <input
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            placeholder="Software Engineer"
            className={inputClass("designation")}
          />
          {errors.designation && (
            <p className="mt-1 text-xs text-red-500">{errors.designation}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Salary (₹)
          </label>
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="50000"
            className={inputClass("salary")}
          />
          {errors.salary && (
            <p className="mt-1 text-xs text-red-500">{errors.salary}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Joining Date
          </label>
          <input
            type="date"
            name="joiningDate"
            value={formData.joiningDate}
            onChange={handleChange}
            className={inputClass("joiningDate")}
          />
          {errors.joiningDate && (
            <p className="mt-1 text-xs text-red-500">{errors.joiningDate}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:opacity-60"
        >
          {loading ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
