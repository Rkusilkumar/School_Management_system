import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = 8080;
const JWT_SECRET = 'sms-secret-key-change-in-production';
const JWT_EXPIRES = '7d';

app.use(cors());
app.use(express.json());

// ============== SEED DATA ==============
const hashPassword = (pw) => bcrypt.hashSync(pw, 10);

const users = [
  { id: '1', firstName: 'Admin', lastName: 'User', name: 'Admin User', email: 'admin@school.com', password: hashPassword('admin123'), role: 'admin', phone: '9876543210', avatar: null, createdAt: '2025-01-01' },
  { id: '2', firstName: 'Rajesh', lastName: 'Kumar', name: 'Rajesh Kumar', email: 'teacher@school.com', password: hashPassword('teacher123'), role: 'teacher', phone: '9876543211', avatar: null, subject: 'Mathematics', createdAt: '2025-01-01' },
  { id: '3', firstName: 'Priya', lastName: 'Sharma', name: 'Priya Sharma', email: 'student@school.com', password: hashPassword('student123'), role: 'student', phone: '9876543212', avatar: null, rollNumber: 'STU001', classId: '1', createdAt: '2025-01-01' },
];

const classes = [
  { id: '1', name: 'Class 10-A', section: 'A', grade: '10', teacherId: '2', teacherName: 'Rajesh Kumar', studentCount: 35, room: 'Room 101', status: 'active', createdAt: '2025-01-01' },
  { id: '2', name: 'Class 10-B', section: 'B', grade: '10', teacherId: '8', teacherName: 'Anita Desai', studentCount: 32, room: 'Room 102', status: 'active', createdAt: '2025-01-01' },
  { id: '3', name: 'Class 9-A', section: 'A', grade: '9', teacherId: '9', teacherName: 'Suresh Menon', studentCount: 30, room: 'Room 201', status: 'active', createdAt: '2025-01-01' },
  { id: '4', name: 'Class 9-B', section: 'B', grade: '9', teacherId: '10', teacherName: 'Meera Iyer', studentCount: 28, room: 'Room 202', status: 'active', createdAt: '2025-01-01' },
  { id: '5', name: 'Class 8-A', section: 'A', grade: '8', teacherId: '2', teacherName: 'Rajesh Kumar', studentCount: 33, room: 'Room 301', status: 'active', createdAt: '2025-01-01' },
];

const students = [
  { id: '3', firstName: 'Priya', lastName: 'Sharma', name: 'Priya Sharma', email: 'priya@school.com', phone: '9876543212', rollNumber: 'STU001', classId: '1', className: 'Class 10-A', gender: 'female', dateOfBirth: '2008-05-15', address: '12 Anna Nagar, Chennai', parentName: 'Ramesh Sharma', parentPhone: '9876543220', status: 'active', admissionDate: '2024-06-01', createdAt: '2025-01-01' },
  { id: '4', firstName: 'Amit', lastName: 'Patel', name: 'Amit Patel', email: 'amit@school.com', phone: '9876543213', rollNumber: 'STU002', classId: '1', className: 'Class 10-A', gender: 'male', dateOfBirth: '2008-08-20', address: '45 T Nagar, Chennai', parentName: 'Suresh Patel', parentPhone: '9876543221', status: 'active', admissionDate: '2024-06-01', createdAt: '2025-01-01' },
  { id: '5', firstName: 'Sneha', lastName: 'Reddy', name: 'Sneha Reddy', email: 'sneha@school.com', phone: '9876543214', rollNumber: 'STU003', classId: '2', className: 'Class 10-B', gender: 'female', dateOfBirth: '2008-03-10', address: '78 Adyar, Chennai', parentName: 'Venkat Reddy', parentPhone: '9876543222', status: 'active', admissionDate: '2024-06-01', createdAt: '2025-01-01' },
  { id: '6', firstName: 'Rahul', lastName: 'Singh', name: 'Rahul Singh', email: 'rahul@school.com', phone: '9876543215', rollNumber: 'STU004', classId: '2', className: 'Class 10-B', gender: 'male', dateOfBirth: '2009-01-25', address: '23 Velachery, Chennai', parentName: 'Vikram Singh', parentPhone: '9876543223', status: 'active', admissionDate: '2024-06-01', createdAt: '2025-01-01' },
  { id: '7', firstName: 'Divya', lastName: 'Nair', name: 'Divya Nair', email: 'divya@school.com', phone: '9876543216', rollNumber: 'STU005', classId: '3', className: 'Class 9-A', gender: 'female', dateOfBirth: '2009-07-12', address: '56 Mylapore, Chennai', parentName: 'Sunil Nair', parentPhone: '9876543224', status: 'active', admissionDate: '2024-06-01', createdAt: '2025-01-01' },
  { id: '11', firstName: 'Karthik', lastName: 'Rajan', name: 'Karthik Rajan', email: 'karthik@school.com', phone: '9876543230', rollNumber: 'STU006', classId: '1', className: 'Class 10-A', gender: 'male', dateOfBirth: '2008-11-05', address: '89 Guindy, Chennai', parentName: 'Rajan K', parentPhone: '9876543231', status: 'active', admissionDate: '2024-06-01', createdAt: '2025-01-01' },
  { id: '12', firstName: 'Lakshmi', lastName: 'Devi', name: 'Lakshmi Devi', email: 'lakshmi@school.com', phone: '9876543232', rollNumber: 'STU007', classId: '3', className: 'Class 9-A', gender: 'female', dateOfBirth: '2009-04-18', address: '34 Porur, Chennai', parentName: 'Devi M', parentPhone: '9876543233', status: 'active', admissionDate: '2024-06-01', createdAt: '2025-01-01' },
  { id: '13', firstName: 'Arjun', lastName: 'Menon', name: 'Arjun Menon', email: 'arjun@school.com', phone: '9876543234', rollNumber: 'STU008', classId: '4', className: 'Class 9-B', gender: 'male', dateOfBirth: '2009-09-22', address: '67 Tambaram, Chennai', parentName: 'Menon V', parentPhone: '9876543235', status: 'active', admissionDate: '2024-06-01', createdAt: '2025-01-01' },
];

