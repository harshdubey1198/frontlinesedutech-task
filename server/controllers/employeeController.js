const employeeService = require('../services/employeeService');

module.exports = {
  createEmployee: async (req, res) => {
    try {
      const employee = await employeeService.createEmployee(req.body);
      res.status(201).json(employee);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  getEmployees: async (req, res) => {
    try {
      const filters = req.query;
      const employees = await employeeService.getEmployees(filters);
      res.json(employees);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  getEmployeeById: async (req, res) => {
    try {
      const employee = await employeeService.getEmployeeById(req.params.id);
      if (!employee) return res.status(404).json({ error: 'Employee not found' });
      res.json(employee);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  updateEmployee: async (req, res) => {
    try {
      const employee = await employeeService.updateEmployee(req.params.id, req.body);
      res.json(employee);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  deleteEmployee: async (req, res) => {
    try {
      await employeeService.deleteEmployee(req.params.id);
      res.json({ message: 'Employee deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
