const TaskRepo = require("../repositories/TaskRepository");

module.exports = {
  async getAll(req, res) {
    res.json(await TaskRepo.getAll());
  },

  async create(req, res) {
    const { title } = req.body;
    res.json(await TaskRepo.create(title));
  }
};
