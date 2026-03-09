import React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { PlayCircle, Award, Clock } from 'lucide-react';

const Dashboard = () => {
    const [courses, setCourses] = useState([]);
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('all'); // 'all' or 'enrolled'

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [coursesRes, enrollmentsRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/courses'),
                    axios.get('http://localhost:5000/api/courses/my-enrollments')
                ]);

                // Merge progress data into courses list
                const enrollmentsMap = {};
                enrollmentsRes.data.forEach(e => {
                    enrollmentsMap[e.id] = {
                        total_lessons: e.total_lessons || 0,
                        completed_lessons: e.completed_lessons || 0
                    };
                });

                const coursesWithProgress = coursesRes.data.map(c => {
                    if (enrollmentsMap[c.id]) {
                        return { ...c, ...enrollmentsMap[c.id] };
                    }
                    return c;
                });

                setCourses(coursesWithProgress);
                setEnrollments(Object.keys(enrollmentsMap).map(Number));
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return <div className="page-content container" style={{ textAlign: 'center' }}>Loading courses...</div>;
    }

    const displayCourses = activeTab === 'all'
        ? courses
        : courses.filter(c => enrollments.includes(c.id));

    return (
        <div className="page-content container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h2><span className="gradient-text">Your Dashboard</span></h2>

                <div style={{ display: 'flex', gap: '10px', background: 'rgba(25,25,25,0.4)', padding: '5px', borderRadius: '10px' }}>
                    <button
                        className={`btn ${activeTab === 'all' ? 'btn-primary' : 'btn-glass'}`}
                        style={{ padding: '8px 16px', border: 'none' }}
                        onClick={() => setActiveTab('all')}
                    >
                        All Courses
                    </button>
                    <button
                        className={`btn ${activeTab === 'enrolled' ? 'btn-primary' : 'btn-glass'}`}
                        style={{ padding: '8px 16px', border: 'none' }}
                        onClick={() => setActiveTab('enrolled')}
                    >
                        My Enrollments
                    </button>
                </div>
            </div>

            {displayCourses.length === 0 ? (
                <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>No courses found.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
                    {displayCourses.map(course => {
                        const isEnrolled = enrollments.includes(course.id);
                        const isCompleted = isEnrolled && course.total_lessons > 0 && course.total_lessons === course.completed_lessons;

                        return (
                            <div key={course.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                                <div style={{
                                    height: '180px',
                                    backgroundImage: `url(${course.thumbnail || 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80'})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    position: 'relative'
                                }}>
                                    <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.6)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.8rem', color: 'var(--accent-gold)' }}>
                                        {course.category}
                                    </div>
                                </div>

                                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>{course.title}</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px', flexGrow: 1 }}>
                                        {course.description?.substring(0, 100)}...
                                    </p>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px', marginTop: 'auto' }}>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>By {course.instructor_name}</span>

                                        <Link
                                            to={`/course/${course.id}`}
                                            className={`btn ${isCompleted ? 'btn-glass' : 'btn-primary'}`}
                                            style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                                        >
                                            {isEnrolled ? (isCompleted ? 'Completed' : 'Continue') : 'View Course'}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
