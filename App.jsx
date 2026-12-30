import { useState, useEffect } from "react";
import axios from "axios";
import Login from "./components/Login";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  Search,
  Bell,
  Plus,
  X,
  Pencil,
  Trash2,
  LogOut,
} from "lucide-react";
import "./App.css";

const STUDENT_API = "http://localhost:5000/api/students";
const TEACHER_API = "http://localhost:5000/api/teachers";
const COURSE_API = "http://localhost:5000/api/courses";
const ATTENDANCE_API = "http://localhost:5000/api/attendance";
const RESULT_API = "http://localhost:5000/api/results";

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  // ADMIN LOGIN STATES
  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("admin") || "null");
    } catch {
      return null;
    }
  });

  function handleLogin(adminData) {
    const token = localStorage.getItem("adminToken");

    if (token) {
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    }

    setAdmin(adminData);
  }

  function handleLogout() {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");

    delete axios.defaults.headers.common.Authorization;

    setAdmin(null);
  }

  // STUDENT STATES
  const [students, setStudents] = useState([]);
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [editStudentId, setEditStudentId] = useState(null);
  const [studentLoading, setStudentLoading] = useState(true);

  const emptyStudent = {
    name: "",
    email: "",
    phone: "",
    course: "",
    year: "1st Year",
  };

  const [newStudent, setNewStudent] = useState(emptyStudent);

  // TEACHER STATES
  const [teachers, setTeachers] = useState([]);
  const [showTeacherForm, setShowTeacherForm] = useState(false);
  const [editTeacherId, setEditTeacherId] = useState(null);
  const [teacherLoading, setTeacherLoading] = useState(true);

  const emptyTeacher = {
    name: "",
    email: "",
    phone: "",
    department: "",
    subject: "",
  };

  const [newTeacher, setNewTeacher] = useState(emptyTeacher);

  // COURSE STATES
  const [courses, setCourses] = useState([]);
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editCourseId, setEditCourseId] = useState(null);
  const [courseLoading, setCourseLoading] = useState(true);

  const emptyCourse = {
    courseName: "",
    department: "",
    duration: "",
    teacher: "",
  };

  const [newCourse, setNewCourse] = useState(emptyCourse);

  // ATTENDANCE STATES
  const [attendance, setAttendance] = useState([]);
  const [showAttendanceForm, setShowAttendanceForm] = useState(false);
  const [editAttendanceId, setEditAttendanceId] = useState(null);
  const [attendanceLoading, setAttendanceLoading] = useState(true);

  const emptyAttendance = {
    student: "",
    course: "",
    date: getToday(),
    status: "Present",
  };

  const [newAttendance, setNewAttendance] = useState(emptyAttendance);

  // RESULTS STATES
  const [results, setResults] = useState([]);
  const [showResultForm, setShowResultForm] = useState(false);
  const [editResultId, setEditResultId] = useState(null);
  const [resultLoading, setResultLoading] = useState(true);

  const emptyResult = {
    student: "",
    course: "",
    examType: "Internal",
    totalMarks: "",
    obtainedMarks: "",
  };

  const [newResult, setNewResult] = useState(emptyResult);

  // LOAD ALL DATA
  useEffect(() => {
    fetchStudents();
    fetchTeachers();
    fetchCourses();
    fetchAttendance();
    fetchResults();
  }, []);
  // LOAD ALL DATA
  useEffect(() => {
    if (!admin) return;

    const token = localStorage.getItem("adminToken");

    if (token) {
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    }

    fetchStudents();
    fetchTeachers();
    fetchCourses();
    fetchAttendance();
    fetchResults();
  }, [admin]);

  async function fetchStudents() {
    try {
      const response = await axios.get(STUDENT_API);
      setStudents(response.data);
    } catch (error) {
      setError("Unable to load students.");
    } finally {
      setStudentLoading(false);
    }
  }

  async function fetchTeachers() {
    try {
      const response = await axios.get(TEACHER_API);
      setTeachers(response.data);
    } catch (error) {
      setError("Unable to load teachers.");
    } finally {
      setTeacherLoading(false);
    }
  }

  async function fetchCourses() {
    try {
      const response = await axios.get(COURSE_API);
      setCourses(response.data);
    } catch (error) {
      setError("Unable to load courses.");
    } finally {
      setCourseLoading(false);
    }
  }

  async function fetchAttendance() {
    try {
      const response = await axios.get(ATTENDANCE_API);
      setAttendance(response.data);
    } catch (error) {
      setError("Unable to load attendance records.");
    } finally {
      setAttendanceLoading(false);
    }
  }

  async function fetchResults() {
    try {
      const response = await axios.get(RESULT_API);
      setResults(response.data);
    } catch (error) {
      setError("Unable to load results.");
    } finally {
      setResultLoading(false);
    }
  }

  // STUDENT FUNCTIONS
  function handleStudentChange(e) {
    setNewStudent({
      ...newStudent,
      [e.target.name]: e.target.value,
    });
  }

  async function handleStudentSubmit(e) {
    e.preventDefault();

    try {
      const studentData = {
        studentId: editStudentId
          ? students.find((s) => s._id === editStudentId).studentId
          : "STU" + Date.now().toString().slice(-8),
        name: newStudent.name,
        email: newStudent.email,
        phone: newStudent.phone,
        department: newStudent.course,
        year: newStudent.year,
      };

      if (editStudentId) {
        await axios.put(`${STUDENT_API}/${editStudentId}`, studentData);
      } else {
        await axios.post(STUDENT_API, studentData);
      }

      await fetchStudents();
      closeStudentForm();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to save student.");
    }
  }

  function openStudentAddForm() {
    setEditStudentId(null);
    setNewStudent(emptyStudent);
    setShowStudentForm(true);
  }

  function openStudentEditForm(student) {
    setEditStudentId(student._id);
    setNewStudent({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.department,
      year: student.year,
    });
    setShowStudentForm(true);
  }

  function closeStudentForm() {
    setShowStudentForm(false);
    setEditStudentId(null);
    setNewStudent(emptyStudent);
  }

  async function deleteStudent(id) {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await axios.delete(`${STUDENT_API}/${id}`);
        await fetchStudents();
      } catch (error) {
        alert("Unable to delete student.");
      }
    }
  }

  // TEACHER FUNCTIONS
  function handleTeacherChange(e) {
    setNewTeacher({
      ...newTeacher,
      [e.target.name]: e.target.value,
    });
  }

  async function handleTeacherSubmit(e) {
    e.preventDefault();

    try {
      const teacherData = {
        teacherId: editTeacherId
          ? teachers.find((t) => t._id === editTeacherId).teacherId
          : "TCH" + Date.now().toString().slice(-8),
        name: newTeacher.name,
        email: newTeacher.email,
        phone: newTeacher.phone,
        department: newTeacher.department,
        subject: newTeacher.subject,
      };

      if (editTeacherId) {
        await axios.put(`${TEACHER_API}/${editTeacherId}`, teacherData);
      } else {
        await axios.post(TEACHER_API, teacherData);
      }

      await fetchTeachers();
      closeTeacherForm();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to save teacher.");
    }
  }

  function openTeacherAddForm() {
    setEditTeacherId(null);
    setNewTeacher(emptyTeacher);
    setShowTeacherForm(true);
  }

  function openTeacherEditForm(teacher) {
    setEditTeacherId(teacher._id);
    setNewTeacher({
      name: teacher.name,
      email: teacher.email,
      phone: teacher.phone,
      department: teacher.department,
      subject: teacher.subject,
    });
    setShowTeacherForm(true);
  }

  function closeTeacherForm() {
    setShowTeacherForm(false);
    setEditTeacherId(null);
    setNewTeacher(emptyTeacher);
  }

  async function deleteTeacher(id) {
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      try {
        await axios.delete(`${TEACHER_API}/${id}`);
        await fetchTeachers();
      } catch (error) {
        alert("Unable to delete teacher.");
      }
    }
  }

  // COURSE FUNCTIONS
  function handleCourseChange(e) {
    setNewCourse({
      ...newCourse,
      [e.target.name]: e.target.value,
    });
  }

  async function handleCourseSubmit(e) {
    e.preventDefault();

    try {
      const courseData = {
        courseId: editCourseId
          ? courses.find((c) => c._id === editCourseId).courseId
          : "CRS" + Date.now().toString().slice(-8),
        courseName: newCourse.courseName,
        department: newCourse.department,
        duration: newCourse.duration,
        teacher: newCourse.teacher,
      };

      if (editCourseId) {
        await axios.put(`${COURSE_API}/${editCourseId}`, courseData);
      } else {
        await axios.post(COURSE_API, courseData);
      }

      await fetchCourses();
      closeCourseForm();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to save course.");
    }
  }

  function openCourseAddForm() {
    setEditCourseId(null);
    setNewCourse(emptyCourse);
    setShowCourseForm(true);
  }

  function openCourseEditForm(course) {
    setEditCourseId(course._id);
    setNewCourse({
      courseName: course.courseName,
      department: course.department,
      duration: course.duration,
      teacher: course.teacher,
    });
    setShowCourseForm(true);
  }

  function closeCourseForm() {
    setShowCourseForm(false);
    setEditCourseId(null);
    setNewCourse(emptyCourse);
  }

  async function deleteCourse(id) {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await axios.delete(`${COURSE_API}/${id}`);
        await fetchCourses();
      } catch (error) {
        alert("Unable to delete course.");
      }
    }
  }

  // ATTENDANCE FUNCTIONS
  function handleAttendanceChange(e) {
    setNewAttendance({
      ...newAttendance,
      [e.target.name]: e.target.value,
    });
  }

  async function handleAttendanceSubmit(e) {
    e.preventDefault();

    const selectedStudent = students.find(
      (student) => student._id === newAttendance.student,
    );

    if (!selectedStudent) {
      alert("Please select a student.");
      return;
    }

    if (!courses.some((course) => course.courseName === newAttendance.course)) {
      alert("Please select a course.");
      return;
    }

    const duplicate = attendance.some(
      (record) =>
        record.studentId === selectedStudent.studentId &&
        record.course === newAttendance.course &&
        record.date === newAttendance.date &&
        record._id !== editAttendanceId,
    );

    if (duplicate) {
      alert(
        "Attendance has already been recorded for this student, course and date.",
      );
      return;
    }

    const attendanceData = {
      studentId: selectedStudent.studentId,
      studentName: selectedStudent.name,
      course: newAttendance.course,
      date: newAttendance.date,
      status: newAttendance.status,
    };

    try {
      if (editAttendanceId) {
        await axios.put(
          `${ATTENDANCE_API}/${editAttendanceId}`,
          attendanceData,
        );
      } else {
        await axios.post(ATTENDANCE_API, attendanceData);
      }

      await fetchAttendance();
      closeAttendanceForm();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to save attendance.");
    }
  }

  function openAttendanceAddForm() {
    setEditAttendanceId(null);
    setNewAttendance(emptyAttendance);
    setShowAttendanceForm(true);
  }

  function openAttendanceEditForm(record) {
    const student = students.find(
      (item) => item.studentId === record.studentId,
    );

    setEditAttendanceId(record._id);
    setNewAttendance({
      student: student?._id || "",
      course: record.course,
      date: record.date,
      status: record.status,
    });
    setShowAttendanceForm(true);
  }

  function closeAttendanceForm() {
    setShowAttendanceForm(false);
    setEditAttendanceId(null);
    setNewAttendance(emptyAttendance);
  }

  async function deleteAttendance(id) {
    if (
      window.confirm("Are you sure you want to delete this attendance record?")
    ) {
      try {
        await axios.delete(`${ATTENDANCE_API}/${id}`);
        await fetchAttendance();
      } catch (error) {
        alert("Unable to delete attendance.");
      }
    }
  }

  // RESULTS FUNCTIONS
  function handleResultChange(e) {
    setNewResult({
      ...newResult,
      [e.target.name]: e.target.value,
    });
  }

  function calculateGrade(percentage) {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B";
    if (percentage >= 60) return "C";
    if (percentage >= 50) return "D";
    return "F";
  }

  async function handleResultSubmit(e) {
    e.preventDefault();

    const selectedStudent = students.find(
      (student) => student._id === newResult.student,
    );

    if (!selectedStudent) {
      alert("Please select a student.");
      return;
    }

    if (!courses.some((course) => course.courseName === newResult.course)) {
      alert("Please select a course.");
      return;
    }

    const total = Number(newResult.totalMarks);
    const obtained = Number(newResult.obtainedMarks);

    if (
      !Number.isFinite(total) ||
      !Number.isFinite(obtained) ||
      total <= 0 ||
      obtained < 0 ||
      obtained > total
    ) {
      alert(
        "Please enter valid marks. Obtained marks cannot exceed total marks.",
      );
      return;
    }

    const percentage = (obtained / total) * 100;

    const resultData = {
      resultId: editResultId
        ? results.find((r) => r._id === editResultId).resultId
        : "RES" + Date.now().toString().slice(-8),
      studentId: selectedStudent.studentId,
      studentName: selectedStudent.name,
      course: newResult.course,
      examType: newResult.examType,
      totalMarks: total,
      obtainedMarks: obtained,
      grade: calculateGrade(percentage),
    };

    try {
      if (editResultId) {
        await axios.put(`${RESULT_API}/${editResultId}`, resultData);
      } else {
        await axios.post(RESULT_API, resultData);
      }

      await fetchResults();
      closeResultForm();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to save result.");
    }
  }

  function openResultAddForm() {
    setEditResultId(null);
    setNewResult(emptyResult);
    setShowResultForm(true);
  }

  function openResultEditForm(result) {
    const student = students.find(
      (item) => item.studentId === result.studentId,
    );

    setEditResultId(result._id);
    setNewResult({
      student: student?._id || "",
      course: result.course,
      examType: result.examType,
      totalMarks: String(result.totalMarks),
      obtainedMarks: String(result.obtainedMarks),
    });

    setShowResultForm(true);
  }

  function closeResultForm() {
    setShowResultForm(false);
    setEditResultId(null);
    setNewResult(emptyResult);
  }

  async function deleteResult(id) {
    if (window.confirm("Are you sure you want to delete this result?")) {
      try {
        await axios.delete(`${RESULT_API}/${id}`);
        await fetchResults();
      } catch (error) {
        alert("Unable to delete result.");
      }
    }
  }

  // SEARCH FILTERS
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.studentId.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredTeachers = teachers.filter(
    (teacher) =>
      teacher.name.toLowerCase().includes(search.toLowerCase()) ||
      teacher.teacherId.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredCourses = courses.filter(
    (course) =>
      course.courseName.toLowerCase().includes(search.toLowerCase()) ||
      course.courseId.toLowerCase().includes(search.toLowerCase()) ||
      course.department.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredAttendance = attendance.filter(
    (record) =>
      record.studentName.toLowerCase().includes(search.toLowerCase()) ||
      record.studentId.toLowerCase().includes(search.toLowerCase()) ||
      record.course.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredResults = results.filter(
    (result) =>
      result.studentName.toLowerCase().includes(search.toLowerCase()) ||
      result.studentId.toLowerCase().includes(search.toLowerCase()) ||
      result.course.toLowerCase().includes(search.toLowerCase()),
  );

  const attendancePercentage = attendance.length
    ? Math.round(
        (attendance.filter((record) => record.status === "Present").length /
          attendance.length) *
          100,
      )
    : 0;

  // MAIN UI

  if (!admin) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        /* Logo and sidebar menu */
        <div className="logo">
          <GraduationCap size={38} />
          <div>
            <h2>EduManage</h2>
            <p>Student Management System</p>
          </div>
        </div>
        <p className="menu-heading">MAIN MENU</p>
        <nav className="sidebar-nav">
          {[
            { name: "Dashboard", icon: <LayoutDashboard /> },
            { name: "Students", icon: <Users /> },
            { name: "Teachers", icon: <GraduationCap /> },
            { name: "Courses", icon: <BookOpen /> },
            { name: "Attendance", icon: <CalendarCheck /> },
            { name: "Results", icon: <ClipboardList /> },
          ].map((item) => (
            <a
              key={item.name}
              href="#"
              className={activePage === item.name ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                setActivePage(item.name);
                setSearch("");
              }}
            >
              {item.icon}
              <span>{item.name}</span>
            </a>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Welcome back, {admin.name}!</p>
          </div>

          <div className="admin-area">
            <Bell />
            <div className="avatar">{admin.name.charAt(0).toUpperCase()}</div>
            <span>{admin.name}</span>

            <button onClick={handleLogout} title="Logout">
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </header>

        {/* DASHBOARD CARDS */}
        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon blue">
              <Users />
            </div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
            <small>Registered students</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <GraduationCap />
            </div>
            <p>Total Teachers</p>
            <h2>{teachers.length}</h2>
            <small>Teaching staff</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <BookOpen />
            </div>
            <p>Total Courses</p>
            <h2>{courses.length}</h2>
            <small>Available courses</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <CalendarCheck />
            </div>
            <p>Attendance</p>
            <h2>{attendancePercentage}%</h2>
            <small>Recorded attendance</small>
          </div>
        </section>

        {/* STUDENTS PAGE */}
        {activePage === "Students" && (
          <section className="students-section">
            <div className="section-heading">
              <div>
                <h2>Student Management</h2>
                <p>View and manage student records</p>
              </div>
              <button className="add-button" onClick={openStudentAddForm}>
                <Plus size={18} /> Add Student
              </button>
            </div>

            <div className="search-box">
              <Search size={19} />
              <input
                placeholder="Search by student name or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Course</th>
                    <th>Year</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {studentLoading ? (
                    <tr>
                      <td colSpan="6">Loading students...</td>
                    </tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan="6">No students found.</td>
                    </tr>
                  ) : (
                    filteredStudents.map((student) => (
                      <tr key={student._id}>
                        <td>{student.studentId}</td>
                        <td>{student.name}</td>
                        <td>{student.department}</td>
                        <td>{student.year}</td>
                        <td>
                          <span className="status active-status">Active</span>
                        </td>
                        <td>
                          <button
                            className="action-button edit-button"
                            onClick={() => openStudentEditForm(student)}
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="action-button delete-button"
                            onClick={() => deleteStudent(student._id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TEACHERS PAGE */}
        {activePage === "Teachers" && (
          <section className="students-section">
            <div className="section-heading">
              <div>
                <h2>Teacher Management</h2>
                <p>View and manage teacher records</p>
              </div>
              <button className="add-button" onClick={openTeacherAddForm}>
                <Plus size={18} /> Add Teacher
              </button>
            </div>

            <div className="search-box">
              <Search size={19} />
              <input
                placeholder="Search by teacher name or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Teacher ID</th>
                    <th>Teacher Name</th>
                    <th>Department</th>
                    <th>Subject</th>
                    <th>Email</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {teacherLoading ? (
                    <tr>
                      <td colSpan="6">Loading teachers...</td>
                    </tr>
                  ) : filteredTeachers.length === 0 ? (
                    <tr>
                      <td colSpan="6">No teachers found.</td>
                    </tr>
                  ) : (
                    filteredTeachers.map((teacher) => (
                      <tr key={teacher._id}>
                        <td>{teacher.teacherId}</td>
                        <td>{teacher.name}</td>
                        <td>{teacher.department}</td>
                        <td>{teacher.subject}</td>
                        <td>{teacher.email}</td>
                        <td>
                          <button
                            className="action-button edit-button"
                            onClick={() => openTeacherEditForm(teacher)}
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="action-button delete-button"
                            onClick={() => deleteTeacher(teacher._id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* COURSES PAGE */}
        {activePage === "Courses" && (
          <section className="students-section">
            <div className="section-heading">
              <div>
                <h2>Course Management</h2>
                <p>View and manage course records</p>
              </div>
              <button className="add-button" onClick={openCourseAddForm}>
                <Plus size={18} /> Add Course
              </button>
            </div>

            <div className="search-box">
              <Search size={19} />
              <input
                placeholder="Search by course name, ID or department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Course ID</th>
                    <th>Course Name</th>
                    <th>Department</th>
                    <th>Duration</th>
                    <th>Teacher</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courseLoading ? (
                    <tr>
                      <td colSpan="6">Loading courses...</td>
                    </tr>
                  ) : filteredCourses.length === 0 ? (
                    <tr>
                      <td colSpan="6">No courses found.</td>
                    </tr>
                  ) : (
                    filteredCourses.map((course) => (
                      <tr key={course._id}>
                        <td>{course.courseId}</td>
                        <td>{course.courseName}</td>
                        <td>{course.department}</td>
                        <td>{course.duration}</td>
                        <td>{course.teacher}</td>
                        <td>
                          <button
                            className="action-button edit-button"
                            onClick={() => openCourseEditForm(course)}
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="action-button delete-button"
                            onClick={() => deleteCourse(course._id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ATTENDANCE PAGE */}
        {activePage === "Attendance" && (
          <section className="students-section">
            <div className="section-heading">
              <div>
                <h2>Attendance Management</h2>
                <p>Record and manage student attendance by course and date</p>
              </div>
              <button
                className="add-button"
                onClick={openAttendanceAddForm}
                disabled={students.length === 0 || courses.length === 0}
              >
                <Plus size={18} /> Mark Attendance
              </button>
            </div>

            <div className="search-box">
              <Search size={19} />
              <input
                placeholder="Search by student, ID or course..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {error && <p>{error}</p>}

            {(students.length === 0 || courses.length === 0) && (
              <p>
                Please add at least one student and one course before marking
                attendance.
              </p>
            )}

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Course</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceLoading ? (
                    <tr>
                      <td colSpan="6">Loading attendance...</td>
                    </tr>
                  ) : filteredAttendance.length === 0 ? (
                    <tr>
                      <td colSpan="6">No attendance records found.</td>
                    </tr>
                  ) : (
                    filteredAttendance.map((record) => (
                      <tr key={record._id}>
                        <td>{record.studentId}</td>
                        <td>{record.studentName}</td>
                        <td>{record.course}</td>
                        <td>{record.date}</td>
                        <td>
                          <span
                            className={`status ${
                              record.status === "Present"
                                ? "active-status"
                                : "absent-status"
                            }`}
                          >
                            {record.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="action-button edit-button"
                            onClick={() => openAttendanceEditForm(record)}
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="action-button delete-button"
                            onClick={() => deleteAttendance(record._id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* RESULTS PAGE */}
        {activePage === "Results" && (
          <section className="students-section">
            <div className="section-heading">
              <div>
                <h2>Results Management</h2>
                <p>View and manage student examination results</p>
              </div>
              <button
                className="add-button"
                onClick={openResultAddForm}
                disabled={students.length === 0 || courses.length === 0}
              >
                <Plus size={18} /> Add Result
              </button>
            </div>

            <div className="search-box">
              <Search size={19} />
              <input
                placeholder="Search by student, ID or course..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {error && <p>{error}</p>}

            {(students.length === 0 || courses.length === 0) && (
              <p>Please add at least one student and one course first.</p>
            )}

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Result ID</th>
                    <th>Student Name</th>
                    <th>Student ID</th>
                    <th>Course</th>
                    <th>Exam</th>
                    <th>Marks</th>
                    <th>Grade</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {resultLoading ? (
                    <tr>
                      <td colSpan="8">Loading results...</td>
                    </tr>
                  ) : filteredResults.length === 0 ? (
                    <tr>
                      <td colSpan="8">No results found.</td>
                    </tr>
                  ) : (
                    filteredResults.map((result) => (
                      <tr key={result._id}>
                        <td>{result.resultId}</td>
                        <td>{result.studentName}</td>
                        <td>{result.studentId}</td>
                        <td>{result.course}</td>
                        <td>{result.examType}</td>
                        <td>
                          {result.obtainedMarks} / {result.totalMarks}
                        </td>
                        <td>
                          <span className="status active-status">
                            {result.grade}
                          </span>
                        </td>
                        <td>
                          <button
                            className="action-button edit-button"
                            onClick={() => openResultEditForm(result)}
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="action-button delete-button"
                            onClick={() => deleteResult(result._id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* DASHBOARD PAGE */}
        {activePage === "Dashboard" && (
          <section className="students-section">
            <div className="section-heading">
              <div>
                <h2>Welcome to EduManage</h2>
                <p>
                  Select Students, Teachers, Courses, Attendance or Results from
                  the sidebar to manage records.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* STUDENT FORM */}
        {showStudentForm && (
          <div className="modal-overlay">
            <div className="student-modal">
              <div className="modal-heading">
                <h2>
                  {editStudentId ? "Edit Student" : "Register New Student"}
                </h2>
                <button className="close-button" onClick={closeStudentForm}>
                  <X />
                </button>
              </div>

              <form onSubmit={handleStudentSubmit}>
                <label>Student Name</label>
                <input
                  name="name"
                  value={newStudent.name}
                  onChange={handleStudentChange}
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={newStudent.email}
                  onChange={handleStudentChange}
                  required
                />

                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={newStudent.phone}
                  onChange={handleStudentChange}
                  required
                />

                <label>Course / Department</label>
                <input
                  name="course"
                  value={newStudent.course}
                  onChange={handleStudentChange}
                  required
                />

                <label>Academic Year</label>
                <select
                  name="year"
                  value={newStudent.year}
                  onChange={handleStudentChange}
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                </select>

                <button className="submit-button" type="submit">
                  {editStudentId ? "Update Student" : "Register Student"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TEACHER FORM */}
        {showTeacherForm && (
          <div className="modal-overlay">
            <div className="student-modal">
              <div className="modal-heading">
                <h2>
                  {editTeacherId ? "Edit Teacher" : "Register New Teacher"}
                </h2>
                <button className="close-button" onClick={closeTeacherForm}>
                  <X />
                </button>
              </div>

              <form onSubmit={handleTeacherSubmit}>
                <label>Teacher Name</label>
                <input
                  name="name"
                  value={newTeacher.name}
                  onChange={handleTeacherChange}
                  placeholder="Enter teacher name"
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={newTeacher.email}
                  onChange={handleTeacherChange}
                  placeholder="Enter email address"
                  required
                />

                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={newTeacher.phone}
                  onChange={handleTeacherChange}
                  placeholder="Enter phone number"
                  required
                />

                <label>Department</label>
                <input
                  name="department"
                  value={newTeacher.department}
                  onChange={handleTeacherChange}
                  placeholder="Enter department"
                  required
                />

                <label>Subject</label>
                <input
                  name="subject"
                  value={newTeacher.subject}
                  onChange={handleTeacherChange}
                  placeholder="Enter subject"
                  required
                />

                <button className="submit-button" type="submit">
                  {editTeacherId ? "Update Teacher" : "Register Teacher"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* COURSE FORM */}
        {showCourseForm && (
          <div className="modal-overlay">
            <div className="student-modal">
              <div className="modal-heading">
                <h2>{editCourseId ? "Edit Course" : "Add New Course"}</h2>
                <button className="close-button" onClick={closeCourseForm}>
                  <X />
                </button>
              </div>

              <form onSubmit={handleCourseSubmit}>
                <label>Course Name</label>
                <input
                  name="courseName"
                  value={newCourse.courseName}
                  onChange={handleCourseChange}
                  placeholder="Example: Computer Science"
                  required
                />

                <label>Department</label>
                <input
                  name="department"
                  value={newCourse.department}
                  onChange={handleCourseChange}
                  placeholder="Example: CSE"
                  required
                />

                <label>Duration</label>
                <input
                  name="duration"
                  value={newCourse.duration}
                  onChange={handleCourseChange}
                  placeholder="Example: 4 Years"
                  required
                />

                <label>Teacher Name</label>
                <input
                  name="teacher"
                  value={newCourse.teacher}
                  onChange={handleCourseChange}
                  placeholder="Enter teacher name"
                  required
                />

                <button className="submit-button" type="submit">
                  {editCourseId ? "Update Course" : "Save Course"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ATTENDANCE FORM */}
        {showAttendanceForm && (
          <div className="modal-overlay">
            <div className="student-modal">
              <div className="modal-heading">
                <h2>
                  {editAttendanceId ? "Edit Attendance" : "Mark Attendance"}
                </h2>
                <button className="close-button" onClick={closeAttendanceForm}>
                  <X />
                </button>
              </div>

              <form onSubmit={handleAttendanceSubmit}>
                <label>Select Student</label>
                <select
                  name="student"
                  value={newAttendance.student}
                  onChange={handleAttendanceChange}
                  required
                >
                  <option value="">Choose a student</option>
                  {students.map((student) => (
                    <option key={student._id} value={student._id}>
                      {student.name} ({student.studentId})
                    </option>
                  ))}
                </select>

                <label>Select Course</label>
                <select
                  name="course"
                  value={newAttendance.course}
                  onChange={handleAttendanceChange}
                  required
                >
                  <option value="">Choose a course</option>
                  {courses.map((course) => (
                    <option key={course._id} value={course.courseName}>
                      {course.courseName}
                    </option>
                  ))}
                </select>

                <label>Attendance Date</label>
                <input
                  type="date"
                  name="date"
                  value={newAttendance.date}
                  onChange={handleAttendanceChange}
                  required
                />

                <label>Attendance Status</label>
                <select
                  name="status"
                  value={newAttendance.status}
                  onChange={handleAttendanceChange}
                  required
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                </select>

                <button className="submit-button" type="submit">
                  {editAttendanceId ? "Update Attendance" : "Save Attendance"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* RESULTS FORM */}
        {showResultForm && (
          <div className="modal-overlay">
            <div className="student-modal">
              <div className="modal-heading">
                <h2>{editResultId ? "Edit Result" : "Add Student Result"}</h2>
                <button className="close-button" onClick={closeResultForm}>
                  <X />
                </button>
              </div>

              <form onSubmit={handleResultSubmit}>
                <label>Select Student</label>
                <select
                  name="student"
                  value={newResult.student}
                  onChange={handleResultChange}
                  required
                >
                  <option value="">Choose a student</option>
                  {students.map((student) => (
                    <option key={student._id} value={student._id}>
                      {student.name} ({student.studentId})
                    </option>
                  ))}
                </select>

                <label>Select Course</label>
                <select
                  name="course"
                  value={newResult.course}
                  onChange={handleResultChange}
                  required
                >
                  <option value="">Choose a course</option>
                  {courses.map((course) => (
                    <option key={course._id} value={course.courseName}>
                      {course.courseName}
                    </option>
                  ))}
                </select>

                <label>Exam Type</label>
                <select
                  name="examType"
                  value={newResult.examType}
                  onChange={handleResultChange}
                  required
                >
                  <option value="Internal">Internal</option>
                  <option value="Mid Exam">Mid Exam</option>
                  <option value="Final Exam">Final Exam</option>
                </select>

                <label>Total Marks</label>
                <input
                  type="number"
                  name="totalMarks"
                  min="1"
                  value={newResult.totalMarks}
                  onChange={handleResultChange}
                  required
                />

                <label>Obtained Marks</label>
                <input
                  type="number"
                  name="obtainedMarks"
                  min="0"
                  value={newResult.obtainedMarks}
                  onChange={handleResultChange}
                  required
                />

                <button className="submit-button" type="submit">
                  {editResultId ? "Update Result" : "Save Result"}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
