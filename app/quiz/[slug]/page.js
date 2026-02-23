'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
import {
  getQuizByLessonId,
  startQuizSession,
  submitAnswer,
  submitQuiz,
} from '../../api/quiz';
import styles from '../../../styles/quiz.module.css';
import LoadingSpinner from '@/components/loader/LoadingSpinner';
import { FaClock, FaCheckCircle, FaTimesCircle, FaArrowRight, FaArrowLeft } from 'react-icons/fa';

export default function QuizPage() {
  const { slug } = useParams();
  const router = useRouter();

  // ======================
  // FETCH QUIZ
  // ======================
  const {
    data: quiz,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['quiz', slug],
    queryFn: () => getQuizByLessonId(slug),
    enabled: !!slug,
  });

  // ======================
  // STATE
  // ======================
  const [started, setStarted] = useState(false);
  const [session, setSession] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(null);
  const [finished, setFinished] = useState(false);
  const [finalResult, setFinalResult] = useState(null);

  // ======================
  // START QUIZ
  // ======================
  const startQuizMutation = useMutation({
    mutationFn: () => startQuizSession({ lesson_id: slug }),
    onSuccess: (res) => {
      setSession(res.data);
      setTimeLeft(res.data.quiz.time_limit);
      setStarted(true);
    },
  });

  // ======================
  // SUBMIT ANSWER
  // ======================
  const submitAnswerMutation = useMutation({
    mutationFn: submitAnswer,
    onSuccess: (_, variables) => {
      setAnswers((prev) => ({
        ...prev,
        [variables.question_id]: variables.selected_option_id,
      }));
    },
  });

  const selectOption = (questionId, optionId) => {
    if (!session) return;

    submitAnswerMutation.mutate({
      session_id: session.id,
      question_id: questionId,
      selected_option_id: optionId,
    });
  };

  // ======================
  // SUBMIT QUIZ (FINAL)
  // ======================
  const submitQuizMutation = useMutation({
    mutationFn: submitQuiz,
    onSuccess: (res) => {
      setFinalResult(res.data);
      setFinished(true);
    },
  });

  const finishQuiz = () => {
    if (!session) return;
    submitQuizMutation.mutate({ session_id: session.id });
  };

  // ======================
  // TIMER (AUTO FINISH)
  // ======================
  useEffect(() => {
    if (!started || finished || timeLeft === null) return;

    if (timeLeft <= 0) {
      if (session) {
        submitQuizMutation.mutate({ session_id: session.id });
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t === null || t <= 1) {
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, started, finished, session, submitQuizMutation]);

  // ======================
  // NEXT QUESTION
  // ======================
  const next = () => {
    if (!quiz?.questions || !quiz.questions[current]) return;
    
    const qId = quiz.questions[current].id;

    if (!answers[qId]) {
      // Visual feedback will be shown via disabled button state
      return;
    }

    if (current < quiz.questions.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      finishQuiz();
    }
  };

  // ======================
  // UI STATES
  // ======================
  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingCard}>
          <LoadingSpinner size={60} color='#3b82f6' message='Quiz yuklanmoqda...' />
        </div>
      </div>
    );
  }

  if (error) {
    if (error.response?.status === 404) {
      return (
        <div className={styles.container}>
          <div className={styles.errorCard}>
            <div className={styles.errorIcon}>❌</div>
            <h2>Quiz topilmadi</h2>
            <p>Kechirasiz, bu dars uchun quiz mavjud emas.</p>
            <button
              className={styles.errorButton}
              onClick={() => router.push('/courses')}
            >
              Kurslarga qaytish
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className={styles.container}>
        <div className={styles.errorCard}>
          <div className={styles.errorIcon}>⚠️</div>
          <h2>Xatolik yuz berdi</h2>
          <p>Quiz ma'lumotlarini yuklashda muammo bo'ldi. Iltimos, qayta urinib ko'ring.</p>
          <button
            className={styles.errorButton}
            onClick={() => router.push('/courses')}
          >
            Kurslarga qaytish
          </button>
        </div>
      </div>
    );
  }

  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.errorCard}>
          <div className={styles.errorIcon}>📝</div>
          <h2>Quiz mavjud emas</h2>
          <p>Bu dars uchun quiz savollari topilmadi.</p>
          <button
            className={styles.errorButton}
            onClick={() => router.push('/courses')}
          >
            Kurslarga qaytish
          </button>
        </div>
      </div>
    );
  }

  // START SCREEN
  if (!started) {
    return (
      <div className={styles.container}>
        <div className={styles.starter}>
          <div className={styles.starterContent}>
            <div className={styles.quizIcon}>📝</div>
            <h1 className={styles.starterTitle}>{quiz.title}</h1>
            {quiz.description && (
              <p className={styles.starterDescription}>{quiz.description}</p>
            )}
            <div className={styles.quizInfo}>
              <div className={styles.infoItem}>
                <FaClock className={styles.infoIcon} />
                <span>{quiz.time_limit / 60} daqiqa</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>❓</span>
                <span>{quiz.questions?.length || 0} ta savol</span>
              </div>
            </div>
            <button
              className={styles.startButton}
              onClick={() => startQuizMutation.mutate()}
              disabled={startQuizMutation.isPending}
            >
              {startQuizMutation.isPending ? (
                <span>Boshlanmoqda...</span>
              ) : (
                <>
                  <span>Quizni boshlash</span>
                  <FaArrowRight />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // SUBMIT LOADING
  if (submitQuizMutation.isPending) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingCard}>
          <LoadingSpinner size={60} color='#3b82f6' message='Quiz yakunlanmoqda...' />
        </div>
      </div>
    );
  }

  // FINISHED SCREEN (BACKEND DECIDES)
  if (finished && finalResult) {
    const passed = finalResult.passed;
    const score = finalResult.session?.score || 0;

    return (
      <div className={styles.container}>
        <div className={styles.resultCard}>
          <div className={styles.resultContent}>
            <div className={`${styles.resultIcon} ${passed ? styles.resultIconSuccess : styles.resultIconFailed}`}>
              {passed ? <FaCheckCircle /> : <FaTimesCircle />}
            </div>
            <h1 className={styles.resultTitle}>
              {passed ? 'Tabriklaymiz! 🎉' : 'Afsuski, siz o\'ta olmadingiz'}
            </h1>
            <div className={styles.scoreContainer}>
              <div className={styles.scoreCircle}>
                <div className={styles.scoreValue}>{score}%</div>
                <div className={styles.scoreLabel}>Ball</div>
              </div>
            </div>
            <div className={styles.resultInfo}>
              <p className={styles.resultText}>
                {passed 
                  ? `Siz quizni muvaffaqiyatli yakunladingiz!`
                  : `Siz ${score}% ball to'pladingiz. Keyingi safar yaxshiroq natija olish uchun qayta urinib ko'ring.`
                }
              </p>
            </div>
            <div className={styles.resultActions}>
              <button
                className={styles.resultButton}
                onClick={() => router.push('/courses')}
              >
                Kurslarga qaytish
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // MAIN UI
  if (!quiz.questions || quiz.questions.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.errorCard}>
          <div className={styles.errorIcon}>📝</div>
          <h2>Quiz mavjud emas</h2>
          <p>Savollar topilmadi.</p>
        </div>
      </div>
    );
  }

  if (!quiz.questions || !quiz.questions[current]) {
    return (
      <div className={styles.container}>
        <div className={styles.errorCard}>
          <div className={styles.errorIcon}>⚠️</div>
          <h2>Xatolik</h2>
          <p>Savol ma'lumotlari topilmadi.</p>
        </div>
      </div>
    );
  }

  const question = quiz.questions[current];
  const progress = ((current + 1) / quiz.questions.length) * 100;
  const isTimeLow = timeLeft !== null && timeLeft <= 60;

  return (
    <div className={styles.container}>
      <div className={styles.quizCard}>
        {/* Progress Bar */}
        <div className={styles.progressSection}>
          <div className={styles.progressInfo}>
            <span className={styles.progressText}>
              Savol {current + 1} / {quiz.questions.length}
            </span>
            <div className={`${styles.timer} ${isTimeLow ? styles.timerLow : ''}`}>
              <FaClock className={styles.timerIcon} />
              <span>{formatTime(timeLeft)}</span>
            </div>
          </div>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className={styles.questionSection}>
          <h2 className={styles.questionText}>{question.question_text}</h2>
        </div>

        {/* Options */}
        <div className={styles.optionsSection}>
          {question.options.map((opt, index) => {
            const isSelected = answers[question.id] === opt.id;
            const optionLetter = String.fromCharCode(65 + index); // A, B, C, D
            
            return (
              <button
                key={opt.id}
                className={`${styles.option} ${
                  isSelected ? styles.optionActive : ''
                }`}
                onClick={() => selectOption(question.id, opt.id)}
                disabled={submitAnswerMutation.isPending}
              >
                <span className={styles.optionLetter}>{optionLetter}</span>
                <span className={styles.optionText}>{opt.option_text}</span>
                {isSelected && (
                  <FaCheckCircle className={styles.optionCheck} />
                )}
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <div className={styles.navigationSection}>
          {current > 0 && (
            <button
              className={styles.backButton}
              onClick={() => setCurrent(current - 1)}
            >
              <FaArrowLeft />
              <span>Orqaga</span>
            </button>
          )}
          <button
            className={styles.nextButton}
            disabled={!answers[question.id] || submitAnswerMutation.isPending}
            onClick={next}
          >
            <span>
              {current === quiz.questions.length - 1 ? 'Yakunlash' : 'Keyingi'}
            </span>
            {current < quiz.questions.length - 1 && <FaArrowRight />}
          </button>
        </div>
      </div>
    </div>
  );
}

// ======================
// HELPER
// ======================
function formatTime(sec) {
  if (sec === null || sec === undefined || isNaN(sec)) {
    return '0:00';
  }
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
