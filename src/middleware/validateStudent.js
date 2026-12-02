const VALID_STATUSES = ['Active', 'On Leave', 'Graduated'];

export function validateStudentPayload(req, res, next) {
  const {
    rollNumber,
    fullName,
    email,
    phone,
    course,
    semester = 1,
    gpa = 0,
    status = 'Active',
  } = req.body;

  const errors = [];

  if (!rollNumber || !/^[A-Za-z0-9-]{4,20}$/.test(String(rollNumber).trim())) {
    errors.push('rollNumber must be 4-20 alphanumeric characters or hyphens.');
  }
  if (!fullName || String(fullName).trim().length < 3) {
    errors.push('fullName must be at least 3 characters.');
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    errors.push('A valid email is required.');
  }
  if (!phone || !/^\d{10}$/.test(String(phone).trim())) {
    errors.push('phone must be a 10-digit number.');
  }
  if (!course || !String(course).trim()) {
    errors.push('course is required.');
  }

  const semNum = Number(semester);
  if (Number.isNaN(semNum) || semNum < 1 || semNum > 8) {
    errors.push('semester must be between 1 and 8.');
  }

  const gpaNum = Number(gpa);
  if (Number.isNaN(gpaNum) || gpaNum < 0 || gpaNum > 10) {
    errors.push('gpa must be between 0 and 10.');
  }

  if (!VALID_STATUSES.includes(status)) {
    errors.push(`status must be one of: ${VALID_STATUSES.join(', ')}.`);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }

  req.validatedStudent = {
    rollNumber: String(rollNumber).trim().toUpperCase(),
    fullName: String(fullName).trim(),
    email: String(email).trim().toLowerCase(),
    phone: String(phone).trim(),
    course: String(course).trim(),
    semester: semNum,
    gpa: Number(gpaNum.toFixed(2)),
    status,
    address: req.body.address ? String(req.body.address).trim() : '',
  };

  next();
}
