const courseService = require('../services/courseService');

const createCourse = async (req, res) => {
  try {
    const course = await courseService.createCourse({ ...req.body, instructor: req.user._id });
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getCourses = async (req, res) => {
  const courses = await courseService.getAllCourses();
  res.json(courses);
};

const getCourse = async (req, res) => {
  const course = await courseService.getCourseById(req.params.id);
  res.json(course);
};

const updateCourse = async (req, res) => {
  const course = await courseService.updateCourse(req.params.id, req.body);
  res.json(course);
};

const deleteCourse = async (req, res) => {
  await courseService.deleteCourse(req.params.id);
  res.json({ message: 'Course deleted' });
};

const enrollCourse = async (req, res) => {
  const course = await courseService.enrollStudent(req.params.id, req.user._id);
  res.json({ message: 'Enrolled successfully', course });
};

const getEnrolledCourses = async (req, res) => {
  try {
    const studentId = req.user._id;
    const courses = await courseService.getCoursesByStudent(studentId);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createCourse, getCourses, getCourse, updateCourse, deleteCourse, enrollCourse, getEnrolledCourses };