const teachers = [
  { id: '2', firstName: 'Rajesh', lastName: 'Kumar', name: 'Rajesh Kumar', email: 'teacher@school.com', phone: '9876543211', subject: 'Mathematics', qualification: 'M.Sc Mathematics', experience: '10 years', gender: 'male', address: 'Chennai, Tamil Nadu', status: 'active', joinDate: '2020-06-01', createdAt: '2025-01-01' },
  { id: '8', firstName: 'Anita', lastName: 'Desai', name: 'Anita Desai', email: 'anita@school.com', phone: '9876543217', subject: 'English', qualification: 'M.A English', experience: '8 years', gender: 'female', address: 'Chennai, Tamil Nadu', status: 'active', joinDate: '2021-06-01', createdAt: '2025-01-01' },
  { id: '9', firstName: 'Suresh', lastName: 'Menon', name: 'Suresh Menon', email: 'suresh@school.com', phone: '9876543218', subject: 'Science', qualification: 'M.Sc Physics', experience: '12 years', gender: 'male', address: 'Chennai, Tamil Nadu', status: 'active', joinDate: '2019-06-01', createdAt: '2025-01-01' },
  { id: '10', firstName: 'Meera', lastName: 'Iyer', name: 'Meera Iyer', email: 'meera@school.com', phone: '9876543219', subject: 'Social Science', qualification: 'M.A History', experience: '6 years', gender: 'female', address: 'Chennai, Tamil Nadu', status: 'active', joinDate: '2022-06-01', createdAt: '2025-01-01' },
  { id: '14', firstName: 'Ganesh', lastName: 'Pillai', name: 'Ganesh Pillai', email: 'ganesh@school.com', phone: '9876543240', subject: 'Tamil', qualification: 'M.A Tamil', experience: '15 years', gender: 'male', address: 'Chennai, Tamil Nadu', status: 'active', joinDate: '2018-06-01', createdAt: '2025-01-01' },
  { id: '15', firstName: 'Deepa', lastName: 'Krishnan', name: 'Deepa Krishnan', email: 'deepa@school.com', phone: '9876543241', subject: 'Computer Science', qualification: 'M.Tech CS', experience: '5 years', gender: 'female', address: 'Chennai, Tamil Nadu', status: 'active', joinDate: '2023-06-01', createdAt: '2025-01-01' },
];

const subjects = ['Mathematics', 'English', 'Science', 'Social Science', 'Tamil', 'Computer Science', 'Physical Education', 'Art'];

const attendance = [
  { id: '1', studentId: '3', studentName: 'Priya Sharma', rollNumber: 'STU001', classId: '1', className: 'Class 10-A', date: '2025-02-05', status: 'present' },
  { id: '2', studentId: '4', studentName: 'Amit Patel', rollNumber: 'STU002', classId: '1', className: 'Class 10-A', date: '2025-02-05', status: 'present' },
  { id: '3', studentId: '5', studentName: 'Sneha Reddy', rollNumber: 'STU003', classId: '2', className: 'Class 10-B', date: '2025-02-05', status: 'absent' },
  { id: '4', studentId: '6', studentName: 'Rahul Singh', rollNumber: 'STU004', classId: '2', className: 'Class 10-B', date: '2025-02-05', status: 'present' },
  { id: '5', studentId: '7', studentName: 'Divya Nair', rollNumber: 'STU005', classId: '3', className: 'Class 9-A', date: '2025-02-05', status: 'late' },
  { id: '6', studentId: '11', studentName: 'Karthik Rajan', rollNumber: 'STU006', classId: '1', className: 'Class 10-A', date: '2025-02-05', status: 'present' },
  { id: '7', studentId: '3', studentName: 'Priya Sharma', rollNumber: 'STU001', classId: '1', className: 'Class 10-A', date: '2025-02-04', status: 'present' },
  { id: '8', studentId: '4', studentName: 'Amit Patel', rollNumber: 'STU002', classId: '1', className: 'Class 10-A', date: '2025-02-04', status: 'absent' },
  { id: '9', studentId: '5', studentName: 'Sneha Reddy', rollNumber: 'STU003', classId: '2', className: 'Class 10-B', date: '2025-02-04', status: 'present' },
  { id: '10', studentId: '6', studentName: 'Rahul Singh', rollNumber: 'STU004', classId: '2', className: 'Class 10-B', date: '2025-02-04', status: 'present' },
];

const exams = [
  { id: '1', name: 'Mid-Term Examination', type: 'midterm', startDate: '2025-03-01', endDate: '2025-03-10', status: 'upcoming', totalMarks: 100, passingMarks: 35, createdAt: '2025-01-15' },
  { id: '2', name: 'Unit Test 1', type: 'unit', startDate: '2025-01-15', endDate: '2025-01-16', status: 'completed', totalMarks: 50, passingMarks: 18, createdAt: '2025-01-10' },
  { id: '3', name: 'Quarterly Exam', type: 'quarterly', startDate: '2024-09-15', endDate: '2024-09-25', status: 'completed', totalMarks: 100, passingMarks: 35, createdAt: '2024-09-01' },
  { id: '4', name: 'Unit Test 2', type: 'unit', startDate: '2025-04-10', endDate: '2025-04-11', status: 'upcoming', totalMarks: 50, passingMarks: 18, createdAt: '2025-02-01' },
];

