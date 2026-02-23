'use client';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { getAllCourses } from '../../api/courses';
import LoadingSpinner from '@/components/loader/LoadingSpinner';
import styles from '../../../styles/course.module.css';
import Image from 'next/image';
import { FaPlay } from 'react-icons/fa';
import { FaLock } from 'react-icons/fa';
import { getModulesByCourseId } from '@/app/api/modules';
import Link from 'next/link';

export default function CoursePage() {
  const { slug } = useParams();
  const {
    data: allCourses,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['allCourses'],
    queryFn: getAllCourses,
  });
  const {
    data: allModules,
    isLoading: isCourseLoading,
    error: courseError,
  } = useQuery({
    queryKey: ['allModules', slug],
    queryFn: () => getModulesByCourseId(slug),
    enabled: !!slug,
  });

  const course = allCourses?.data?.find((c) => c.id === slug);

  if (isLoading)
    return (
      <LoadingSpinner size={60} color='#3b82f6' message='Yuklanmoqda...' />
    );
  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Xatolik yuz berdi</h2>
        <p>Kurs ma'lumotlarini yuklashda muammo bo'ldi. Iltimos, qayta urinib ko'ring.</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Kurs topilmadi</h2>
        <p>Kechirasiz, so'ralgan kurs mavjud emas.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.courseDetail}>
        <div className={styles.detail}>
          <Image
            className={styles.image}
            src={`https://api.zehnim.uz/${course?.poster?.url}`}
            alt={course.title}
            width={116}
            height={106}
            loading='eager'
          />
          <div className={styles.courseDesc}>
            <div className={styles.courseHeading}>
              <h2>{course.title}</h2>
              <p>Duration: {course.duration} </p>
              <p>Mentor: Azamat Nabiyev </p>
            </div>

            <div className={styles.coursePrice}>
              <p>Price:</p>
              <p>
                {course.price} so'm <span>399.000 so'm</span>{' '}
              </p>
            </div>
            <div className={styles.buynow}>
              <p>Buy now</p>
              <div>
                <button>U</button>
                <button>HUMO</button>
                <button>Click</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.courseModules}>
        {allModules &&
          allModules.map((item) => {
            return (
              <div key={item.id || item.title} className={styles.courseModule}>
                <p className={styles.moduleTitle}>{item?.title}</p>
                <div className={styles.moduleLessons}>
                  {item?.lessons?.map((lesson) => (
                    <Link key={lesson.id} href={`/lesson/${lesson.id}`}>
                      <div className={styles.moduleLesson}>
                        {lesson?.src != null ? (
                          <FaPlay size={20} className={styles.lessonIcon} />
                        ) : (
                          <FaLock size={20} className={styles.lessonIcon} />
                        )}
                        <p>{lesson?.title}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
