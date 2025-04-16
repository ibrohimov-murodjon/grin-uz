"use client";
import './lib/i18n'
import { appWithTranslation } from 'next-i18next';
import { ThemeProvider,} from "@/app/context/ThemeСontext/theme";
import { React, Suspense} from "react";
import { usePathname } from "next/navigation";
import { ProfileProvider } from "@/app/context/ProfileContext";
import Column from "@/components/column";
import './globals.css'
import Header from "@/components/header/header";
import I18nProvider from './context/i18-provider';
import Image from 'next/image';
import loading from '../public/loading.gif'

function Layout({ children }) {
  const pathname = usePathname();

  return (
  <html lang="en">
    <head >
      <title>Grin</title>
    </head>
    <body>
      <I18nProvider>
    <ThemeProvider>        
    <ProfileProvider>
    <Suspense fallback={<div>Loading...</div>}>
        <div className='body'>
        <div className='aside'>
    {pathname !== '/login' && (
      <Column/>
    )}
      </div>
      <div className='content'>
      {pathname !== '/login' && (
          <Header/>
        )}
        {children}
    </div>
      </div>
      </Suspense>
      </ProfileProvider>
      </ThemeProvider>
      </I18nProvider>
      </body>
  </html>  
  );
}

export default appWithTranslation(Layout)