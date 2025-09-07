"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import styles from "../../styles/Beginner.module.css";
import Image from "next/image";
import copy from "../../public/copy.svg";
import time from "../../public/time.svg";
import thumb from "../../public/thumb.svg";
import playIcon from "../../public/play-icon.svg";
import arrowDown from "../../public/arrow-down.svg";
import { getCourseById } from "@/app/api/courses";
import KinescopePlayer from "@kinescope/react-kinescope-player";
import LoadingSpinner from "../loader/LoadingSpinner";

export default function CourseDetails({ courseId }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["course", courseId],
    queryFn: () => getCourseById(courseId).then((res) => res.data),
    enabled: !!courseId,
  });

  const [currentLesson, setCurrentLesson] = useState(0);
  const [openModules, setOpenModules] = useState({});
  if (isLoading)
    return (
      <LoadingSpinner size={60} color="#3b82f6" message="Yuklanmoqda..." />
    );
  if (error || !data) return <div>Course not found</div>;

  // Flatten all lessons from all modules
  const lessons = data.modules?.flatMap((module) => module.lessons) || [];

  const getLessonVideoId = (lesson) => {
    if (!lesson) return "";
    if (
      lesson.src &&
      typeof lesson.src.external_id === "string" &&
      lesson.src.external_id
    ) {
      return lesson.src.external_id;
    }
    if (typeof lesson.external_id === "string" && lesson.external_id) {
      return lesson.external_id;
    }
    return "";
  };

  const currentLessonVideoId = getLessonVideoId(lessons[currentLesson]);

  const handleNext = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
    }
  };

  const handlePrev = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1);
    }
  };

  const handleToggleModule = (moduleId) => {
    setOpenModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const parseDuration = (durationStr) => {
    if (!durationStr) return 0;
    const [min, sec] = durationStr.split(":").map(Number);
    return min * 60 + sec;
  };

  const getModuleDuration = (lessons) => {
    const totalSeconds = lessons.reduce((acc, lesson) => {
      return acc + parseDuration(lesson.duration);
    }, 0);
    return Math.round(totalSeconds / 60);
  };

  console.log(data, "course");

  return (
    <div className={styles.BeginnerCourse}>
      <div className={styles.container}>
        <div className={styles.info}>
          <h1>{data.title}</h1>
          <div className={styles.buttons}>
            <div className={styles.infoBanners}>
              <Image alt="copy" src={copy} />
              <p>
                {lessons.length} Lesson{lessons.length !== 1 ? "s" : ""}
              </p>
            </div>
            <div className={styles.infoBanners}>
              <Image alt="time" src={time} />
              <p>{data.duration || "N/A"}</p>
            </div>
            <div className={styles.infoBanners}>
              <Image alt="thumb" src={thumb} />
              <p>{data.level || "N/A"}</p>
            </div>
          </div>
        </div>
        <div className={styles.video}>
          {lessons.length > 0 && currentLessonVideoId ? (
            <KinescopePlayer
              className={styles.player}
              videoId={currentLessonVideoId}
              controls
              width="100%"
              height="100%"
            />
          ) : (
            <div>No lessons available</div>
          )}
          <div className={styles.steps}>
            <button
              className={styles.stepOne}
              onClick={handlePrev}
              disabled={currentLesson === 0}
            >
              Prev Lesson
            </button>
            <span className={styles.span}>
              {currentLesson + 1}/{lessons.length}
            </span>
            <button
              className={styles.step}
              onClick={handleNext}
              disabled={currentLesson === lessons.length - 1}
            >
              Next Step
            </button>
          </div>
        </div>
        <div className={styles.section}>
          <h2>Course materials</h2>
          <p>
            {data.modules?.length || 0} modules - {lessons.length} lessons
          </p>
          <div className={styles.sections}>
            {[...(data.modules || [])].reverse().map((module) => (
              <div key={module.id} className={styles.lessonContainer}>
                <div
                  className={styles.getting}
                  onClick={() => handleToggleModule(module.id)}
                >
                  <div className={styles.moduleInfo}>
                    <div
                      className={styles.playIcon}
                      style={{ cursor: "pointer" }}
                    >
                      <Image alt="thumb" src={playIcon} />
                      <a>{module.title}</a>
                    </div>
                    <span>
                      {module.lessons?.length || 0} lesson
                      {module.lessons?.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className={styles.videoDuration}>
                    <span>{getModuleDuration(module.lessons)} min</span>
                    <Image
                      className={styles.arrow}
                      width={16}
                      alt="arrow"
                      src={arrowDown}
                      style={{
                        transform: openModules[module.id]
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                        transition: "transform 0.2s",
                        cursor: "pointer",
                      }}
                    />
                  </div>
                </div>
                {openModules[module.id] && (
                  <div className={styles.moduleLessons}>
                    {module.lessons?.map((lesson) => {
                      const lessonIndex = lessons.findIndex(
                        (l) => l.id === lesson.id
                      );
                      return (
                        <div
                          key={lesson.id}
                          className={`${styles.lessonItem} ${
                            currentLesson === lessonIndex
                              ? styles.activeLesson
                              : ""
                          }`}
                          onClick={() => setCurrentLesson(lessonIndex)}
                        >
                          <div className={styles.lessonInfo}>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="#BFC0C4"
                              stroke="#BFC0C4"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-play-icon lucide-play"
                            >
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                            <span className={styles.lessonTitle}>
                              {lesson.title}
                            </span>
                          </div>
                          <div className={styles.lessonInfo}>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#BFC0C4"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-monitor-play-icon lucide-monitor-play"
                            >
                              <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
                              <path d="M12 17v4" />
                              <path d="M8 21h8" />
                              <rect x="2" y="3" width="20" height="14" rx="2" />
                            </svg>
                            <span>{lesson.duration}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                <div
                  style={{
                    width: "100%",
                    height: "1px",
                    backgroundColor: "#ccc",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
