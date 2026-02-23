'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../../styles/Login.module.css';
import Image from 'next/image';
import logo from '../../public/logo.png';
import { useAuth } from '../context/auth-context';

export default function Login() {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [codeError, setCodeError] = useState('');
  const { login, isLoading, error, isAuthenticated } = useAuth();
  const router = useRouter();

  const getErrorMessage = (backendError) => {
    const errorMap = {
      phonenumber_or_password_invalid: "Hisob ma'lumotlari noto'g'ri",
      phone_number_required: 'Telefon raqam kiritish shart',
      password_required: 'Parol kiritish shart',
      network_error: 'Tarmoq xatosi',
      server_error: 'Server xatosi',
    };

    return errorMap[backendError] || backendError;
  };

  function handleChange(e, index) {
    const value = e.target.value.replace(/\D/, '');
    if (!value) return;

    const next = [...code];
    next[index] = value;
    setCode(next);

    if (index < 5) {
      e.target.nextSibling?.focus();
    }
  }

  function handleKeyDown(e, index) {
    if (e.key !== 'Backspace') return;

    e.preventDefault();

    const next = [...code];

    if (next[index]) {
      next[index] = '';
      setCode(next);
    } else if (index > 0) {
      next[index - 1] = '';
      setCode(next);
      e.target.previousSibling?.focus();
    }
  }

  function handlePaste(e) {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').slice(0, 6);

    if (!/^\d+$/.test(pasted)) return;

    setCode(pasted.split(''));
  }

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/courses');
    }
  }, [isAuthenticated, router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setCodeError('');

    const otp = code.join('');

    if (otp.length !== 6) {
      setCodeError('6 xonali kodni to‘liq kiriting');
      return;
    }

    try {
      await login({ otp: otp });
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.login}>
        <div className={styles.welcome}>
          <Image
            className={styles.logo}
            src={logo || '/placeholder.svg'}
            alt='Logo'
          />
          <h1>Kodni kiriting</h1>
          <p className={styles.notFound}>{getErrorMessage(error)}</p>
        </div>
        <form id='loginForm' className={styles.form} onSubmit={handleLogin}>
          <label className={styles.inputText}>
            <a
              href='https://t.me/zehnim_bot'
              target='_blank'
              style={{
                color: 'blue',
                fontSize: 18,
                textDecoration: 'none',
                marginRight: 5,
                cursor: 'pointer',
              }}
            >
              @zehnim_bot
            </a>
            telegram botiga kiring va 1 daqiqalik kodingizni oling
          </label>

          <div className={styles.otp}>
            {code.map((digit, i) => (
              <input
                key={i}
                value={digit}
                inputMode='numeric'
                maxLength={1}
                className={styles.otpInput}
                onChange={(e) => handleChange(e, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                onPaste={handlePaste}
              />
            ))}
          </div>

          <div className={styles.loginButton}>
            <button type='submit' disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Log in'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
