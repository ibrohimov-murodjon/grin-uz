'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import styles from '../../../styles/Beginner.module.css';
import Image from 'next/image';
import time from '../../../public/time.svg';
import thumb from '../../../public/thumb.svg';
import KinescopePlayer from '@kinescope/react-kinescope-player';
import LoadingSpinner from '../../../components/loader/LoadingSpinner';
import { getLessonById, markLessonCompleted } from '@/app/api/lessons';

export default function LessonPage() {
  const { slug } = useParams();
  const router = useRouter();

  const { data, isLoading, error } = useQuery({
    queryKey: ['lesson', slug],
    queryFn: () => getLessonById(slug),
    enabled: !!slug,
  });

  const finishLessonMutation = useMutation({
    mutationFn: () => markLessonCompleted(slug),
    onSuccess: (res) => {
      if (res) {
        router.push(`/quiz/${slug}`);
      }
    },
    onError: (err) => {
      alert(err.message || 'Finish lesson failed');
    },
  });

  const handleFinishLesson = () => {
    finishLessonMutation.mutate(slug);
  };

  if (isLoading) {
    return (
      <LoadingSpinner size={60} color='#3b82f6' message='Yuklanmoqda...' />
    );
  }

  if (error || !data) {
    return (
      <div className={styles.BeginnerCourse}>
        <div className={styles.container}>
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <h2>Dars topilmadi</h2>
            <p>Kechirasiz, bu dars mavjud emas yoki o'chirilgan.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!data.src || !data.src.external_id) {
    return (
      <div className={styles.BeginnerCourse}>
        <div className={styles.container}>
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <h2>Video mavjud emas</h2>
            <p>Bu dars uchun video hali yuklanmagan.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.BeginnerCourse}>
      <div className={styles.container}>
        <div className={styles.info}>
          <h1>{data.title}</h1>

          <div className={styles.buttons}>
            <div className={styles.infoBanners}>
              <Image alt='time' src={time} />
              <p>{data.duration || 'N/A'}</p>
            </div>
            <div className={styles.infoBanners}>
              <Image alt='thumb' src={thumb} />
              <p>{data.level || 'N/A'}</p>
            </div>
          </div>
        </div>

        <div className={styles.video}>
          <KinescopePlayer
            className={styles.player}
            videoId={data.src.external_id}
            controls
            width='100%'
            height='100%'
          />

          <div className={styles.steps}>
            <button
              className={styles.step}
              onClick={handleFinishLesson}
              disabled={finishLessonMutation.isPending}
            >
              {finishLessonMutation.isPending ? 'Saving...' : 'Finish lesson'}
            </button>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Lesson materials</h2>
        </div>
      </div>
    </div>
  );
}
