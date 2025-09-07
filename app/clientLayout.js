"use client";
import "./lib/i18n";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/app/context/ThemeСontext/theme";
import { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { ProfileProvider } from "@/app/context/ProfileContext";
import { AuthProvider } from "./context/auth-context";
import RouteGuard from "../components/route-guard";
import Column from "@/components/column";
import "./globals.css";
import Header from "@/components/header/header";
import I18nProvider from "./context/i18-provider";
import LoadingSpinner from "@/components/loader/LoadingSpinner";

function ClientLayout({ children }) {
  const pathname = usePathname();
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouteGuard>
          <I18nProvider>
            <ThemeProvider>
              <ProfileProvider>
                <Suspense
                  fallback={
                    <LoadingSpinner
                      size={60}
                      color="#3b82f6"
                      message="Yuklanmoqda..."
                    />
                  }
                >
                  <div className="body">
                    <div className="aside">
                      {pathname !== "/login" && <Column />}
                    </div>
                    <div className="content">
                      {pathname !== "/login" && <Header />}
                      {children}
                    </div>
                  </div>
                </Suspense>
              </ProfileProvider>
            </ThemeProvider>
          </I18nProvider>
        </RouteGuard>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default ClientLayout;