const examResults = [
  { id: '1', examId: '2', examName: 'Unit Test 1', studentId: '3', studentName: 'Priya Sharma', classId: '1', className: 'Class 10-A', subject: 'Mathematics', marksObtained: 45, totalMarks: 50, grade: 'A+', status: 'pass' },
  { id: '2', examId: '2', examName: 'Unit Test 1', studentId: '3', studentName: 'Priya Sharma', classId: '1', className: 'Class 10-A', subject: 'English', marksObtained: 42, totalMarks: 50, grade: 'A+', status: 'pass' },
  { id: '3', examId: '2', examName: 'Unit Test 1', studentId: '3', studentName: 'Priya Sharma', classId: '1', className: 'Class 10-A', subject: 'Science', marksObtained: 38, totalMarks: 50, grade: 'A', status: 'pass' },
  { id: '4', examId: '2', examName: 'Unit Test 1', studentId: '4', studentName: 'Amit Patel', classId: '1', className: 'Class 10-A', subject: 'Mathematics', marksObtained: 35, totalMarks: 50, grade: 'B+', status: 'pass' },
  { id: '5', examId: '2', examName: 'Unit Test 1', studentId: '4', studentName: 'Amit Patel', classId: '1', className: 'Class 10-A', subject: 'English', marksObtained: 30, totalMarks: 50, grade: 'B', status: 'pass' },
  { id: '6', examId: '2', examName: 'Unit Test 1', studentId: '4', studentName: 'Amit Patel', classId: '1', className: 'Class 10-A', subject: 'Science', marksObtained: 28, totalMarks: 50, grade: 'B', status: 'pass' },
  { id: '7', examId: '2', examName: 'Unit Test 1', studentId: '5', studentName: 'Sneha Reddy', classId: '2', className: 'Class 10-B', subject: 'Mathematics', marksObtained: 40, totalMarks: 50, grade: 'A', status: 'pass' },
  { id: '8', examId: '2', examName: 'Unit Test 1', studentId: '5', studentName: 'Sneha Reddy', classId: '2', className: 'Class 10-B', subject: 'English', marksObtained: 48, totalMarks: 50, grade: 'A+', status: 'pass' },
  { id: '9', examId: '3', examName: 'Quarterly Exam', studentId: '3', studentName: 'Priya Sharma', classId: '1', className: 'Class 10-A', subject: 'Mathematics', marksObtained: 88, totalMarks: 100, grade: 'A+', status: 'pass' },
  { id: '10', examId: '3', examName: 'Quarterly Exam', studentId: '3', studentName: 'Priya Sharma', classId: '1', className: 'Class 10-A', subject: 'English', marksObtained: 82, totalMarks: 100, grade: 'A', status: 'pass' },
  { id: '11', examId: '3', examName: 'Quarterly Exam', studentId: '3', studentName: 'Priya Sharma', classId: '1', className: 'Class 10-A', subject: 'Science', marksObtained: 75, totalMarks: 100, grade: 'B+', status: 'pass' },
  { id: '12', examId: '3', examName: 'Quarterly Exam', studentId: '7', studentName: 'Divya Nair', classId: '3', className: 'Class 9-A', subject: 'Mathematics', marksObtained: 70, totalMarks: 100, grade: 'B+', status: 'pass' },
  { id: '13', examId: '3', examName: 'Quarterly Exam', studentId: '7', studentName: 'Divya Nair', classId: '3', className: 'Class 9-A', subject: 'English', marksObtained: 65, totalMarks: 100, grade: 'B', status: 'pass' },
];

const fees = [
  { id: '1', studentId: '3', studentName: 'Priya Sharma', rollNumber: 'STU001', className: 'Class 10-A', type: 'Tuition Fee', amount: 25000, paid: 25000, balance: 0, status: 'paid', dueDate: '2025-01-15', paidDate: '2025-01-10', term: 'Term 1' },
  { id: '2', studentId: '4', studentName: 'Amit Patel', rollNumber: 'STU002', className: 'Class 10-A', type: 'Tuition Fee', amount: 25000, paid: 15000, balance: 10000, status: 'partial', dueDate: '2025-01-15', paidDate: '2025-01-12', term: 'Term 1' },
  { id: '3', studentId: '5', studentName: 'Sneha Reddy', rollNumber: 'STU003', className: 'Class 10-B', type: 'Tuition Fee', amount: 25000, paid: 0, balance: 25000, status: 'pending', dueDate: '2025-01-15', paidDate: null, term: 'Term 1' },
  { id: '4', studentId: '6', studentName: 'Rahul Singh', rollNumber: 'STU004', className: 'Class 10-B', type: 'Tuition Fee', amount: 25000, paid: 25000, balance: 0, status: 'paid', dueDate: '2025-01-15', paidDate: '2025-01-08', term: 'Term 1' },
  { id: '5', studentId: '7', studentName: 'Divya Nair', rollNumber: 'STU005', className: 'Class 9-A', type: 'Tuition Fee', amount: 22000, paid: 22000, balance: 0, status: 'paid', dueDate: '2025-01-15', paidDate: '2025-01-14', term: 'Term 1' },
  { id: '6', studentId: '3', studentName: 'Priya Sharma', rollNumber: 'STU001', className: 'Class 10-A', type: 'Lab Fee', amount: 5000, paid: 5000, balance: 0, status: 'paid', dueDate: '2025-01-20', paidDate: '2025-01-10', term: 'Term 1' },
  { id: '7', studentId: '11', studentName: 'Karthik Rajan', rollNumber: 'STU006', className: 'Class 10-A', type: 'Tuition Fee', amount: 25000, paid: 0, balance: 25000, status: 'pending', dueDate: '2025-02-15', paidDate: null, term: 'Term 2' },
  { id: '8', studentId: '12', studentName: 'Lakshmi Devi', rollNumber: 'STU007', className: 'Class 9-A', type: 'Tuition Fee', amount: 22000, paid: 11000, balance: 11000, status: 'partial', dueDate: '2025-02-15', paidDate: '2025-02-01', term: 'Term 2' },
];

