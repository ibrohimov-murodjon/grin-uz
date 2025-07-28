"use client";
import React from "react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/auth-context";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import styles from "../../styles/Dashboard.module.css";
import Link from "next/link";
import Image from "next/image";
import beginner from "../../public/beginner.png";
import copy from "../../public/copy.svg";
import copy2 from "../../public/copy2.svg";
import time from "../../public/time.svg";
import time2 from "../../public/time2.svg";
import thumb from "../../public/thumb.svg";
import thumb2 from "../../public/thumb2.svg";
import person from "../../public/person.svg";
import book from "../../public/book.jpg";
import kid from "../../public/kid.jpg";
import arrow from "../../public/arrow.svg";
import { useTheme } from "../context/ThemeСontext/theme";
import { useTranslation } from "react-i18next";
import { getCoursesOfStudent } from "../api/courses";
import slugify from "@/utils/slugify";

export default function Dashboard() {
  const { user, isAuthenticated, isInitialized, logout } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const { moon } = useTheme();
  const { t } = useTranslation();

  const isAdmin = user?.role === "admin";
  const queryKey = isAdmin ? ["allCourses"] : ["studentCourses"];

  const {
    data: coursesData,
    isLoading: coursesLoading,
    error: coursesError,
    refetch: refetchCourses,
  } = useQuery({
    queryKey,
    queryFn: getCoursesOfStudent,
    enabled: isAuthenticated,
    retry: 2,
    staleTime: 5 * 60 * 1000,
  });
  console.log(coursesData, "dashboard courses");
  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      router.push("/login");
    }
  }, [isInitialized, isAuthenticated, router]);

  if (!isInitialized) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const renderTextWithLineBreaks = (text) => {
    return text.split("\n").map((aboutPage, index) => (
      <React.Fragment key={index}>
        {aboutPage}
        <br />
      </React.Fragment>
    ));
  };

  useEffect(() => {
    const updateValues = () => {
      const storedName = localStorage.getItem("name") || "";

      setName(storedName);
    };

    updateValues();

    const handleStorageChange = (e) => {
      if (e.key === "name") {
        updateValues();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const courses = coursesData?.data || [];

  return (
    <div className={styles.container}>
      <div className={styles.dashboard}>
        <div className={styles.meet}>
          <div className={styles.text}>
            <h1>
              {t("dashboard.title")}, {user?.fullname}!
            </h1>
            <p>{renderTextWithLineBreaks(t("dashboard.paragraph"))}</p>
          </div>
        </div>
        <div className={styles.courses}>
          <p>{t("dashboard.courses")}</p>
          <Link href={"/courses"} className={styles.allBtn}>
            <Image alt="arrow" src={arrow}></Image>
            <p>{t("dashboard.showBtn")}</p>
          </Link>
        </div>
        <div className={styles.cards}>
          {courses.map((course, idx) => (
            <div
              className={styles.card}
              key={idx}
              onClick={() => router.push(`/course/${slugify(course.title)}`)}
            >
              <Image
                alt="beginner"
                className={styles.cardImg}
                src={`https://api.grin.uz/${course?.poster?.url}`}
                width={300}
                height={300}
              ></Image>
              <div className={styles.buttons}>
                <div className={styles.lessons}>
                  <Image alt="copy" src={moon ? copy2 : copy}></Image>
                  <p>{course.videoLessonCount} Lesson</p>
                </div>
                <div className={styles.time}>
                  <Image alt="time" src={moon ? time2 : time}></Image>
                  <p>{course?.duration}</p>
                </div>
                <div className={styles.level}>
                  <Image alt="thumb" src={moon ? thumb2 : thumb}></Image>
                  <p>Beginner</p>
                </div>
              </div>
              <div className={styles.title}>
                <p>{course?.title}</p>
              </div>
              {/* <div className={styles.person}>
                <Image alt="person" src={person}></Image>
                <p>Mr Samira</p>
              </div> */}
              <div>
                <p>{course?.description}</p>
              </div>
              <div className={styles.cardBtn} style={{ cursor: "pointer" }}>
                {t("dashboard.joinBtn")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
