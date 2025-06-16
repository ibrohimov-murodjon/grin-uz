"use client";
import { useState, useEffect, useRef } from "react";
import { useProfile } from "../../app/context/ProfileContext";
import Image from "next/image";
import styles from "../../styles/profile.module.css";
import Link from "next/link";
import settings from "../../public/settings.svg";
import settings2 from "../../public/settings2.svg";
import exit from "../../public/exit.svg";
import exit2 from "../../public/exit2.svg";
import { useTheme } from "@/app/context/ThemeСontext/theme";
import { useAuth } from "@/app/context/auth-context";

export default function Profile() {
  const { user, logout } = useAuth();
  const { profileImage } = useProfile();
  const [name, setName] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { currentTheme, imgColor } = useTheme(false);

  useEffect(() => {
    // Доступ к localStorage только на клиентской стороне
    if (typeof window !== "undefined") {
      setName(localStorage.getItem("name"));
    }
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // This function only closes the dropdown, no logout
  const closeDropdown = () => {
    setIsOpen(false);
  };

  // Separate function specifically for logout
  const handleLogout = (e) => {
    e.preventDefault(); // Prevent the Link navigation
    console.log("🚪 User clicked logout button");
    closeDropdown(); // Close the dropdown first
    logout(); // Then logout
  };

  // Handle clicking on settings link
  const handleSettingsClick = () => {
    closeDropdown(); // Just close the dropdown, no logout
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDropdown(); // Only close dropdown, no logout
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  console.log("👤 Current user:", user);

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      <div onClick={toggleDropdown} className={styles.profile}>
        <Image
          src={profileImage || "/placeholder.svg"}
          alt="Profile"
          width={40}
          height={40}
          className={styles.avatar}
        />
        <span className={styles.userName}>{user?.fullname}</span>
      </div>
      {isOpen && (
        <div className={styles.dropdownContent}>
          <Link
            onClick={handleSettingsClick}
            className={styles.dropDownElement}
            href={"/settings"}
          >
            <Image
              className={styles.dropdownImg}
              src={imgColor ? settings2 : settings}
              alt="settings"
            />
            Profile
          </Link>
          {/* Use a button for logout instead of Link to prevent navigation */}
          <button
            onClick={handleLogout}
            className={styles.dropDownElement}
            style={{
              border: "none",
              width: "100%",
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <Image
              className={styles.dropdownImg}
              src={imgColor ? exit2 : exit}
              alt="door"
            />
            Log Out
          </button>
        </div>
      )}
    </div>
  );
}
