'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/auth-context';
import LoadingSpinner from './loader/LoadingSpinner';

// Public routes: login talab qilinmaydi (prefix bilan kelgan dynamic routelar ham ruxsat)
const PUBLIC_ROUTES = ['/', '/courses', '/course', '/login'];

export default function RouteGuard({ children }) {
  const { isAuthenticated, isInitialized, isLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + '/'),
  );

  useEffect(() => {
    if (!isInitialized || isLoading) return;

    // ❗ faqat protected route bo‘lsa login so‘raymiz
    if (!isAuthenticated && !isPublicRoute) {
      router.replace('/login');
    }
  }, [isAuthenticated, isInitialized, isLoading, pathname]);

  if (!isInitialized || isLoading) {
    return <LoadingSpinner message='Checking session...' />;
  }

  // ❗ public route bo‘lsa — har doim ruxsat
  if (isPublicRoute) {
    return children;
  }

  // ❗ protected route + login yo‘q
  if (!isAuthenticated) {
    return <LoadingSpinner message='Redirecting to login...' />;
  }

  return children;
}
