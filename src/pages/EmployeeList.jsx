import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllEmployees, deleteEmployeeById } from "../apiServices/service";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [filters, setFilters] = useState({ name: "", designation: "" });

  useEffect(() => {
    fetchEmployees();
  }, [filters]);

  const fetchEmployees = async () => {
    const activeFilters = {};
    if (filters.name.trim() !== "") activeFilters.name = filters.name.trim();
    if (filters.designation.trim() !== "") activeFilters.designation = filters.designation.trim();

    const data = await getAllEmployees(activeFilters);
    setEmployees(data || []);
  };


  const handleDelete = async (id) => {
    await deleteEmployeeById(id);
    fetchEmployees();
  };

  return (
    <div className="card shadow p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4">Employees</h2>
        <div>
          <button 
            className="btn btn-secondary me-2"
            onClick={fetchEmployees}
          >
            Refresh
          </button>
          <Link to="/employees/new" className="btn btn-primary">
            + Add Employee
          </Link>
        </div>
      </div>


      <div className="row mb-3">
        <div className="col-md-4">
          <input
            type="text"
            placeholder="Search by name"
            className="form-control"
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <input
            type="text"
            placeholder="Search by designation"
            className="form-control"
            value={filters.designation}
            onChange={(e) =>
              setFilters({ ...filters, designation: e.target.value })
            }
          />
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Designation</th>
              <th>Salary</th>
              <th style={{ width: "180px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
                <tr key={emp._id}>
                <td>{emp.name || "N/A"}</td>
                <td>{emp.email || "N/A"}</td>
                <td>{emp.designation || "N/A"}</td>
                <td>₹{emp.monthlySalary != null ? emp.monthlySalary : "0"}</td>
                <td>
                    <div className="btn-group">
                    <Link
                        to={`/employees/${emp._id}`}
                        className="btn btn-sm btn-outline-primary"
                    >
                        View
                    </Link>
                    <Link
                        to={`/employees/edit/${emp._id}`}
                        className="btn btn-sm btn-outline-success"
                    >
                        Edit
                    </Link>
                    <button
                        onClick={() => handleDelete(emp._id)}
                        className="btn btn-sm btn-outline-danger"
                    >
                        Delete
                    </button>
                    </div>
                </td>
                </tr>
            ))}
            {employees.length === 0 && (
                <tr>
                <td colSpan="5" className="text-center text-muted py-4">
                    No employees found.
                </td>
                </tr>
            )}
            </tbody>

        </table>
        
      </div>
    </div>
  );
}

export default EmployeeList;
