const Employee = require("../models/Employee");

exports.createEmployee = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const employeeData = req.body;

    if (req.file) {
      employeeData.photo = req.file.filename;
    }

    const newEmployee = new Employee(employeeData);
    await newEmployee.save();

    res.status(201).json({ message: "Employee Created" });
  } catch (error) {
    console.log("FULL ERROR:", error); // 👈 IMPORTANT
    res.status(500).json({ message: error.message });
  }
};

exports.getEmployees = async (req, res) => {
  try {
    const { search, department, designation, gender } = req.query;

    let query = {};

    // 🔎 Search Logic
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { department: { $regex: search, $options: "i" } },
      ];
    }

    // 🎯 Filter Logic
    if (department) {
      query.department = department;
    }

    if (designation) {
      query.designation = designation;
    }

    if (gender) {
      query.gender = gender;
    }

    const employees = await Employee.find(query);

    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: "Error fetching employees" });
  }
};
