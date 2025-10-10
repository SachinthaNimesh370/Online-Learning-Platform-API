const express = require('express');
const courseController = require('../controllers/courseController');
const protect = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, courseController.getCourses);
// static route must come before the param route so 'enrolled' isn't treated as an id
router.get('/enrolled', protect, (req, res, next) => {
  next();
}, courseController.getEnrolledCourses);

router.get('/:id', protect, (req, res, next) => {
  next();
}, courseController.getCourse);

router.post('/', protect, authorize('instructor'), courseController.createCourse);
router.put('/:id', protect, authorize('instructor'), courseController.updateCourse);
router.delete('/:id', protect, authorize('instructor'), courseController.deleteCourse);

router.post('/:id/enroll', protect, authorize('student'), courseController.enrollCourse);

module.exports = router;