const notices = [
  { id: '1', title: 'School Reopening Notice', content: 'Dear Parents and Students,\n\nSchool will reopen on February 10, 2025 after the winter break. Please ensure all students arrive by 8:30 AM.\n\nRegards,\nSchool Administration', category: 'general', priority: 'high', targetRoles: ['admin', 'teacher', 'student'], author: 'Admin User', createdAt: '2025-02-01', isActive: true },
  { id: '2', title: 'Parent-Teacher Meeting', content: 'PTM is scheduled for February 15, 2025 at 10:00 AM in the school auditorium. All parents are requested to attend.\n\nAgenda:\n- Academic progress discussion\n- Term 2 planning\n- Co-curricular activities', category: 'event', priority: 'high', targetRoles: ['teacher', 'student'], author: 'Admin User', createdAt: '2025-02-03', isActive: true },
  { id: '3', title: 'Sports Day Announcement', content: 'Annual Sports Day will be held on March 5, 2025. Students interested in participating should register with their class teacher by February 20.', category: 'event', priority: 'medium', targetRoles: ['admin', 'teacher', 'student'], author: 'Admin User', createdAt: '2025-02-04', isActive: true },
  { id: '4', title: 'Library Book Return Reminder', content: 'All students are reminded to return overdue library books by February 10, 2025. Fines will apply for late returns.', category: 'academic', priority: 'low', targetRoles: ['student'], author: 'Anita Desai', createdAt: '2025-02-02', isActive: true },
  { id: '5', title: 'Holiday - Republic Day', content: 'School will remain closed on January 26, 2025 on account of Republic Day.', category: 'holiday', priority: 'medium', targetRoles: ['admin', 'teacher', 'student'], author: 'Admin User', createdAt: '2025-01-20', isActive: false },
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const timetable = [
  { id: '1', classId: '1', className: 'Class 10-A', day: 'Monday', periods: [
    { period: 1, subject: 'Mathematics', teacherId: '2', teacher: 'Rajesh Kumar', time: '9:00 - 9:45' },
    { period: 2, subject: 'English', teacherId: '8', teacher: 'Anita Desai', time: '9:45 - 10:30' },
    { period: 3, subject: 'Science', teacherId: '9', teacher: 'Suresh Menon', time: '10:45 - 11:30' },
    { period: 4, subject: 'Social Science', teacherId: '10', teacher: 'Meera Iyer', time: '11:30 - 12:15' },
    { period: 5, subject: 'Tamil', teacherId: '14', teacher: 'Ganesh Pillai', time: '1:00 - 1:45' },
    { period: 6, subject: 'Computer Science', teacherId: '15', teacher: 'Deepa Krishnan', time: '1:45 - 2:30' },
  ]},
  { id: '2', classId: '1', className: 'Class 10-A', day: 'Tuesday', periods: [
    { period: 1, subject: 'Science', teacherId: '9', teacher: 'Suresh Menon', time: '9:00 - 9:45' },
    { period: 2, subject: 'Mathematics', teacherId: '2', teacher: 'Rajesh Kumar', time: '9:45 - 10:30' },
    { period: 3, subject: 'English', teacherId: '8', teacher: 'Anita Desai', time: '10:45 - 11:30' },
    { period: 4, subject: 'Computer Science', teacherId: '15', teacher: 'Deepa Krishnan', time: '11:30 - 12:15' },
    { period: 5, subject: 'Social Science', teacherId: '10', teacher: 'Meera Iyer', time: '1:00 - 1:45' },
    { period: 6, subject: 'Physical Education', teacherId: null, teacher: 'Sports Dept', time: '1:45 - 2:30' },
  ]},
  { id: '3', classId: '1', className: 'Class 10-A', day: 'Wednesday', periods: [
    { period: 1, subject: 'English', teacherId: '8', teacher: 'Anita Desai', time: '9:00 - 9:45' },
    { period: 2, subject: 'Tamil', teacherId: '14', teacher: 'Ganesh Pillai', time: '9:45 - 10:30' },
    { period: 3, subject: 'Mathematics', teacherId: '2', teacher: 'Rajesh Kumar', time: '10:45 - 11:30' },
    { period: 4, subject: 'Science', teacherId: '9', teacher: 'Suresh Menon', time: '11:30 - 12:15' },
    { period: 5, subject: 'Art', teacherId: null, teacher: 'Art Dept', time: '1:00 - 1:45' },
    { period: 6, subject: 'Computer Science', teacherId: '15', teacher: 'Deepa Krishnan', time: '1:45 - 2:30' },
  ]},
  { id: '4', classId: '1', className: 'Class 10-A', day: 'Thursday', periods: [
    { period: 1, subject: 'Social Science', teacherId: '10', teacher: 'Meera Iyer', time: '9:00 - 9:45' },
    { period: 2, subject: 'Science', teacherId: '9', teacher: 'Suresh Menon', time: '9:45 - 10:30' },
    { period: 3, subject: 'Tamil', teacherId: '14', teacher: 'Ganesh Pillai', time: '10:45 - 11:30' },
    { period: 4, subject: 'Mathematics', teacherId: '2', teacher: 'Rajesh Kumar', time: '11:30 - 12:15' },
    { period: 5, subject: 'English', teacherId: '8', teacher: 'Anita Desai', time: '1:00 - 1:45' },
    { period: 6, subject: 'Physical Education', teacherId: null, teacher: 'Sports Dept', time: '1:45 - 2:30' },
  ]},
  { id: '5', classId: '1', className: 'Class 10-A', day: 'Friday', periods: [
    { period: 1, subject: 'Mathematics', teacherId: '2', teacher: 'Rajesh Kumar', time: '9:00 - 9:45' },
    { period: 2, subject: 'Computer Science', teacherId: '15', teacher: 'Deepa Krishnan', time: '9:45 - 10:30' },
    { period: 3, subject: 'English', teacherId: '8', teacher: 'Anita Desai', time: '10:45 - 11:30' },
    { period: 4, subject: 'Tamil', teacherId: '14', teacher: 'Ganesh Pillai', time: '11:30 - 12:15' },
    { period: 5, subject: 'Science', teacherId: '9', teacher: 'Suresh Menon', time: '1:00 - 1:45' },
    { period: 6, subject: 'Social Science', teacherId: '10', teacher: 'Meera Iyer', time: '1:45 - 2:30' },
  ]},
  { id: '6', classId: '2', className: 'Class 10-B', day: 'Monday', periods: [
    { period: 1, subject: 'English', teacherId: '8', teacher: 'Anita Desai', time: '9:00 - 9:45' },
    { period: 2, subject: 'Mathematics', teacherId: '2', teacher: 'Rajesh Kumar', time: '9:45 - 10:30' },
    { period: 3, subject: 'Tamil', teacherId: '14', teacher: 'Ganesh Pillai', time: '10:45 - 11:30' },
    { period: 4, subject: 'Science', teacherId: '9', teacher: 'Suresh Menon', time: '11:30 - 12:15' },
    { period: 5, subject: 'Computer Science', teacherId: '15', teacher: 'Deepa Krishnan', time: '1:00 - 1:45' },
    { period: 6, subject: 'Social Science', teacherId: '10', teacher: 'Meera Iyer', time: '1:45 - 2:30' },
  ]},
  { id: '7', classId: '3', className: 'Class 9-A', day: 'Monday', periods: [
    { period: 1, subject: 'Science', teacherId: '9', teacher: 'Suresh Menon', time: '9:00 - 9:45' },
    { period: 2, subject: 'English', teacherId: '8', teacher: 'Anita Desai', time: '9:45 - 10:30' },
    { period: 3, subject: 'Mathematics', teacherId: '2', teacher: 'Rajesh Kumar', time: '10:45 - 11:30' },
    { period: 4, subject: 'Tamil', teacherId: '14', teacher: 'Ganesh Pillai', time: '11:30 - 12:15' },
    { period: 5, subject: 'Social Science', teacherId: '10', teacher: 'Meera Iyer', time: '1:00 - 1:45' },
    { period: 6, subject: 'Computer Science', teacherId: '15', teacher: 'Deepa Krishnan', time: '1:45 - 2:30' },
  ]},
];

const schoolSettings = {
  schoolName: 'ABC International School',
  address: '123 Education Street, Anna Nagar, Chennai - 600040',
  phone: '044-12345678',
  email: 'info@abcschool.com',
  website: 'www.abcschool.com',
  principal: 'Dr. Kavitha Ramanathan',
  academicYear: '2024-2025',
  foundedYear: '1995',
  board: 'CBSE',
  motto: 'Knowledge is Power',
};

// ============== AUTH MIDDLEWARE ==============
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ success: false, message: 'Unauthorized' });
  try {
    const decoded = jwt.verify(authHeader.split(' ')[1], JWT_SECRET);
    req.user = users.find(u => u.id === decoded.id);
    if (!req.user) return res.status(401).json({ success: false, message: 'User not found' });
    next();
  } catch { return res.status(401).json({ success: false, message: 'Invalid token' }); }
};

