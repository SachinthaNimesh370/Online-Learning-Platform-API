const express = require('express');
const courseController = require('../controllers/courseController');
const protect = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, courseController.getCourses);
router.get('/:id', protect, courseController.getCourse);

router.post('/', protect, authorize('instructor'), courseController.createCourse);
router.put('/:id', protect, authorize('instructor'), courseController.updateCourse);
router.delete('/:id', protect, authorize('instructor'), courseController.deleteCourse);

router.post('/:id/enroll', protect, authorize('student'), courseController.enrollCourse);

module.exports = router;
