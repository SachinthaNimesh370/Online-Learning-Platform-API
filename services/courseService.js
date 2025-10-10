const Course = require('../models/Course');
//Instroctor
const createCourse = async (courseData) => {
  return await Course.create(courseData);
};

//Student and Instructor
const getAllCourses = async () => {
  return await Course.find().populate('instructor', 'name email');
};

//Student and Instructor
const getCourseById = async (id) => {
  return await Course.findById(id).populate('instructor', 'name email');
};

//Instructor
const updateCourse = async (id, updateData) => {
  return await Course.findByIdAndUpdate(id, updateData, { new: true });
};

//Instructor
const deleteCourse = async (id) => {
  return await Course.findByIdAndDelete(id);
};

//Student
const enrollStudent = async (courseId, studentId) => {
  const course = await Course.findById(courseId);
  if (!course.students.includes(studentId)) {
    course.students.push(studentId);
    await course.save();
  }
  return course;
};

// Student: get courses the student is enrolled in
const getCoursesByStudent = async (studentId) => {
  return await Course.find({ students: studentId }).populate('instructor', 'name email');
};

module.exports = { createCourse, getAllCourses, getCourseById, updateCourse, deleteCourse, enrollStudent, getCoursesByStudent };