const sanitizeUser = (user) => { const { password, ...rest } = user; return rest; };

// ============== ROUTES ==============
const router = express.Router();

// --- AUTH ---
router.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.password)) return res.status(401).json({ success: false, message: 'Invalid email or password' });
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
  res.json({ success: true, data: { token, user: sanitizeUser(user) } });
});

router.post('/auth/logout', authenticate, (_, res) => res.json({ success: true, data: { message: 'Logged out' } }));
router.get('/auth/me', authenticate, (req, res) => res.json({ success: true, data: sanitizeUser(req.user) }));
router.post('/auth/refresh', authenticate, (req, res) => {
  const token = jwt.sign({ id: req.user.id, role: req.user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
  res.json({ success: true, data: { token } });
});
router.post('/auth/forgot-password', (_, res) => res.json({ success: true, data: { message: 'Password reset link sent' } }));
router.post('/auth/reset-password', (_, res) => res.json({ success: true, data: { message: 'Password reset successfully' } }));

// --- DASHBOARD ---
router.get('/dashboard/admin', authenticate, (_, res) => {
  const totalFees = fees.reduce((s, f) => s + f.amount, 0);
  const collectedFees = fees.reduce((s, f) => s + f.paid, 0);
  res.json({ success: true, data: { totalStudents: students.length, totalTeachers: teachers.length, activeClasses: classes.filter(c => c.status === 'active').length, feeCollected: `₹${collectedFees.toLocaleString('en-IN')}`, totalRevenue: totalFees, pendingFees: totalFees - collectedFees, attendanceRate: '92%', recentActivities: [
    { id: 1, text: 'New student Karthik Rajan enrolled in Class 10-A', time: '2 hours ago' },
    { id: 2, text: 'Attendance marked for Class 10-A', time: '3 hours ago' },
    { id: 3, text: 'Fee payment received from Rahul Singh', time: '5 hours ago' },
    { id: 4, text: 'Notice posted: Sports Day Announcement', time: '1 day ago' },
  ], upcomingEvents: [
    { id: 1, title: 'Parent-Teacher Meeting', date: '2025-02-15' },
    { id: 2, title: 'Mid-Term Examination', date: '2025-03-01' },
    { id: 3, title: 'Sports Day', date: '2025-03-05' },
  ]}});
});

router.get('/dashboard/teacher', authenticate, (req, res) => {
  const teacherClasses = classes.filter(c => c.teacherId === req.user.id);
  res.json({ success: true, data: { myClasses: teacherClasses.length, totalStudents: teacherClasses.reduce((s, c) => s + c.studentCount, 0), myStudents: teacherClasses.reduce((s, c) => s + c.studentCount, 0), todayAttendance: '95%', upcomingExams: exams.filter(e => e.status === 'upcoming').length, avgPerformance: '78%', recentActivities: [] }});
});

router.get('/dashboard/student', authenticate, (req, res) => {
  const studentFees = fees.filter(f => f.studentId === req.user.id);
  const pendingAmount = studentFees.reduce((s, f) => s + f.balance, 0);
  const studentResults = examResults.filter(r => r.studentId === req.user.id);
  const avgMarks = studentResults.length ? Math.round(studentResults.reduce((s, r) => s + (r.marksObtained / r.totalMarks * 100), 0) / studentResults.length) : 0;
  res.json({ success: true, data: { attendance: '94%', totalSubjects: 6, courses: 6, upcomingExams: exams.filter(e => e.status === 'upcoming').length, feePending: pendingAmount, pendingFees: pendingAmount > 0 ? `₹${pendingAmount.toLocaleString('en-IN')}` : '₹0', gpa: (avgMarks / 10).toFixed(1), recentResults: studentResults.slice(0, 5) }});
});

// --- STUDENTS ---
router.get('/students', authenticate, (req, res) => {
  const { page = 1, limit = 10, search, classId, status } = req.query;
  let filtered = [...students];
  if (search) filtered = filtered.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNumber?.toLowerCase().includes(search.toLowerCase()));
  if (classId) filtered = filtered.filter(s => s.classId === classId);
  if (status) filtered = filtered.filter(s => s.status === status);
  const total = filtered.length;
  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + Number(limit));
  res.json({ success: true, data: { students: paginated, pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) } } });
});

