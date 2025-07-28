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

export default function CourseDetails({ courseId }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["course", courseId],
    queryFn: () => getCourseById(courseId).then((res) => res.data),
    enabled: !!courseId,
  });

  const [currentLesson, setCurrentLesson] = useState(0);

  if (isLoading) return <div>Loading...</div>;
  if (error || !data) return <div>Course not found</div>;

  // Flatten all lessons from all modules
  const lessons = data.modules?.flatMap((module) => module.lessons) || [];

  // ...existing code...
  const getLessonVideoId = (lesson) => {
    if (!lesson) return "";
    // Try to get external_id from lesson.src
    if (
      lesson.src &&
      typeof lesson.src.external_id === "string" &&
      lesson.src.external_id
    ) {
      return lesson.src.external_id;
    }
    // Fallback: check if external_id is directly on lesson
    if (typeof lesson.external_id === "string" && lesson.external_id) {
      return lesson.external_id;
    }
    return "";
  };
  // ...existing code...

  const currentLessonVideoId = getLessonVideoId(lessons[currentLesson]);
  console.log(lessons);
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
              {/* You can sum durations here if needed */}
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
              videoId={"7764cdca-04aa-443a-99c4-1b351902b5bf"}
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
            {data.modules?.map((module) => (
              <div key={module.id} className={styles.lessonContainer}>
                <div className={styles.getting}>
                  <div className={styles.moduleInfo}>
                    <div className={styles.playIcon}>
                      <Image alt="thumb" src={playIcon} />
                      <a href="#">{module.title}</a>
                    </div>
                    <span>
                      {module.lessons?.length || 0} lesson
                      {module.lessons?.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <Image
                    className={styles.arrow}
                    width={16}
                    alt="arrow"
                    src={arrowDown}
                  />
                </div>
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
