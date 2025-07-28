"use client";
import styles from "../../styles/courses.module.css";
import beginner from "../../public/courses/beginner.jpg";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { getAllCourses, getCoursesOfStudent } from "../api/courses";
import Image from "next/image";
import { useRouter } from "next/navigation";
import slugify from "@/utils/slugify";
import { useAuth } from "../context/auth-context";

export default function Courses() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();

  const isAdmin = user?.role === "admin";
  const queryKey = isAdmin ? ["allCourses"] : ["studentCourses"];
  const queryFn = isAdmin ? getCoursesOfStudent : getAllCourses;

  const {
    data: allCourses,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey,
    queryFn,
    retry: 2,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    refetchOnWindowFocus: false, // Don't refetch when window gains focus
  });

  const courses = allCourses?.data || [];
  console.log(courses, "all courses");

  return (
    <div className={styles.courses}>
      <div className={styles.container}>
        <h1>{t("courses.title")}</h1>
        <div className={styles.cardsContainer}>
          {courses.map((course, idx) => (
            <div
              key={idx}
              className={styles.card}
              onClick={() => router.push(`/course/${slugify(course.title)}`)}
              style={{ cursor: "pointer" }}
            >
              <Image
                className={styles.image}
                src={`https://api.grin.uz/${course?.poster?.url}`}
                alt={course.title}
                width={116}
                height={106}
                loading="eager"
              />
              <div className={styles.x}>
                <h2>{course.title}</h2>
                <p>{course.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