router.get('/students/:id', authenticate, (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
  res.json({ success: true, data: student });
});

router.post('/students', authenticate, (req, res) => {
  const newStudent = { id: uuidv4(), ...req.body, name: `${req.body.firstName} ${req.body.lastName}`, createdAt: new Date().toISOString() };
  students.push(newStudent);
  res.status(201).json({ success: true, data: newStudent });
});

router.put('/students/:id', authenticate, (req, res) => {
  const idx = students.findIndex(s => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Student not found' });
  students[idx] = { ...students[idx], ...req.body };
  if (req.body.firstName || req.body.lastName) students[idx].name = `${students[idx].firstName} ${students[idx].lastName}`;
  res.json({ success: true, data: students[idx] });
});

router.delete('/students/:id', authenticate, (req, res) => {
  const idx = students.findIndex(s => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Student not found' });
  students.splice(idx, 1);
  res.json({ success: true, data: { message: 'Student deleted' } });
});

router.get('/students/:id/attendance', authenticate, (req, res) => {
  const records = attendance.filter(a => a.studentId === req.params.id);
  res.json({ success: true, data: records });
});

router.get('/students/:id/results', authenticate, (req, res) => {
  const results = examResults.filter(r => r.studentId === req.params.id);
  res.json({ success: true, data: results });
});

// --- TEACHERS ---
router.get('/teachers', authenticate, (req, res) => {
  const { page = 1, limit = 10, search, status } = req.query;
  let filtered = [...teachers];
  if (search) filtered = filtered.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));
  if (status) filtered = filtered.filter(t => t.status === status);
  const total = filtered.length;
  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + Number(limit));
  res.json({ success: true, data: { teachers: paginated, pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) } } });
});

router.get('/teachers/:id', authenticate, (req, res) => {
  const teacher = teachers.find(t => t.id === req.params.id);
  if (!teacher) return res.status(404).json({ success: false, message: 'Teacher not found' });
  res.json({ success: true, data: teacher });
});

router.post('/teachers', authenticate, (req, res) => {
  const t = { id: uuidv4(), ...req.body, name: `${req.body.firstName} ${req.body.lastName}`, createdAt: new Date().toISOString() };
  teachers.push(t);
  res.status(201).json({ success: true, data: t });
});

router.put('/teachers/:id', authenticate, (req, res) => {
  const idx = teachers.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Teacher not found' });
  teachers[idx] = { ...teachers[idx], ...req.body };
  res.json({ success: true, data: teachers[idx] });
});

