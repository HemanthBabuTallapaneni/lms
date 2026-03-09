require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    uri: process.env.DATABASE_URL,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

async function addMoreCourses() {
    try {
        console.log('Connecting to database...');

        // Verify if instructor exists, use id 1 or create a dummy user
        const [instructors] = await pool.query('SELECT id FROM upgrade_users WHERE email = ?', ['jane@examplte.com']);
        let instructorId = 1;
        if (instructors.length > 0) {
            instructorId = instructors[0].id;
        }

        // Add Course 1
        console.log('Adding "Advanced Node.js API" course...');
        const [course1Result] = await pool.query(`
            INSERT INTO upgrade_courses (title, description, thumbnail, category, instructor_id)
            VALUES (?, ?, ?, ?, ?)
        `, [
            'Advanced Node.js API',
            'Learn how to build scalable, high-performance Node.js REST and GraphQL APIs with advanced auth patterns and load balancers.',
            'https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80',
            'Backend',
            instructorId
        ]);
        const course1Id = course1Result.insertId;

        // Sections and lessons for Course 1
        const [section1Result] = await pool.query('INSERT INTO upgrade_sections (course_id, title, order_number) VALUES (?, ?, ?)', [course1Id, 'Getting Started', 1]);
        const [section2Result] = await pool.query('INSERT INTO upgrade_sections (course_id, title, order_number) VALUES (?, ?, ?)', [course1Id, 'Auth & Streams', 2]);

        const lessons1 = [
            [section1Result.insertId, 'Introduction to Node Architecture', 1, 'https://www.youtube.com/watch?v=ENrzD9HAZK4'],
            [section1Result.insertId, 'Event Loop Deep Dive', 2, 'https://www.youtube.com/watch?v=PNa9OMajw9w'],
            [section1Result.insertId, 'V8 Engine Internals', 3, 'https://www.youtube.com/watch?v=xHLd36QoS4I'],
            [section2Result.insertId, 'JWT Implementation', 1, 'https://www.youtube.com/watch?v=mbsmsiPbz1s'],
            [section2Result.insertId, 'Handling Streams and Buffers', 2, 'https://www.youtube.com/watch?v=GlybWZPqsvE']
        ];

        for (const lesson of lessons1) {
            await pool.query('INSERT INTO upgrade_lessons (section_id, title, order_number, youtube_url) VALUES (?, ?, ?, ?)', lesson);
        }

        // Add Course 2
        console.log('Adding "UI/UX for Developers" course...');
        const [course2Result] = await pool.query(`
            INSERT INTO upgrade_courses (title, description, thumbnail, category, instructor_id)
            VALUES (?, ?, ?, ?, ?)
        `, [
            'UI/UX for Developers',
            'Master the fundamentals of design, color theory, typography, and how to build beautiful interfaces like this one.',
            'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
            'Design',
            instructorId
        ]);
        const course2Id = course2Result.insertId;

        // Sections and lessons for Course 2
        const [c2section1Result] = await pool.query('INSERT INTO upgrade_sections (course_id, title, order_number) VALUES (?, ?, ?)', [course2Id, 'Design Basics', 1]);

        const lessons2 = [
            [c2section1Result.insertId, 'Color Theory 101', 1, 'https://www.youtube.com/watch?v=_2LlSqsHL-c'],
            [c2section1Result.insertId, 'Typography Rules', 2, 'https://www.youtube.com/watch?v=sByzHoiYAh0'],
            [c2section1Result.insertId, 'Whitespace & Layout', 3, 'https://www.youtube.com/watch?v=PgbBHEaFkZc'],
            [c2section1Result.insertId, 'Glassmorphism Design', 4, 'https://www.youtube.com/watch?v=O1S8WzwLPlM'],
        ];

        for (const lesson of lessons2) {
            await pool.query('INSERT INTO upgrade_lessons (section_id, title, order_number, youtube_url) VALUES (?, ?, ?, ?)', lesson);
        }

        console.log('Successfully seeded additional courses and lessons!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
}

addMoreCourses();
