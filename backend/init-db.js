const pool = require('./db');

async function initializeDatabase() {
    try {
        console.log('Connecting to database...');

        // Create Users Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS upgrade_users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
        console.log('Created upgrade_users table.');

        // Create Courses Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS upgrade_courses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        thumbnail VARCHAR(255),
        category VARCHAR(100),
        instructor_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (instructor_id) REFERENCES upgrade_users(id) ON DELETE SET NULL
      )
    `);
        console.log('Created upgrade_courses table.');

        // Create Sections Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS upgrade_sections (
        id INT AUTO_INCREMENT PRIMARY KEY,
        course_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        order_number INT NOT NULL,
        FOREIGN KEY (course_id) REFERENCES upgrade_courses(id) ON DELETE CASCADE
      )
    `);
        console.log('Created upgrade_sections table.');

        // Create Lessons Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS upgrade_lessons (
        lesson_id INT AUTO_INCREMENT PRIMARY KEY,
        section_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        order_number INT NOT NULL,
        youtube_url VARCHAR(255) NOT NULL,
        FOREIGN KEY (section_id) REFERENCES upgrade_sections(id) ON DELETE CASCADE
      )
    `);
        console.log('Created upgrade_lessons table.');

        // Create Enrollments Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS upgrade_enrollments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        course_id INT NOT NULL,
        enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY user_course (user_id, course_id),
        FOREIGN KEY (user_id) REFERENCES upgrade_users(id) ON DELETE CASCADE,
        FOREIGN KEY (course_id) REFERENCES upgrade_courses(id) ON DELETE CASCADE
      )
    `);
        console.log('Created upgrade_enrollments table.');

        // Create Progress Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS upgrade_progress (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        lesson_id INT NOT NULL,
        is_completed BOOLEAN DEFAULT FALSE,
        last_watched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY user_lesson (user_id, lesson_id),
        FOREIGN KEY (user_id) REFERENCES upgrade_users(id) ON DELETE CASCADE,
        FOREIGN KEY (lesson_id) REFERENCES upgrade_lessons(lesson_id) ON DELETE CASCADE
      )
    `);
        console.log('Created upgrade_progress table.');

        // Also populate some dummy courses to show something in the dashboard
        const [courses] = await pool.query('SELECT COUNT(*) as count FROM upgrade_courses');
        if (courses[0].count === 0) {
            console.log('Inserting dummy courses...');

            // Need a dummy instructor
            const bcrypt = require('bcryptjs');
            const hash = await bcrypt.hash('password123', 10);
            const [userResult] = await pool.query(
                'INSERT INTO upgrade_users (username, email, password_hash) VALUES (?, ?, ?)',
                ['instructor1', 'instructor@example.com', hash]
            );
            const instructorId = userResult.insertId;

            const [course1] = await pool.query(
                'INSERT INTO upgrade_courses (title, description, thumbnail, category, instructor_id) VALUES (?, ?, ?, ?, ?)',
                ['React Masterclass', 'Learn React from scratch to advanced', 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80', 'Development', instructorId]
            );

            const course1Id = course1.insertId;

            const [section1] = await pool.query(
                'INSERT INTO upgrade_sections (course_id, title, order_number) VALUES (?, ?, ?)',
                [course1Id, 'Introduction to React', 1]
            );

            await pool.query(
                'INSERT INTO upgrade_lessons (section_id, title, order_number, youtube_url) VALUES (?, ?, ?, ?)',
                [section1.insertId, 'What is React?', 1, 'https://www.youtube.com/watch?v=Tn6-PIqc4UM']
            );
            await pool.query(
                'INSERT INTO upgrade_lessons (section_id, title, order_number, youtube_url) VALUES (?, ?, ?, ?)',
                [section1.insertId, 'React Setup', 2, 'https://www.youtube.com/watch?v=N3AkSS5hXMA']
            );

            const [course2] = await pool.query(
                'INSERT INTO upgrade_courses (title, description, thumbnail, category, instructor_id) VALUES (?, ?, ?, ?, ?)',
                ['Modern Node.js', 'Build scalable backend services', 'https://images.unsplash.com/photo-1627398240211-1b4a9c685ce8?w=800&q=80', 'Backend', instructorId]
            );

            const [section2] = await pool.query(
                'INSERT INTO upgrade_sections (course_id, title, order_number) VALUES (?, ?, ?)',
                [course2.insertId, 'Express.js Fundamentals', 1]
            );

            await pool.query(
                'INSERT INTO upgrade_lessons (section_id, title, order_number, youtube_url) VALUES (?, ?, ?, ?)',
                [section2.insertId, 'Setting up Express', 1, 'https://www.youtube.com/watch?v=L72fhGm1tfE']
            );

            console.log('Dummy data inserted.');
        }

        console.log('Database initialization complete.');
        process.exit(0);

    } catch (error) {
        console.error('Error initializing database:', error);
        process.exit(1);
    }
}

initializeDatabase();
