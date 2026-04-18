// routes/studentRoutes.js
const express = require("express");
const router  = express.Router();

const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent,
} = require("../controllers/studentController");

// GET    /api/students          → get all (supports query filters)
// POST   /api/students          → create new student
router.route("/")
  .get(getAllStudents)
  .post(createStudent);

// GET    /api/students/:id      → get one by ID
// PUT    /api/students/:id      → full update
// PATCH  /api/students/:id      → partial update
// DELETE /api/students/:id      → delete
router.route("/:id")
  .get(getStudentById)
  .put(updateStudent)
  .patch(patchStudent)
  .delete(deleteStudent);

module.exports = router;
