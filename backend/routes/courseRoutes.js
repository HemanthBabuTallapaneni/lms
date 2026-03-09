const express = require('express');
const router = express.Router();
const pool = require('../db');
const { verifyToken } = require('../middleware/authMiddleware');

// Get all courses (public)
router.get('/', async (req, res) => {
    try {
        const [courses] = await pool.query(`
      SELECT c.*, u.username as instructor_name 
      FROM upgrade_courses c
      LEFT JOIN upgrade_users u ON c.instructor_id = u.id
    `);
        res.json(courses);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch courses' });
    }
});

// Get user enrollments
router.get('/my-enrollments', verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const [enrollments] = await pool.query(`
      SELECT e.enrolled_at, c.*,
      (SELECT COUNT(*) FROM upgrade_lessons l JOIN upgrade_sections s ON l.section_id = s.id WHERE s.course_id = c.id) as total_lessons,
      (SELECT COUNT(*) FROM upgrade_progress p JOIN upgrade_lessons l ON p.lesson_id = l.lesson_id JOIN upgrade_sections s ON l.section_id = s.id WHERE s.course_id = c.id AND p.user_id = e.user_id AND p.is_completed = 1) as completed_lessons
      FROM upgrade_enrollments e
      JOIN upgrade_courses c ON e.course_id = c.id
      WHERE e.user_id = ?
    `, [userId]);
        res.json(enrollments);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch enrollments' });
    }
});

// Get single course details with sections, lessons, and progress
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const courseId = req.params.id;
        const userId = req.user.id; // User must be authenticated to view course contents properly

        // 1. Get course metadata
        const [courses] = await pool.query(`
      SELECT c.*, u.username as instructor_name 
      FROM upgrade_courses c
      LEFT JOIN upgrade_users u ON c.instructor_id = u.id
      WHERE c.id = ?
    `, [courseId]);

        if (courses.length === 0) {
            return res.status(404).json({ error: 'Course not found' });
        }
        const course = courses[0];

        // 2. Check if user is enrolled
        const [enrollments] = await pool.query(
            'SELECT * FROM upgrade_enrollments WHERE user_id = ? AND course_id = ?',
            [userId, courseId]
        );
        course.isEnrolled = enrollments.length > 0;

        // 3. Get sections
        const [sections] = await pool.query(
            'SELECT * FROM upgrade_sections WHERE course_id = ? ORDER BY order_number',
            [courseId]
        );

        // 4. Get lessons and progress
        const [lessons] = await pool.query(`
      SELECT l.*, p.is_completed, p.last_watched_at
      FROM upgrade_lessons l
      JOIN upgrade_sections s ON l.section_id = s.id
      LEFT JOIN upgrade_progress p ON l.lesson_id = p.lesson_id AND p.user_id = ?
      WHERE s.course_id = ?
      ORDER BY s.order_number, l.order_number
    `, [userId, courseId]);

        // Format data into nested structure
        const structuredSections = sections.map(section => {
            return {
                ...section,
                lessons: lessons.filter(lesson => lesson.section_id === section.id)
            };
        });

        course.sections = structuredSections;

        // Calculate overall progress
        const totalLessons = lessons.length;
        const completedLessons = lessons.filter(l => l.is_completed).length;
        course.progressPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

        // Find last watched lesson
        const watchedLessons = lessons.filter(l => l.last_watched_at).sort((a, b) => new Date(b.last_watched_at) - new Date(a.last_watched_at));
        course.lastWatchedLessonId = watchedLessons.length > 0 ? watchedLessons[0].lesson_id : null;

        res.json(course);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch course details' });
    }
});

// Enroll in a course
router.post('/:id/enroll', verifyToken, async (req, res) => {
    try {
        const courseId = req.params.id;
        const userId = req.user.id;

        const [existing] = await pool.query(
            'SELECT * FROM upgrade_enrollments WHERE user_id = ? AND course_id = ?',
            [userId, courseId]
        );

        if (existing.length > 0) {
            return res.status(400).json({ error: 'Already enrolled' });
        }

        await pool.query(
            'INSERT INTO upgrade_enrollments (user_id, course_id) VALUES (?, ?)',
            [userId, courseId]
        );

        res.status(201).json({ message: 'Successfully enrolled' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to enroll' });
    }
});

// Update progress for a lesson
router.post('/progress/:lessonId', verifyToken, async (req, res) => {
    try {
        const lessonId = req.params.lessonId;
        const userId = req.user.id;
        const { isCompleted } = req.body;

        const [existing] = await pool.query(
            'SELECT * FROM upgrade_progress WHERE user_id = ? AND lesson_id = ?',
            [userId, lessonId]
        );

        if (existing.length > 0) {
            await pool.query(
                'UPDATE upgrade_progress SET is_completed = ?, last_watched_at = CURRENT_TIMESTAMP WHERE user_id = ? AND lesson_id = ?',
                [isCompleted !== undefined ? isCompleted : existing[0].is_completed, userId, lessonId]
            );
        } else {
            await pool.query(
                'INSERT INTO upgrade_progress (user_id, lesson_id, is_completed) VALUES (?, ?, ?)',
                [userId, lessonId, isCompleted || false]
            );
        }

        res.json({ message: 'Progress updated' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update progress' });
    }
});

module.exports = router;
