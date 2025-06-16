"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "../api/users";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false); // Changed to false initially
  const [error, setError] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      try {
        const token = localStorage.getItem("token");
        const savedUserData = localStorage.getItem("user");

        console.log(
          "Checking auth - Token exists:",
          !!token,
          "User data exists:",
          !!savedUserData
        );

        if (token && savedUserData) {
          try {
            const savedUser = JSON.parse(savedUserData);
            console.log(
              "Setting user from localStorage:",
              savedUser.fullname || savedUser.id
            );

            setUser(savedUser);
          } catch (parseError) {
            console.error("Error parsing saved user data:", parseError);
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setUser(null);
          }
        } else {
          console.log("No token or user data found in localStorage");
          setUser(null);
        }
      } catch (err) {
        console.error("Error checking authentication:", err);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
      } finally {
        setIsInitialized(true);
        console.log("Auth initialization completed");
      }
    };

    checkAuth();
  }, []);

  const login = async (phonenumber, password) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await loginUser({
        phonenumber,
        password,
      });

      const { token, data } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(data));

      setUser(data);
      setIsLoading(false);

      console.log("Login successful, user set:", data.fullname || data.id);

      router.push("/dashboard");

      return response.data;
    } catch (err) {
      setIsLoading(false);

      if (err.response) {
        const errorMessage = err.response.data.message || "Invalid credentials";
        setError(errorMessage);
      } else if (err.request) {
        setError(
          "No response from server. Please check your internet connection."
        );
      } else {
        setError("An error occurred. Please try again.");
      }

      throw err;
    }
  };

  const logout = () => {
    console.log("Logging out user");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    router.push("/login");
  };

  const isAuthenticated = !!user;

  useEffect(() => {
    console.log("Auth state:", {
      hasUser: !!user,
      isAuthenticated,
      isInitialized,
      isLoading,
      userName: user?.fullname || user?.id || "none",
    });
  }, [user, isAuthenticated, isInitialized, isLoading]);

  const value = {
    user,
    isLoading,
    error,
    isInitialized,
    isAuthenticated,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
