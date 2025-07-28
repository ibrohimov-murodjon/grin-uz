"use client";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getAllCourses, getCoursesOfStudent } from "../../api/courses";
import CourseDetails from "@/components/courseDetails/CourseDetails";
import slugify from "@/utils/slugify";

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

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading course</div>;

  const courses = coursesData?.data || [];
  const course = courses.find((c) => slugify(c.title) === slug);

  if (!course) return <div>Course not found</div>;

  return <CourseDetails courseId={course?.id} />;
}