router.delete('/teachers/:id', authenticate, (req, res) => {
  const idx = teachers.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Teacher not found' });
  teachers.splice(idx, 1);
  res.json({ success: true, data: { message: 'Teacher deleted' } });
});

router.get('/teachers/:id/classes', authenticate, (req, res) => {
  const teacherClasses = classes.filter(c => c.teacherId === req.params.id);
  res.json({ success: true, data: teacherClasses });
});

// --- CLASSES ---
router.get('/classes', authenticate, (req, res) => {
  const { page = 1, limit = 10, search } = req.query;
  let filtered = [...classes];
  if (search) filtered = filtered.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
  const total = filtered.length;
  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + Number(limit));
  res.json({ success: true, data: { classes: paginated, pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) } } });
});

router.get('/classes/:id', authenticate, (req, res) => {
  const cls = classes.find(c => c.id === req.params.id);
  if (!cls) return res.status(404).json({ success: false, message: 'Class not found' });
  res.json({ success: true, data: cls });
});

router.post('/classes', authenticate, (req, res) => {
  const teacher = teachers.find(t => t.id === req.body.teacherId);
  const newClass = { id: uuidv4(), ...req.body, teacherName: teacher?.name || '', studentCount: 0, status: 'active', createdAt: new Date().toISOString() };
  classes.push(newClass);
  res.status(201).json({ success: true, data: newClass });
});

router.put('/classes/:id', authenticate, (req, res) => {
  const idx = classes.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Class not found' });
  if (req.body.teacherId) { const teacher = teachers.find(t => t.id === req.body.teacherId); req.body.teacherName = teacher?.name || ''; }
  classes[idx] = { ...classes[idx], ...req.body };
  res.json({ success: true, data: classes[idx] });
});

router.delete('/classes/:id', authenticate, (req, res) => {
  const idx = classes.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Class not found' });
  classes.splice(idx, 1);
  res.json({ success: true, data: { message: 'Class deleted' } });
});

router.get('/classes/:id/students', authenticate, (req, res) => {
  const classStudents = students.filter(s => s.classId === req.params.id);
  res.json({ success: true, data: classStudents });
});

// --- ATTENDANCE ---
router.get('/attendance', authenticate, (req, res) => {
  const { classId, date } = req.query;
  let filtered = [...attendance];
  if (classId) filtered = filtered.filter(a => a.classId === classId);
  if (date) filtered = filtered.filter(a => a.date === date);
  res.json({ success: true, data: filtered });
});

router.get('/attendance/class/:classId', authenticate, (req, res) => {
  const { date } = req.query;
  let records = attendance.filter(a => a.classId === req.params.classId);
  if (date) records = records.filter(a => a.date === date);
  res.json({ success: true, data: records });
});

router.post('/attendance/mark', authenticate, (req, res) => {
  const { records, classId, date } = req.body;
  // Remove existing records for this class+date
  const existingIdxs = [];
  attendance.forEach((a, i) => { if (a.classId === classId && a.date === date) existingIdxs.push(i); });
  for (let i = existingIdxs.length - 1; i >= 0; i--) attendance.splice(existingIdxs[i], 1);
  // Add new records
  const newRecords = records.map(r => ({ id: uuidv4(), ...r, classId, date, className: classes.find(c => c.id === classId)?.name || '' }));
  attendance.push(...newRecords);
  res.status(201).json({ success: true, data: newRecords, message: 'Attendance marked successfully' });
});

// --- EXAMS ---
router.get('/exams', authenticate, (req, res) => {
  res.json({ success: true, data: { exams, pagination: { total: exams.length, page: 1, limit: 20, totalPages: 1 } } });
});

router.get('/exams/:id', authenticate, (req, res) => {
  const exam = exams.find(e => e.id === req.params.id);
  if (!exam) return res.status(404).json({ success: false, message: 'Exam not found' });
  res.json({ success: true, data: exam });
});

router.post('/exams', authenticate, (req, res) => {
  const newExam = { id: uuidv4(), ...req.body, createdAt: new Date().toISOString() };
  exams.push(newExam);
  res.status(201).json({ success: true, data: newExam });
});

