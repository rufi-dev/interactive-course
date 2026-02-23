import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getCourseBySlug } from '../../data/courses';
import { CourseHeroBanner } from '../../components/course/CourseHeroBanner';
import { TabStrip, type TabId } from '../../components/course/TabStrip';
import { SyllabusAccordion } from '../../components/course/SyllabusAccordion';
import { ProjectCard } from '../../components/course/ProjectCard';
import { PreviewModal } from '../../components/course/PreviewModal';
import { addEnrolledCourseId } from '../../store/localStorage';

export function CourseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const course = slug ? getCourseBySlug(slug) : undefined;
  const [activeTab, setActiveTab] = useState<TabId>('Overview');
  const [previewOpen, setPreviewOpen] = useState(false);

  const handleEnroll = () => {
    if (!course) return;
    addEnrolledCourseId(course.id);
    navigate(`/learn/${course.slug}`);
  };

  if (!course) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="font-display text-xl font-semibold text-white">Course not found</h1>
          <Link to="/explore" className="mt-4 inline-block text-accent-cyan hover:underline">
            Browse courses
          </Link>
        </div>
      </div>
    );
  }

  const sections =
    course.lessons && course.lessons.length > 0
      ? [{ title: 'Course content', lessons: course.lessons }]
      : [];

  return (
    <div className="pt-24 pb-16" id="main-content">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <CourseHeroBanner course={course} onPreview={() => setPreviewOpen(true)} onEnroll={handleEnroll} />
        <div className="mt-10">
          <TabStrip active={activeTab} onSelect={setActiveTab} />
          <div className="mt-8">
            {activeTab === 'Overview' && (
              <div className="space-y-8">
                <p className="text-text-secondary">{course.description}</p>
                {course.learnings && course.learnings.length > 0 && (
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">What you&apos;ll learn</h3>
                    <ul className="mt-3 list-inside list-disc space-y-2 text-text-secondary">
                      {course.learnings.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {course.prerequisites && course.prerequisites.length > 0 && (
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">Prerequisites</h3>
                    <ul className="mt-3 list-inside list-disc space-y-2 text-text-secondary">
                      {course.prerequisites.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
            {activeTab === 'Syllabus' && (
              <SyllabusAccordion sections={sections} />
            )}
            {activeTab === 'Projects' && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {(course.projects ?? []).length > 0
                  ? course.projects!.map((p, i) => (
                      <ProjectCard key={p.id} project={p} index={i} />
                    ))
                  : (
                    <>
                      <ProjectCard
                        project={{
                          id: '1',
                          title: 'Build a NoSQL-backed API',
                          description: 'REST API with MongoDB and Express',
                          icon: 'api',
                        }}
                        index={0}
                      />
                      <ProjectCard
                        project={{
                          id: '2',
                          title: 'Caching layer with Redis',
                          description: 'Add Redis for session and query cache',
                          icon: 'cache',
                        }}
                        index={1}
                      />
                      <ProjectCard
                        project={{
                          id: '3',
                          title: 'Realtime chat with Firestore',
                          description: 'Real-time chat using Firestore',
                          icon: 'chat',
                        }}
                        index={2}
                      />
                    </>
                  )}
              </div>
            )}
            {activeTab === 'Reviews' && (
              <p className="text-text-muted">Reviews section — placeholder.</p>
            )}
            {activeTab === 'Q&A' && (
              <p className="text-text-muted">Q&A section — placeholder.</p>
            )}
          </div>
        </div>
      </div>
      <PreviewModal course={course} isOpen={previewOpen} onClose={() => setPreviewOpen(false)} />
    </div>
  );
}
