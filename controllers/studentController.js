// controllers/studentController.js
const db = require("../config/db");

// ─────────────────────────────────────────────────
//  GET /api/students
//  Retrieve ALL students (supports ?course= filter)
// ─────────────────────────────────────────────────
const getAllStudents = async (req, res) => {
  try {
    const { course, yearLevel, minAge, maxAge } = req.query;

    let sql    = "SELECT * FROM students WHERE 1=1";
    const params = [];

    if (course) {
      sql += " AND course LIKE ?";
      params.push(`%${course}%`);
    }
    if (yearLevel) {
      sql += " AND yearLevel = ?";
      params.push(Number(yearLevel));
    }
    if (minAge) {
      sql += " AND age >= ?";
      params.push(Number(minAge));
    }
    if (maxAge) {
      sql += " AND age <= ?";
      params.push(Number(maxAge));
    }

    sql += " ORDER BY id ASC";

    const [rows] = await db.query(sql, params);

    res.status(200).json({
      success: true,
      count:   rows.length,
      data:    rows,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─────────────────────────────────────────────────
//  GET /api/students/:id
//  Retrieve a SINGLE student by ID
// ─────────────────────────────────────────────────
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM students WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: `Student with id ${id} not found.` });
    }

    res.status(200).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─────────────────────────────────────────────────
//  POST /api/students
//  INSERT a new student
// ─────────────────────────────────────────────────
const createStudent = async (req, res) => {
  try {
    const { firstName, lastName, age, course, email, yearLevel, gpa } = req.body;

    // Basic validation
    if (!firstName || !lastName || !age || !course || !email) {
      return res.status(400).json({
        success: false,
        message: "Required fields: firstName, lastName, age, course, email",
      });
    }

    const [result] = await db.query(
      `INSERT INTO students (firstName, lastName, age, course, email, yearLevel, gpa)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [firstName, lastName, age, course, email, yearLevel || 1, gpa || null]
    );

    const [newStudent] = await db.query("SELECT * FROM students WHERE id = ?", [result.insertId]);

    res.status(201).json({
      success: true,
      message: "Student created successfully.",
      data:    newStudent[0],
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "Email already exists." });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─────────────────────────────────────────────────
//  PUT /api/students/:id
//  FULL UPDATE – replace all fields
// ─────────────────────────────────────────────────
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, age, course, email, yearLevel, gpa } = req.body;

    // Ensure student exists
    const [exists] = await db.query("SELECT id FROM students WHERE id = ?", [id]);
    if (exists.length === 0) {
      return res.status(404).json({ success: false, message: `Student with id ${id} not found.` });
    }

    if (!firstName || !lastName || !age || !course || !email) {
      return res.status(400).json({
        success: false,
        message: "PUT requires all fields: firstName, lastName, age, course, email",
      });
    }

    await db.query(
      `UPDATE students
       SET firstName=?, lastName=?, age=?, course=?, email=?, yearLevel=?, gpa=?
       WHERE id=?`,
      [firstName, lastName, age, course, email, yearLevel || 1, gpa || null, id]
    );

    const [updated] = await db.query("SELECT * FROM students WHERE id = ?", [id]);

    res.status(200).json({
      success: true,
      message: "Student updated successfully.",
      data:    updated[0],
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "Email already exists." });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─────────────────────────────────────────────────
//  PATCH /api/students/:id
//  PARTIAL UPDATE – update only provided fields
// ─────────────────────────────────────────────────
const patchStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const fields = req.body;

    const [exists] = await db.query("SELECT id FROM students WHERE id = ?", [id]);
    if (exists.length === 0) {
      return res.status(404).json({ success: false, message: `Student with id ${id} not found.` });
    }

    const allowedFields = ["firstName", "lastName", "age", "course", "email", "yearLevel", "gpa"];
    const setClauses = [];
    const values     = [];

    for (const key of allowedFields) {
      if (fields[key] !== undefined) {
        setClauses.push(`${key} = ?`);
        values.push(fields[key]);
      }
    }

    if (setClauses.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update.",
      });
    }

    values.push(id);
    await db.query(`UPDATE students SET ${setClauses.join(", ")} WHERE id = ?`, values);

    const [updated] = await db.query("SELECT * FROM students WHERE id = ?", [id]);

    res.status(200).json({
      success: true,
      message: "Student partially updated.",
      data:    updated[0],
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "Email already exists." });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─────────────────────────────────────────────────
//  DELETE /api/students/:id
//  REMOVE a student record
// ─────────────────────────────────────────────────
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const [exists] = await db.query("SELECT * FROM students WHERE id = ?", [id]);
    if (exists.length === 0) {
      return res.status(404).json({ success: false, message: `Student with id ${id} not found.` });
    }

    await db.query("DELETE FROM students WHERE id = ?", [id]);

    res.status(200).json({
      success: true,
      message: `Student with id ${id} deleted successfully.`,
      data:    exists[0],
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent,
};
