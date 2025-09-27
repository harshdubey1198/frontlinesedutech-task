const Employee = require('../models/employee.schema');

module.exports = {
  createEmployee: async (data) => {
    const employee = new Employee(data);
    return await employee.save();
  },

  getEmployees: async (filters) => {
    return await Employee.find(filters);
  },

  getEmployeeById: async (id) => {
    return await Employee.findById(id);
  },

  updateEmployee: async (id, data) => {
    return await Employee.findByIdAndUpdate(id, data, { new: true });
  },

  deleteEmployee: async (id) => {
    return await Employee.findByIdAndDelete(id);
  }
};
