const Course = require('../models/Course');

const createCourse = async (courseData) => {
  return await Course.create(courseData);
};

const getAllCourses = async () => {
  return await Course.find().populate('instructor', 'name email');
};

const getCourseById = async (id) => {
  return await Course.findById(id).populate('instructor', 'name email');
};

const updateCourse = async (id, updateData) => {
  return await Course.findByIdAndUpdate(id, updateData, { new: true });
};

const deleteCourse = async (id) => {
  return await Course.findByIdAndDelete(id);
};

const enrollStudent = async (courseId, studentId) => {
  const course = await Course.findById(courseId);
  if (!course.students.includes(studentId)) {
    course.students.push(studentId);
    await course.save();
  }
  return course;
};

module.exports = { createCourse, getAllCourses, getCourseById, updateCourse, deleteCourse, enrollStudent };
