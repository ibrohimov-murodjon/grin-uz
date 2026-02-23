'use client';

import React from 'react';
import { getCoursesOfStudent } from '../api/courses';
import { useQuery } from '@tanstack/react-query';
import styles from '../../styles/courses.module.css';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function MyCourses() {
  const { t } = useTranslation();
  const router = useRouter();

  const {
    data: courses,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['mycourses'],
    queryFn: getCoursesOfStudent,
    retry: 2,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  if (isLoading) {
    return (
      <div className={styles.courses}>
        <div className={styles.container}>
          <h1>{t('mycourses.title')}</h1>
          <p>Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.courses}>
        <div className={styles.container}>
          <h1>{t('mycourses.title')}</h1>
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <h2>Xatolik yuz berdi</h2>
            <p>Kurslarni yuklashda muammo bo'ldi. Iltimos, qayta urinib ko'ring.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!courses || !courses.data || courses.data.length === 0) {
    return (
      <div className={styles.courses}>
        <div className={styles.container}>
          <h1>{t('mycourses.title')}</h1>
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <p>Sizda hozircha kurslar yo'q.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.courses}>
      <div className={styles.container}>
        <h1>{t('mycourses.title')}</h1>
        <div className={styles.cardsContainer}>
          {courses.data.map((course) => {
              return (
                <div
                  key={course.id}
                  className={styles.card}
                  onClick={() => router.push(`/course/${course.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <Image
                    className={styles.image}
                    src={`https://api.zehnim.uz/${course?.poster?.url}`}
                    alt={course.title}
                    width={116}
                    height={106}
                    loading='eager'
                  />
                  <div className={styles.x}>
                    <h2>{course.title}</h2>
                    <p>Price: {course.price} so'm</p>
                    <p>Duration: {course.duration} </p>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
