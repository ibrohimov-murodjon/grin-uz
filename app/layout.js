"use client";
import { ThemeProvider,} from "@/app/context/ThemeСontext/theme";
import { React} from "react";
import { usePathname } from "next/navigation";
import { ProfileProvider } from "@/app/context/ProfileContext";
import Column from "@/components/column";
import './globals.css'
import Header from "@/components/header/header";

export default function Layout({ children }) {
  const pathname = usePathname();

  return (
  <html lang="en">
    <head >
      <title>Grin</title>
    </head>
    <body>
    <ThemeProvider>        
    <ProfileProvider>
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
      </ProfileProvider>
      </ThemeProvider>
      </body>
  </html>  
  );
}
