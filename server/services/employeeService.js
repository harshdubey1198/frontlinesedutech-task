const Employee = require('../models/employee.schema');

module.exports = {
  createEmployee: async (data) => {
    const employee = new Employee(data);
    return await employee.save();
  },

  getEmployees: async (filters) => {
    const query = { deleted_at: null };

    if (filters.name) {
      query.name = { $regex: filters.name, $options: "i" }; 
    }
    if (filters.designation) {
      query.designation = { $regex: filters.designation, $options: "i" };
    }

    return await Employee.find(query);
  },


  getEmployeeById: async (id) => {
    return await Employee.findById(id);
  },

  updateEmployee: async (id, data) => {
    return await Employee.findByIdAndUpdate(id, data, { new: true });
  },

  // employeeService.js
  deleteEmployee: async (id) => {
    return await Employee.findByIdAndUpdate(
      id,
      { deleted_at: new Date() }, 
      { new: true }               
       );
  }

};
