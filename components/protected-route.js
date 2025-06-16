"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../app/context/auth-context";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, isAuthenticated, isInitialized, isLoading } = useAuth();
  const router = useRouter();

  if (!isInitialized || isLoading) {
    return null;
  }

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    } else if (
      allowedRoles.length > 0 &&
      (!user || !allowedRoles.includes(user.role))
    ) {
      router.push("/unauthorized");
    }
  }, [isInitialized, isAuthenticated, user, router, allowedRoles]);

  if (!isAuthenticated) {
    return null;
  }
  if (allowedRoles.length > 0 && (!user || !allowedRoles.includes(user.role))) {
    return null;
  }

  return children;
}