import { useEffect, useState } from "react";
import API from "../api";
import CreateModal from "../components/CreateModal";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, [search, department]);

  const fetchEmployees = async () => {
    try {
      const params = {};

      if (search) params.search = search;
      if (department) params.department = department;

      const res = await API.get("/employees", { params });
      setEmployees(res.data);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div>
      {/* HEADER */}
      <div className="header">
        <h2>Employee Management</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {/* SUB HEADER */}
      <div className="subheader">
        <h3>Employees</h3>

        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            <option value="HR">HR</option>
            <option value="IT">IT</option>
          </select>

          <button onClick={() => setShowModal(true)}>Create</button>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Gender</th>
              <th>Photo</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No Employees Found
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr key={emp._id}>
                  <td>{emp.fullName}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>{emp.gender}</td>
                  <td>
                    {emp.photo && (
                      <img
                        src={`http://localhost:5000/uploads/${emp.photo}`}
                        alt="employee"
                      />
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <CreateModal
          close={() => setShowModal(false)}
          refresh={fetchEmployees}
        />
      )}
    </div>
  );
}

export default Dashboard;
