"use client";
import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "../app/context/auth-context";

const PUBLIC_ROUTES = ["/login"];

export default function RouteGuard({ children }) {
  const { isAuthenticated, isInitialized, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const previousAuthState = useRef(isAuthenticated);
  const isNavigating = useRef(false);

  useEffect(() => {
    // console.log("RouteGuard check:", {
    //   pathname,
    //   isAuthenticated,
    //   isInitialized,
    //   isLoading,
    //   previousAuthState: previousAuthState.current,
    // });

    if (!isInitialized) {
      console.log("Still initializing, waiting...");
      return;
    }

    if (isNavigating.current) {
      console.log("Navigation in progress, skipping redirect check");
      return;
    }

    const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

    if (!isAuthenticated && !isPublicRoute && !isLoading) {
      console.log("User not authenticated, redirecting to login");
      isNavigating.current = true;
      router.push("/login");
      setTimeout(() => {
        isNavigating.current = false;
      }, 1000);
    } else if (isAuthenticated && pathname === "/login" && !isLoading) {
      console.log(
        "User authenticated but on login page, redirecting to dashboard"
      );
      isNavigating.current = true;
      router.push("/dashboard");
      setTimeout(() => {
        isNavigating.current = false;
      }, 1000);
    } else {
      console.log("Route access allowed");
    }

    previousAuthState.current = isAuthenticated;
  }, [isAuthenticated, isInitialized, isLoading, pathname, router]);

  if (!isInitialized) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "18px",
        }}
      >
        Loading...
      </div>
    );
  }

  // Allow access if user is authenticated or on public route
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
  if (isAuthenticated || isPublicRoute) {
    return children;
  }

  // Show loading for unauthenticated users on protected routes
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "18px",
      }}
    >
      Checking authentication...
    </div>
  );
}
