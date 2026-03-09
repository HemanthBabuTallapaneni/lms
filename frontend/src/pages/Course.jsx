import React from 'react';
import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { PlayCircle, CheckCircle, Circle, ChevronRight, Check } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Course = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeLesson, setActiveLesson] = useState(null);
    const [enrolling, setEnrolling] = useState(false);

    useEffect(() => {
        fetchCourseDetails();
    }, [id]);

    const fetchCourseDetails = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/courses/${id}`);
            setCourse(res.data);

            // Auto-select last watched lesson or first lesson if enrolled
            if (res.data.isEnrolled && res.data.sections?.length > 0) {
                if (res.data.lastWatchedLessonId) {
                    const allLessons = res.data.sections.flatMap(s => s.lessons);
                    const lastWatch = allLessons.find(l => l.lesson_id === res.data.lastWatchedLessonId);
                    if (lastWatch) setActiveLesson(lastWatch);
                }

                // If no last watched or not found, pick first
                if (!activeLesson && res.data.sections[0].lessons?.length > 0) {
                    setActiveLesson(res.data.sections[0].lessons[0]);
                }
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = async () => {
        setEnrolling(true);
        try {
            await axios.post(`http://localhost:5000/api/courses/${id}/enroll`);
            await fetchCourseDetails();
        } catch (err) {
            console.error('Enrollment failed:', err);
        } finally {
            setEnrolling(false);
        }
    };

    const toggleLessonProgress = async (lessonId, currentStatus) => {
        try {
            await axios.post(`http://localhost:5000/api/courses/progress/${lessonId}`, {
                isCompleted: !currentStatus
            });
            fetchCourseDetails(); // Refresh to get updated progress percentage
        } catch (err) {
            console.error('Failed to update progress:', err);
        }
    };

    const selectLesson = async (lesson) => {
        setActiveLesson(lesson);
        // Ping progress just to update `last_watched_at`
        try {
            await axios.post(`http://localhost:5000/api/courses/progress/${lesson.lesson_id}`, {
                isCompleted: lesson.is_completed // keep same completion status
            });
        } catch (error) {
            console.error(error);
        }
    };

    const getEmbedUrl = (url) => {
        if (!url) return '';
        const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})/);
        return match && match[1] ? `https://www.youtube.com/embed/${match[1]}` : url;
    };

    if (loading) return <div className="page-content container" style={{ textAlign: 'center' }}>Loading course...</div>;
    if (!course) return <div className="page-content container" style={{ textAlign: 'center' }}>Course not found</div>;

    if (!course.isEnrolled) {
        return (
            <div className="page-content container">
                <div className="glass-card" style={{ padding: '60px', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }} className="gold-text">{course.title}</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '40px', lineHeight: '1.6' }}>
                        {course.description}
                    </p>
                    <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'inline-block', marginBottom: '30px' }}>
                        <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>Instructor</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: '500' }}>{course.instructor_name}</span>
                    </div>
                    <br />
                    <button
                        className="btn btn-primary"
                        onClick={handleEnroll}
                        disabled={enrolling}
                        style={{ padding: '16px 40px', fontSize: '1.2rem' }}
                    >
                        {enrolling ? 'Enrolling...' : 'Enroll Now'}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="page-content" style={{ padding: '80px 40px 40px' }}>

            {/* Header bar showing progress */}
            <div className="glass-panel" style={{ padding: '20px 30px', marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '5px' }}>{course.title}</h2>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>By {course.instructor_name}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ textAlign: 'right' }}>
                        <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>Your Progress</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{course.progressPercentage}%</span>
                    </div>
                    <div style={{ width: '150px', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${course.progressPercentage}%`, height: '100%', background: 'var(--accent-emerald)', transition: 'width 0.5s ease' }}></div>
                    </div>
                </div>
            </div>

            {/* 3:4 Layout (meaning 75% video, 25% lessons list) */}
            <div style={{ display: 'grid', gridTemplateColumns: '75% 25%', gap: '30px', height: 'calc(100vh - 220px)' }}>

                {/* Left Column: Video Player */}
                <div className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    {activeLesson ? (
                        <>
                            <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', background: '#000' }}>
                                <iframe
                                    src={getEmbedUrl(activeLesson.youtube_url)}
                                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    title={activeLesson.title}
                                ></iframe>
                            </div>
                            <div style={{ padding: '30px', flexGrow: 1, overflowY: 'auto' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h3 style={{ fontSize: '1.8rem' }}>{activeLesson.title}</h3>

                                    <button
                                        onClick={() => toggleLessonProgress(activeLesson.lesson_id, activeLesson.is_completed)}
                                        className={`btn ${activeLesson.is_completed ? 'btn-glass' : 'btn-primary'}`}
                                        style={{ display: 'flex', gap: '8px', alignItems: 'center', padding: '10px 20px' }}
                                    >
                                        {activeLesson.is_completed ? <Check color="var(--accent-emerald)" size={18} /> : null}
                                        {activeLesson.is_completed ? 'Completed' : 'Mark as Complete'}
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                            Select a lesson from the menu to start watching
                        </div>
                    )}
                </div>

                {/* Right Column: Lessons List */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <div style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)' }}>
                        <h3 style={{ fontSize: '1.2rem' }}>Course Content</h3>
                    </div>

                    <div style={{ overflowY: 'auto', flexGrow: 1 }}>
                        {course.sections?.map(section => (
                            <div key={section.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                <div style={{ padding: '15px 20px', background: 'rgba(255,255,255,0.02)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>{section.title}</span>
                                </div>

                                <div>
                                    {section.lessons?.map((lesson, idx) => (
                                        <div
                                            key={lesson.lesson_id}
                                            onClick={() => selectLesson(lesson)}
                                            style={{
                                                padding: '12px 20px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '12px',
                                                cursor: 'pointer',
                                                background: activeLesson?.lesson_id === lesson.lesson_id ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                                                borderLeft: activeLesson?.lesson_id === lesson.lesson_id ? '3px solid var(--accent-gold)' : '3px solid transparent',
                                                transition: 'all 0.2s ease'
                                            }}
                                            onMouseOver={(e) => {
                                                if (activeLesson?.lesson_id !== lesson.lesson_id) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                            }}
                                            onMouseOut={(e) => {
                                                if (activeLesson?.lesson_id !== lesson.lesson_id) e.currentTarget.style.background = 'transparent';
                                            }}
                                        >
                                            {lesson.is_completed ? (
                                                <CheckCircle size={18} color="var(--accent-emerald)" />
                                            ) : (
                                                <PlayCircle size={18} color="var(--text-secondary)" />
                                            )}
                                            <span style={{
                                                fontSize: '0.9rem',
                                                color: activeLesson?.lesson_id === lesson.lesson_id ? 'var(--text-primary)' : 'var(--text-secondary)'
                                            }}>
                                                {idx + 1}. {lesson.title}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Course;
