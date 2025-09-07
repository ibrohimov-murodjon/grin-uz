"use client";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getAllCourses, getCoursesOfStudent } from "../../api/courses";
import CourseDetails from "@/components/courseDetails/CourseDetails";
import slugify from "@/utils/slugify";
import LoadingSpinner from "@/components/loader/LoadingSpinner";

export default function CoursePage() {
  const { slug } = useParams();
  const {
    data: coursesData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCoursesOfStudent,
  });

  if (isLoading) return  <LoadingSpinner size={60} color="#3b82f6" message="Yuklanmoqda..." />;
  if (error) return <div>Error loading course</div>;

  const courses = coursesData?.data || [];
  const course = courses.find((c) => slugify(c.title) === slug);

  if (!course) return <div>Course not found</div>;

  return <CourseDetails courseId={course?.id} />;
}
