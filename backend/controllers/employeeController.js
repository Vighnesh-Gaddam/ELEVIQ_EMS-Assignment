import asyncHandler from "express-async-handler";
import Employee from "../models/Employee.js";
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinaryUpload.js";

// @desc    Get all employees (with search, filter, sort, pagination)
// @route   GET /api/employees
// @access  Private
const getEmployees = asyncHandler(async (req, res) => {
  const { search, department, sortBy, sortOrder, page = 1, limit = 10 } = req.query;

  const query = {};

  if (search) {
    query.$or = [
      { fullName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { employeeId: { $regex: search, $options: "i" } },
    ];
  }

  if (department && department !== "All") {
    query.department = department;
  }

  const sort = {};
  if (sortBy) {
    sort[sortBy] = sortOrder === "desc" ? -1 : 1;
  } else {
    sort.createdAt = -1;
  }

  const pageNum = Math.max(parseInt(page), 1);
  const limitNum = Math.max(parseInt(limit), 1);
  const skip = (pageNum - 1) * limitNum;

  const [employees, total, departments] = await Promise.all([
    Employee.find(query).sort(sort).skip(skip).limit(limitNum),
    Employee.countDocuments(query),
    Employee.distinct("department"),
  ]);

  res.json({
    success: true,
    count: employees.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    departments,
    data: employees,
  });
});

// @desc    Get single employee
// @route   GET /api/employees/:id
// @access  Private
const getEmployeeById = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    res.status(404);
    throw new Error("Employee not found");
  }

  res.json({ success: true, data: employee });
});

// @desc    Create new employee
// @route   POST /api/employees
// @access  Private
const createEmployee = asyncHandler(async (req, res) => {
  const {
    employeeId,
    fullName,
    email,
    mobileNumber,
    department,
    designation,
    salary,
    joiningDate,
  } = req.body;

  const employeeData = {
    employeeId,
    fullName,
    email,
    mobileNumber,
    department,
    designation,
    salary,
    joiningDate,
    createdBy: req.user._id,
  };

  if (req.file) {
    const { url, public_id } = await uploadBufferToCloudinary(req.file.buffer);
    employeeData.profileImage = { url, public_id };
  }

  const employee = await Employee.create(employeeData);

  res.status(201).json({ success: true, data: employee });
});

// @desc    Update employee
// @route   PUT /api/employees/:id
// @access  Private
const updateEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    res.status(404);
    throw new Error("Employee not found");
  }

  const fields = [
    "employeeId",
    "fullName",
    "email",
    "mobileNumber",
    "department",
    "designation",
    "salary",
    "joiningDate",
  ];

  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      employee[field] = req.body[field];
    }
  });

  if (req.file) {
    // Delete old image from cloudinary if it exists
    if (employee.profileImage && employee.profileImage.public_id) {
      await deleteFromCloudinary(employee.profileImage.public_id);
    }
    const { url, public_id } = await uploadBufferToCloudinary(req.file.buffer);
    employee.profileImage = { url, public_id };
  }

  const updatedEmployee = await employee.save();

  res.json({ success: true, data: updatedEmployee });
});

// @desc    Delete employee
// @route   DELETE /api/employees/:id
// @access  Private
const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    res.status(404);
    throw new Error("Employee not found");
  }

  if (employee.profileImage && employee.profileImage.public_id) {
    await deleteFromCloudinary(employee.profileImage.public_id);
  }

  await employee.deleteOne();

  res.json({ success: true, message: "Employee deleted successfully" });
});

export {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
