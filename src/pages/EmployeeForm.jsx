import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addEmployee, getEmployeeById, updateEmployeeById } from "../apiServices/service";

function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    designation: "",
    monthlySalary: "",
    mobile: { countryCode: "+91", number: "" }
  });

  useEffect(() => {
    if (id) {
      getEmployeeById(id)
        .then((res) => {
          // Log the raw response
          console.log("API response:", res);

          // Check if data exists
          const emp = res || res?.data || {};
          setForm({
            name: emp.name || "",
            email: emp.email || "",
            designation: emp.designation || "",
            monthlySalary: emp.monthlySalary || "",
            mobile: {
              countryCode: emp.mobile?.countryCode || "+91",
              number: emp.mobile?.number || ""
            }
          });
        })
        .catch((err) => console.error("Error fetching employee:", err));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "countryCode" || name === "number") {
      setForm({ ...form, mobile: { ...form.mobile, [name]: value } });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await updateEmployeeById(id, form);
      } else {
        await addEmployee(form);
      }
      navigate("/");
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4">
        <h2 className="text-center mb-4">{id ? "Edit Employee" : "Add Employee"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter Name"
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter Email"
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Designation</label>
              <input
                type="text"
                name="designation"
                value={form.designation}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter Designation"
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Monthly Salary</label>
              <input
                type="number"
                name="monthlySalary"
                value={form.monthlySalary}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter Salary"
                required
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Country Code</label>
              <input
                type="text"
                name="countryCode"
                value={form.mobile.countryCode}
                onChange={handleChange}
                className="form-control"
                placeholder="+91"
                required
              />
            </div>
            <div className="col-md-9">
              <label className="form-label">Mobile Number</label>
              <input
                type="text"
                name="number"
                value={form.mobile.number}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter Mobile Number"
                required
              />
            </div>
          </div>
          <div className="text-center mt-4">
            <button type="submit" className="btn btn-primary px-5">
              {id ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;