router.put('/exams/:id', authenticate, (req, res) => {
  const idx = exams.findIndex(e => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Exam not found' });
  exams[idx] = { ...exams[idx], ...req.body };
  res.json({ success: true, data: exams[idx] });
});

router.delete('/exams/:id', authenticate, (req, res) => {
  const idx = exams.findIndex(e => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Exam not found' });
  exams.splice(idx, 1);
  res.json({ success: true, data: { message: 'Exam deleted' } });
});

router.get('/exams/:id/results', authenticate, (req, res) => {
  const results = examResults.filter(r => r.examId === req.params.id);
  res.json({ success: true, data: results });
});

router.post('/exams/:id/results', authenticate, (req, res) => {
  const exam = exams.find(e => e.id === req.params.id);
  if (!exam) return res.status(404).json({ success: false, message: 'Exam not found' });
  const newResult = { id: uuidv4(), examId: req.params.id, examName: exam.name, ...req.body, createdAt: new Date().toISOString() };
  examResults.push(newResult);
  res.status(201).json({ success: true, data: newResult });
});

// --- FEES ---
router.get('/fees', authenticate, (req, res) => {
  const { studentId, status: feeStatus } = req.query;
  let filtered = [...fees];
  if (studentId) filtered = filtered.filter(f => f.studentId === studentId);
  if (feeStatus) filtered = filtered.filter(f => f.status === feeStatus);
  res.json({ success: true, data: { fees: filtered, pagination: { total: filtered.length, page: 1, limit: 50, totalPages: 1 } } });
});

router.get('/fees/:id', authenticate, (req, res) => {
  const fee = fees.find(f => f.id === req.params.id);
  if (!fee) return res.status(404).json({ success: false, message: 'Fee not found' });
  res.json({ success: true, data: fee });
});

router.post('/fees', authenticate, (req, res) => {
  const student = students.find(s => s.id === req.body.studentId);
  const newFee = { id: uuidv4(), ...req.body, studentName: student?.name || '', rollNumber: student?.rollNumber || '', className: student?.className || '', paid: 0, balance: req.body.amount, status: 'pending', paidDate: null };
  fees.push(newFee);
  res.status(201).json({ success: true, data: newFee });
});

router.post('/fees/payment', authenticate, (req, res) => {
  const { feeId, amount } = req.body;
  const fee = fees.find(f => f.id === feeId);
  if (!fee) return res.status(404).json({ success: false, message: 'Fee not found' });
  fee.paid += amount;
  fee.balance = fee.amount - fee.paid;
  fee.status = fee.balance <= 0 ? 'paid' : 'partial';
  fee.paidDate = new Date().toISOString().split('T')[0];
  res.json({ success: true, data: fee });
});

// --- TIMETABLE ---
router.get('/timetable', authenticate, (req, res) => {
  const { classId } = req.query;
  let filtered = [...timetable];
  if (classId) filtered = filtered.filter(t => t.classId === classId);
  res.json({ success: true, data: filtered });
});

router.get('/timetable/class/:classId', authenticate, (req, res) => {
  const classTimetable = timetable.filter(t => t.classId === req.params.classId);
  res.json({ success: true, data: classTimetable });
});

router.post('/timetable', authenticate, (req, res) => {
  const cls = classes.find(c => c.id === req.body.classId);
  // Check if entry exists for this class+day
  const existingIdx = timetable.findIndex(t => t.classId === req.body.classId && t.day === req.body.day);
  if (existingIdx !== -1) {
    timetable[existingIdx] = { ...timetable[existingIdx], ...req.body, className: cls?.name || '' };
    return res.json({ success: true, data: timetable[existingIdx] });
  }
  const newEntry = { id: uuidv4(), ...req.body, className: cls?.name || '' };
  timetable.push(newEntry);
  res.status(201).json({ success: true, data: newEntry });
});

router.delete('/timetable/:id', authenticate, (req, res) => {
  const idx = timetable.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Timetable entry not found' });
  timetable.splice(idx, 1);
  res.json({ success: true, data: { message: 'Timetable entry deleted' } });
});

// --- NOTICES ---
router.get('/notices', authenticate, (req, res) => {
  let filtered = [...notices];
  if (req.user.role !== 'admin') filtered = filtered.filter(n => n.isActive && n.targetRoles.includes(req.user.role));
  res.json({ success: true, data: { notices: filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)), pagination: { total: filtered.length, page: 1, limit: 50, totalPages: 1 } } });
});

router.get('/notices/:id', authenticate, (req, res) => {
  const notice = notices.find(n => n.id === req.params.id);
  if (!notice) return res.status(404).json({ success: false, message: 'Notice not found' });
  res.json({ success: true, data: notice });
});

router.post('/notices', authenticate, (req, res) => {
  const newNotice = { id: uuidv4(), ...req.body, author: req.user.name, createdAt: new Date().toISOString(), isActive: true };
  notices.push(newNotice);
  res.status(201).json({ success: true, data: newNotice });
});

router.put('/notices/:id', authenticate, (req, res) => {
  const idx = notices.findIndex(n => n.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Notice not found' });
  notices[idx] = { ...notices[idx], ...req.body };
  res.json({ success: true, data: notices[idx] });
});

router.delete('/notices/:id', authenticate, (req, res) => {
  const idx = notices.findIndex(n => n.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Notice not found' });
  notices.splice(idx, 1);
  res.json({ success: true, data: { message: 'Notice deleted' } });
});

// --- SETTINGS ---
router.get('/settings', authenticate, (_, res) => res.json({ success: true, data: schoolSettings }));

router.put('/settings', authenticate, (req, res) => {
  Object.assign(schoolSettings, req.body);
  res.json({ success: true, data: schoolSettings });
});

router.get('/settings/profile', authenticate, (req, res) => res.json({ success: true, data: sanitizeUser(req.user) }));

router.put('/settings/profile', authenticate, (req, res) => {
  const idx = users.findIndex(u => u.id === req.user.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'User not found' });
  const { password, ...updates } = req.body;
  users[idx] = { ...users[idx], ...updates };
  res.json({ success: true, data: sanitizeUser(users[idx]) });
});

router.post('/settings/change-password', authenticate, (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!bcrypt.compareSync(currentPassword, req.user.password)) return res.status(400).json({ success: false, message: 'Current password is incorrect' });
  req.user.password = hashPassword(newPassword);
  res.json({ success: true, data: { message: 'Password changed successfully' } });
});

// --- UTILITY ---
router.get('/subjects', authenticate, (_, res) => res.json({ success: true, data: subjects }));

app.use('/api/v1', router);

app.listen(PORT, () => {
  console.log(`\n🚀 SMS Backend running at http://localhost:${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api/v1\n`);
  console.log(`📋 Login Credentials:`);
  console.log(`   Admin:   admin@school.com   / admin123`);
  console.log(`   Teacher: teacher@school.com / teacher123`);
  console.log(`   Student: student@school.com / student123\n`);
});
