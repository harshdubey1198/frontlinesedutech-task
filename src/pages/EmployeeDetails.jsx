import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getEmployeeById } from "../apiServices/service";

function EmployeeDetails() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    getEmployeeById(id).then((res) => setEmployee(res));
  }, [id]);

  if (!employee) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading...</p>
      </div>
    );
  }

  return (
    <div className="card shadow mx-auto" style={{ maxWidth: "600px" }}>
      <div className="card-body">
        <h2 className="h4 mb-3 text-primary">Employee Details</h2>
        <table className="table table-bordered mb-3">
          <tbody>
            <tr>
              <th style={{ width: "40%" }}>Name</th>
              <td>{employee.name || "N/A"}</td>
            </tr>
            <tr>
              <th>Email</th>
              <td>{employee.email || "N/A"}</td>
            </tr>
            <tr>
              <th>Designation</th>
              <td>{employee.designation || "N/A"}</td>
            </tr>
            <tr>
              <th>Salary</th>
              <td>₹{employee.monthlySalary != null ? employee.monthlySalary : "0"}</td>
            </tr>
            <tr>
              <th>Mobile</th>
              <td>{employee.mobile?.countryCode || ""} {employee.mobile?.number || ""}</td>
            </tr>
          </tbody>
        </table>

        <Link to="/" className="btn btn-primary w-100">
          Back to List
        </Link>
      </div>
    </div>
  );
}

export default EmployeeDetails;
