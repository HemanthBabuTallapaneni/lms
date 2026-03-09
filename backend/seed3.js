require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    uri: process.env.DATABASE_URL,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

async function addTenCourses() {
    try {
        console.log('Connecting to database...');

        // Verify if instructor exists, use id 1 or create a dummy user
        const [instructors] = await pool.query('SELECT id FROM upgrade_users LIMIT 1');
        let instructorId = 1;
        if (instructors.length > 0) {
            instructorId = instructors[0].id;
        }

        const newCourses = [
            {
                title: 'Fullstack Next.js Bootcamp',
                description: 'Build robust, SEO-friendly applications using Next.js App Router, Tailwind, and Prisma.',
                thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
                category: 'Fullstack'
            },
            {
                title: 'Data Science with Python',
                description: 'A comprehensive guide to analyzing data with Pandas, NumPy, and visualizing with Matplotlib.',
                thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80',
                category: 'Data Science'
            },
            {
                title: 'Cloud Architecture AWS',
                description: 'Prepare for your Solutions Architect certification with hands-on labs and real-world architectures.',
                thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
                category: 'Cloud'
            },
            {
                title: 'Mastering TypeScript',
                description: 'Stop guessing your types. Learn advanced generics, utility types, and strict configurations.',
                thumbnail: 'https://images.unsplash.com/photo-1588702545922-e61e6af7dfed?w=800&q=80',
                category: 'Frontend'
            },
            {
                title: 'DevOps & Docker Mastery',
                description: 'Containerize applications and build CI/CD pipelines using GitHub Actions and Kubernetes.',
                thumbnail: 'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?w=800&q=80',
                category: 'DevOps'
            },
            {
                title: 'Machine Learning Fundamentals',
                description: 'Understand the math and algorithms behind modern AI. Build models with Scikit-learn.',
                thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80',
                category: 'AI/ML'
            },
            {
                title: 'Advanced CSS Animations',
                description: 'Bring your sites to life with keyframes, transitions, and performance-optimized motion design.',
                thumbnail: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80',
                category: 'Design'
            },
            {
                title: 'Cybersecurity 101',
                description: 'Learn ethical hacking, network defense, and how to secure modern web applications.',
                thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
                category: 'Security'
            },
            {
                title: 'Mobile App Dev with React Native',
                description: 'Build cross-platform iOS and Android applications with a single React codebase.',
                thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
                category: 'Mobile'
            },
            {
                title: 'System Design Interview Prep',
                description: 'Ace your FAANG interview by mastering scalable architectures, caching, and database sharding.',
                thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
                category: 'Interviews'
            }
        ];

        console.log('Seeding 10 new courses...');

        for (const course of newCourses) {
            const [cResult] = await pool.query(`
                INSERT INTO upgrade_courses (title, description, thumbnail, category, instructor_id)
                VALUES (?, ?, ?, ?, ?)
            `, [course.title, course.description, course.thumbnail, course.category, instructorId]);

            const courseId = cResult.insertId;

            // Add a default section
            const [sResult] = await pool.query('INSERT INTO upgrade_sections (course_id, title, order_number) VALUES (?, ?, ?)', [courseId, 'Course Introduction', 1]);
            const sectionId = sResult.insertId;

            // Add a couple of default lessons
            await pool.query('INSERT INTO upgrade_lessons (section_id, title, order_number, youtube_url) VALUES (?, ?, ?, ?)', [sectionId, 'Welcome to the Course', 1, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ']);
            await pool.query('INSERT INTO upgrade_lessons (section_id, title, order_number, youtube_url) VALUES (?, ?, ?, ?)', [sectionId, 'Setting up the Environment', 2, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ']);
        }

        console.log('Successfully seeded 10 additional courses and lessons!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
}

addTenCourses();
