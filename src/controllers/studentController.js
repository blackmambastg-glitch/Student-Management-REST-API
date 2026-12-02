import pool from '../config/db.js';

function formatRow(row) {
  return {
    id: row.id,
    rollNumber: row.roll_number,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    course: row.course,
    semester: row.semester,
    gpa: Number(row.gpa),
    status: row.status,
    address: row.address,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getAllStudents(req, res, next) {
  try {
    const { search = '', course = '', status = '' } = req.query;
    const conditions = [];
    const params = [];

    if (search.trim()) {
      const like = `%${search.trim()}%`;
      conditions.push(
        '(full_name LIKE ? OR roll_number LIKE ? OR email LIKE ? OR phone LIKE ?)'
      );
      params.push(like, like, like, like);
    }

    if (course.trim() && course !== 'All') {
      conditions.push('course = ?');
      params.push(course.trim());
    }

    if (status.trim() && status !== 'All') {
      conditions.push('status = ?');
      params.push(status.trim());
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const [rows] = await pool.query(
      `SELECT * FROM students ${whereClause} ORDER BY id DESC`,
      params
    );

    res.json({
      success: true,
      count: rows.length,
      data: rows.map(formatRow),
    });
  } catch (err) {
    next(err);
  }
}

export async function getStudentById(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.json({ success: true, data: formatRow(rows[0]) });
  } catch (err) {
    next(err);
  }
}

export async function createStudent(req, res, next) {
  try {
    const s = req.validatedStudent;
    const [result] = await pool.query(
      `INSERT INTO students (roll_number, full_name, email, phone, course, semester, gpa, status, address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [s.rollNumber, s.fullName, s.email, s.phone, s.course, s.semester, s.gpa, s.status, s.address]
    );

    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [
      result.insertId,
    ]);

    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      data: formatRow(rows[0]),
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'A student with that roll number or email already exists.',
      });
    }
    next(err);
  }
}

export async function updateStudent(req, res, next) {
  try {
    const s = req.validatedStudent;
    const [result] = await pool.query(
      `UPDATE students
       SET roll_number = ?, full_name = ?, email = ?, phone = ?, course = ?, semester = ?, gpa = ?, status = ?, address = ?
       WHERE id = ?`,
      [
        s.rollNumber,
        s.fullName,
        s.email,
        s.phone,
        s.course,
        s.semester,
        s.gpa,
        s.status,
        s.address,
        req.params.id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [
      req.params.id,
    ]);

    res.json({
      success: true,
      message: 'Student updated successfully',
      data: formatRow(rows[0]),
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'Another student already uses that roll number or email.',
      });
    }
    next(err);
  }
}

export async function deleteStudent(req, res, next) {
  try {
    const [result] = await pool.query('DELETE FROM students WHERE id = ?', [
      req.params.id,
    ]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (err) {
    next(err);
  }
}
