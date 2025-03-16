// app/layout.js
import './globals.css';
import Profile from '../components/Profile/profile';
import { ProfileProvider } from './context/ProfileContext';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>My Project</title>
      </head>
      <body>
        <ProfileProvider>
          <header
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            padding: '1rem',
            backgroundColor: '#f5f5f5',
          }}
        >
          <Profile name="Kelvin Klein" imageUrl="../../public/Guy.jpg" />
        </header>
        <main>{children}</main>
        </ProfileProvider>
      </body>
    </html>
  );
}
