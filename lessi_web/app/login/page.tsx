'use client';
import { useState, CSSProperties, useEffect } from 'react';
import { FaFacebookF, FaGoogle, FaApple } from 'react-icons/fa';

export default function LoginPage() {
  const [isActive, setIsActive] = useState(false);
  const [lang, setLang] = useState<'en' | 'ua'>('en');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const baseStyles = isMobile ? mobileStyles : styles;

  const t = {
    en: {
      createAccount: 'Create Account',
      orRegister: 'or use your email for registration',
      name: 'Name',
      email: 'Email',
      password: 'Password',
      signUp: 'Sign Up',
      signIn: 'Sign In',
      orLogin: 'or use your email password',
      forgot: 'Forgot your password?',
      welcomeBack: 'Welcome Back!',
      enterDetails: 'Enter your personal details to use all site features',
      hello: 'Hello, Friend!',
      registerDetails:
        'Register with your personal details to use all site features',
    },
    ua: {
      createAccount: 'Створити акаунт',
      orRegister: 'або використай email для реєстрації',
      name: 'Імʼя',
      email: 'Електронна пошта',
      password: 'Пароль',
      signUp: 'Зареєструватись',
      signIn: 'Увійти',
      orLogin: 'або увійди за допомогою email',
      forgot: 'Забули пароль?',
      welcomeBack: 'З поверненням!',
      enterDetails:
        'Введіть свої дані, щоб користуватись усіма функціями сайту',
      hello: 'Привіт, друже!',
      registerDetails: 'Зареєструйся, щоб користуватись усіма функціями сайту',
    },
  };

  return (
    <div style={styles.screen}>
      <div
        style={{
          ...styles.container,
          ...(isActive ? styles.containerActive : {}),
        }}
      >
        {/* Language Switcher */}
        <div style={styles.languageSwitcher}>
          <button
            style={styles.langButton}
            onClick={() => setLang(lang === 'en' ? 'ua' : 'en')}
          >
            {lang === 'en' ? '🇬🇧 EN' : '🇺🇦 UA'}
          </button>
        </div>
        {/* Sign Up */}
        <div
          style={{
            ...styles.formContainer,
            ...(isActive ? styles.signUpActive : styles.signUpHidden),
          }}
        >
          <h1 style={styles.title}>{t[lang].createAccount}</h1>
          <div style={styles.socialIcons}>
            <SocialIcon icon={<FaFacebookF />} />
            <SocialIcon icon={<FaGoogle />} />
            <SocialIcon icon={<FaApple />} />
          </div>
          <span style={styles.smallText}>{t[lang].orRegister}</span>
          <input style={styles.input} placeholder={t[lang].name} />
          <input
            style={styles.input}
            placeholder={t[lang].email}
            type="email"
          />
          <input
            style={styles.input}
            placeholder={t[lang].password}
            type="password"
          />
          <button style={styles.button}>{t[lang].signUp}</button>
        </div>

        {/* Sign In */}
        <div
          style={{
            ...styles.formContainer,
            ...(isActive ? styles.signInHidden : styles.signInActive),
          }}
        >
          <h1 style={styles.title}>{t[lang].signIn}</h1>
          <div style={styles.socialIcons}>
            <SocialIcon icon={<FaFacebookF />} />
            <SocialIcon icon={<FaGoogle />} />
            <SocialIcon icon={<FaApple />} />
          </div>
          <span style={styles.smallText}>{t[lang].orLogin}</span>
          <input
            style={styles.input}
            placeholder={t[lang].email}
            type="email"
          />
          <input
            style={styles.input}
            placeholder={t[lang].password}
            type="password"
          />
          <a href="#" style={styles.link}>
            {t[lang].forgot}
          </a>
          <button style={styles.button}>{t[lang].signIn}</button>
        </div>

        {/* Toggle Panel */}
        <div
          style={{
            ...styles.toggleContainer,
            ...(isActive ? styles.toggleActive : {}),
          }}
        >
          <div
            style={{
              ...styles.toggle,
              ...(isActive ? styles.toggleShifted : {}),
            }}
          >
            {/* Left */}
            <div
              style={{
                ...styles.togglePanel,
                ...styles.toggleLeft,
                ...(isActive ? styles.toggleLeftActive : {}),
              }}
            >
              <h1 style={styles.toggleTitle}>{t[lang].welcomeBack}</h1>
              <p style={styles.toggleText}>{t[lang].enterDetails}</p>
              <button
                style={styles.toggleButton}
                onClick={() => setIsActive(false)}
              >
                {t[lang].signIn}
              </button>
            </div>

            {/* Right */}
            <div
              style={{
                ...styles.togglePanel,
                ...styles.toggleRight,
                ...(isActive ? styles.toggleRightActive : {}),
              }}
            >
              <h1 style={styles.toggleTitle}>{t[lang].hello}</h1>
              <p style={styles.toggleText}>{t[lang].registerDetails}</p>
              <button
                style={styles.toggleButton}
                onClick={() => setIsActive(true)}
              >
                {t[lang].signUp}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        width: 40,
        height: 40,
        margin: '0 5px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#333',
      }}
    >
      {icon}
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  screen: {
    background: 'linear-gradient(to right, #1e293b, #475569)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    fontFamily: 'Montserrat, sans-serif',
    position: 'relative',
  },
  languageSwitcher: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 2000,
  },
  langButton: {
    backgroundColor: '#10AAD5',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    padding: '6px 10px',
    fontSize: 13,
    cursor: 'pointer',
    fontWeight: 600,
  },
  container: {
    backgroundColor: '#f8fafc',
    borderRadius: 30,
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    position: 'relative',
    overflow: 'hidden',
    width: 768,
    maxWidth: '100%',
    minHeight: 480,
    transition: 'all 0.6s ease-in-out',
  },
  containerActive: {},
  formContainer: {
    position: 'absolute',
    top: 0,
    height: '100%',
    width: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 40px',
    transition: 'all 0.6s ease-in-out',
  },
  signInActive: { left: 0, opacity: 1, zIndex: 2 },
  signInHidden: { transform: 'translateX(100%)', opacity: 0, zIndex: 1 },
  signUpHidden: { opacity: 0, zIndex: 1, left: 0 },
  signUpActive: { transform: 'translateX(100%)', opacity: 1, zIndex: 5 },
  title: { fontSize: 28, fontWeight: 700, color: '#0f172a' },
  smallText: { fontSize: 12, color: '#64748b', marginBottom: 8 },
  input: {
    backgroundColor: '#e2e8f0',
    border: 'none',
    margin: '8px 0',
    padding: '10px 15px',
    fontSize: 13,
    borderRadius: 8,
    width: '100%',
    outline: 'none',
    color: '#000',
  },
  link: {
    color: '#334155',
    fontSize: 13,
    margin: '10px 0',
    textDecoration: 'none',
  },
  button: {
    backgroundColor: '#0d9488',
    color: '#fff',
    fontSize: 12,
    padding: '10px 45px',
    border: 'none',
    borderRadius: 8,
    fontWeight: 600,
    textTransform: 'uppercase',
    marginTop: 10,
    cursor: 'pointer',
  },
  socialIcons: { display: 'flex', margin: '20px 0' },
  toggleContainer: {
    position: 'absolute',
    top: 0,
    left: '50%',
    width: '50%',
    height: '100%',
    overflow: 'hidden',
    transition: 'all 0.6s ease-in-out',
    borderRadius: '150px 0 0 100px',
    zIndex: 1000,
  },
  toggleActive: {
    transform: 'translateX(-100%)',
    borderRadius: '0 150px 100px 0',
  },
  toggle: {
    background: 'linear-gradient(to right, #0ea5e9, #14b8a6)',
    color: '#fff',
    position: 'relative',
    left: '-100%',
    width: '200%',
    height: '100%',
    transition: 'all 0.6s ease-in-out',
    display: 'flex',
  },
  toggleShifted: { transform: 'translateX(50%)' },
  togglePanel: {
    width: '50%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    padding: '0 30px',
    textAlign: 'center',
    transition: 'all 0.6s ease-in-out',
  },
  toggleLeft: { transform: 'translateX(-200%)' },
  toggleLeftActive: { transform: 'translateX(0)' },
  toggleRight: { right: 0 },
  toggleRightActive: { transform: 'translateX(200%)' },
  toggleTitle: { fontSize: 26, fontWeight: 700, marginBottom: 10 },
  toggleText: { fontSize: 14, marginBottom: 20, color: '#f1f5f9' },
  toggleButton: {
    backgroundColor: 'transparent',
    border: '1px solid #fff',
    color: '#fff',
    padding: '10px 45px',
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 600,
    textTransform: 'uppercase',
    cursor: 'pointer',
  },
};

const mobileStyles: Record<string, CSSProperties> = {
  ...styles,
  container: {
    ...styles.container,
    flexDirection: 'column',
    width: '90%',
    minHeight: 'auto',
    padding: 20,
  },
  formContainer: {
    ...styles.formContainer,
    position: 'relative',
    width: '100%',
    transform: 'none',
    opacity: 1,
    zIndex: 2,
    padding: '20px 10px',
  },
  toggleContainer: {
    ...styles.toggleContainer,
    position: 'relative',
    width: '100%',
    height: 'auto',
    left: 0,
    transform: 'none',
    borderRadius: 20,
    marginTop: 20,
  },
  toggle: {
    ...styles.toggle,
    flexDirection: 'column',
    width: '100%',
    left: 0,
  },
  togglePanel: {
    ...styles.togglePanel,
    width: '100%',
    padding: '10px 20px',
  },
  title: { ...styles.title, fontSize: 22 },
  input: { ...styles.input, fontSize: 14, padding: '12px 16px' },
  button: { ...styles.button, width: '100%', padding: '12px 0' },
};
