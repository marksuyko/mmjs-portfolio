import { useEffect, useRef, useState } from 'react';
import './App.css';
// Make sure your photo is at src/assets/profile.jpg (or update the extension)
import profileImg from './assets/profile.jpg';

// All 6 Cebu Educational Tour photos & Certificate imported
import tour1Img from './assets/tour1.jpg';
import tour2Img from './assets/tour2.jpg';
import tour3Img from './assets/tour3.jpg';
import tour4Img from './assets/tour4.jpg';
import tour5Img from './assets/tour5.jpg';
import tour6Img from './assets/tour6.jpg';
import certificateImg from './assets/certificate.jpg';

// Additional Captured Moments photos (tour7 - tour12)
import tour7Img from './assets/tour7.jpg';
import tour8Img from './assets/tour8.jpg';
import tour9Img from './assets/tour9.jpg';
import tour10Img from './assets/tour10.jpg';
import tour11Img from './assets/tour11.jpg';
import tour12Img from './assets/tour12.jpg';

interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
}

interface SkillItem {
  name: string;
  icon: string;
}

interface SkillCategory {
  category: string;
  items: SkillItem[];
}

interface TourStop {
  date: string;
  title: string;
  location: string;
  description: string;
  highlights: string[];
  image?: string;
}

interface GalleryPhoto {
  src: string;
  title: string;
  caption: string;
}

const TYPING_TEXT = 'I enjoy building simple websites \nand figuring out how things \nwork along the way.';

const FACEBOOK_URL =
  'https://www.facebook.com/Mark.Joshua.Suyko12?mibextid=wwXIfr&rdid=Ye38FLuPN2OgUrlc&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1E7Xm82HR4%2F%3Fmibextid%3DwwXIfr#';
const INSTAGRAM_URL =
  'https://www.instagram.com/mm.jsss?avpt=amRyYWpveG1hZWVn&utm_source=ig_contact_invite';
const GITHUB_URL = 'https://github.com/marksuyko';

const EDUC_TOUR_JOURNEY: TourStop[] = [
  {
    date: 'Stop 1 • Cebu Educ Tour',
    title: 'Mariosoft Solutions, Inc.',
    location: 'S. Osmena Street, Lapu-Lapu City',
    description:
      'Visited Mariosoft Solutions, Inc. to learn about software development workflows, real-world project delivery, and how tech teams collaborate in the industry.',
    highlights: ['Software Solutions', 'Industry Insights', 'Company Visit'],
    image: tour1Img,
  },
  {
    date: 'Stop 2 • Cebu Educ Tour',
    title: 'Cubeworks Technology Consulting and Solutions, Inc.',
    location: "Door 7, Ellen's Building, 0775 Jasmin Street, Cebu City",
    description:
      'Gained valuable exposure to technology consulting, enterprise solutions, and practical approaches to solving business challenges with modern IT.',
    highlights: ['Tech Consulting', 'IT Solutions', 'Q&A Session'],
    image: tour2Img,
  },
  {
    date: 'Stop 3 • Cebu Educ Tour',
    title: 'Rivan IT Cebu',
    location: 'V Rama Avenue, Cebu City',
    description:
      'Explored hands-on IT training and networking setups at Rivan IT Cebu, seeing firsthand the hardware and skills that power modern infrastructure.',
    highlights: ['IT Infrastructure', 'Networking', 'Hands-On Exposure'],
    image: tour3Img,
  },
  {
    date: 'Stop 4 • Cebu Educ Tour',
    title: 'Mata Technologies, Inc.',
    location: 'General Maxilom Avenue, Cebu City',
    description:
      'Discovered innovative tech projects and startup culture at Mata Technologies, Inc., gaining inspiration to keep building and improving as a developer.',
    highlights: ['Innovation Hub', 'Tech Talk', 'Startup Culture'],
    image: tour4Img,
  },
  {
    date: 'Stop 5 • Cebu Educ Tour',
    title: 'Sansan Global Development Center, Inc.',
    location: 'Archbishop Reyes Avenue, Lahug, Cebu City',
    description:
      'Experienced how a global development center operates, learning about engineering standards, teamwork, and working in an international tech environment.',
    highlights: ['Global Tech Team', 'Engineering Culture', 'Takeaways'],
    image: tour5Img,
  },
  {
    date: 'Stop 6 • Cebu Educ Tour',
    title: 'PAGASA Visayas Planetarium',
    location: 'Mactan Airport Road, Lapu-Lapu City',
    description:
      'Wrapped up our Cebu educational tour at PAGASA Visayas Planetarium, learning about weather monitoring, science, and data-driven forecasting systems.',
    highlights: ['Science & Tech', 'Weather Systems', 'Tour Wrap-Up'],
    image: tour6Img,
  },
];

const CERTIFICATE_IMAGE = certificateImg;

// Photo Storage Gallery — only tour7 to tour12 (no duplicates from Experience!)
const GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: tour7Img, title: 'Anjo World Theme Park', caption: 'Belmont One, Cebu South Road, Upper Calajo-an, Minglanilla, Cebu' },
  { src: tour8Img, title: 'Vikings Luxury Buffet - SM City Cebu', caption: '2nd Floor North Wing, SM City Cebu, Juan Luna Ave Ext, Cebu City' },
  { src: tour9Img, title: 'SOMAC Korean Buffet - SM Seaside Cebu', caption: 'Skypark, SM Seaside City Cebu, Cebu City' },
  { src: tour10Img, title: 'SM City Cebu', caption: 'Juan Luna Ave cor. Cabahug & Kaoshiung Sts, Mabolo, Cebu City' },
  { src: tour11Img, title: 'SM City Cebu', caption: 'Juan Luna Ave cor. Cabahug & Kaoshiung Sts, Mabolo, Cebu City' },
  { src: tour12Img, title: 'SM City Cebu', caption: 'Juan Luna Ave cor. Cabahug & Kaoshiung Sts, Mabolo, Cebu City' },
];

const SKILLS: SkillCategory[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: 'devicon-react-original colored' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
      { name: 'HTML5', icon: 'devicon-html5-plain colored' },
      { name: 'CSS3', icon: 'devicon-css3-plain colored' },
      { name: 'Vite', icon: 'devicon-vitejs-plain colored' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
      { name: 'Express', icon: 'devicon-express-original' },
      { name: 'MySQL', icon: 'devicon-mysql-original colored' },
      { name: 'PHP', icon: 'devicon-php-plain colored' },
      { name: 'REST APIs', icon: 'devicon-fastapi-plain colored' },
    ],
  },
  {
    category: 'Tools & Others',
    items: [
      { name: 'Git', icon: 'devicon-git-plain colored' },
      { name: 'GitHub', icon: 'devicon-github-original' },
      { name: 'VS Code', icon: 'devicon-vscode-plain colored' },
      { name: 'Figma', icon: 'devicon-figma-plain colored' },
      { name: 'Tailwind', icon: 'devicon-tailwindcss-original colored' },
    ],
  },
];

// Leave empty for now — add projects here later and they'll automatically appear in a grid!
const PROJECTS: Project[] = [];

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'gallery', label: 'Photos' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  // Active navbar indicator state + sliding measurement refs
  const [activeSection, setActiveSection] = useState<string>('home');
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  // Lightbox (click-to-expand image) state
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; subtitle?: string } | null>(null);

  // Loading screen states
  const [showLoader, setShowLoader] = useState(true);
  const [loaderExiting, setLoaderExiting] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  const [typedText, setTypedText] = useState('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Smooth exit timing for the bigger split-M animation
  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setLoaderExiting(true);
    }, 2200);

    const removeTimer = setTimeout(() => {
      setShowLoader(false);
    }, 3150);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // Smooth percentage counter synced with the loading bar
  useEffect(() => {
    const duration = 2050;
    const startTime = performance.now();
    let frameId: number;

    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(Math.round((elapsed / duration) * 100), 100);
      setLoadProgress(progress);

      if (progress < 100) {
        frameId = requestAnimationFrame(updateProgress);
      }
    };

    frameId = requestAnimationFrame(updateProgress);

    return () => cancelAnimationFrame(frameId);
  }, []);

  // Fast typing animation starts once the loader begins fading out
  useEffect(() => {
    if (!loaderExiting) return;

    let index = 0;
    const speed = 32;
    const timer = setInterval(() => {
      index += 1;
      setTypedText(TYPING_TEXT.slice(0, index));
      if (index >= TYPING_TEXT.length) {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [loaderExiting]);

  // Close lightbox with Escape key and lock background scroll
  useEffect(() => {
    if (!lightboxImage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxImage]);

  // Smooth fade-in on BOTH scroll down and scroll up
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0,
        rootMargin: '0px 0px 0px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Track which section is currently in view for the navbar indicator
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -52% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  // Update the sliding indicator position whenever activeSection or window size changes
  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = linkRefs.current[activeSection];
      const navEl = navRef.current;
      if (!activeEl || !navEl) return;

      const navRect = navEl.getBoundingClientRect();
      const linkRect = activeEl.getBoundingClientRect();

      setIndicatorStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
        opacity: 1,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection]);

  // Live animated background (interactive constellation particles)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const particleCount = Math.min(Math.floor((width * height) / 14000), 90);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 1.8 + 0.8,
    }));

    const isDark = theme === 'dark';
    const dotColor = isDark ? 'rgba(255, 255, 255, 0.7)' : 'rgba(15, 23, 42, 0.35)';
    const lineRGB = isDark ? '255, 255, 255' : '15, 23, 42';

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const opacity = (1 - dist / 130) * (isDark ? 0.22 : 0.12);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineRGB}, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 160) {
          const opacity = (1 - mDist / 160) * (isDark ? 0.4 : 0.22);
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${lineRGB}, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="portfolio-container">
      {/* Bigger Split-M Intro Loading Screen */}
      {showLoader && (
        <div className={`loader-overlay ${loaderExiting ? 'exit' : ''}`}>
          <div className="loader-logo-wrap">
            <svg
              className="m-loader-svg"
              viewBox="0 0 220 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="M Logo Loading"
            >
              <path
                className="m-half m-left"
                d="M66 156V62L106 105L93 121L78 104V142L66 156Z"
                fill="currentColor"
              />
              <path
                className="m-half m-right"
                d="M154 62V156H140V104L114 137L103 125L154 62Z"
                fill="currentColor"
              />
              <line
                className="m-slash"
                x1="50"
                y1="186"
                x2="170"
                y2="34"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="square"
              />
            </svg>
            <div className="loader-bar">
              <div className="loader-bar-fill" />
            </div>
            <span className="loader-percent">{loadProgress}%</span>
          </div>
        </div>
      )}

      {/* Lightbox Modal (Click any company photo, certificate, or gallery photo to expand) */}
      {lightboxImage && (
        <div
          className="lightbox-overlay"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
        >
          <button
            className="lightbox-close"
            onClick={() => setLightboxImage(null)}
            aria-label="Close expanded image"
          >
            ×
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxImage.src} alt={lightboxImage.title} className="lightbox-img" />
            <div className="lightbox-caption">
              <h3>{lightboxImage.title}</h3>
              {lightboxImage.subtitle && <p>{lightboxImage.subtitle}</p>}
            </div>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="bg-canvas" />

      {/* Original Clean Navbar */}
      <header className="navbar">
        <a href="#home" className="logo">MJS.</a>
        <nav className="nav-links" ref={navRef}>
          {/* Single smooth sliding underline indicator */}
          <span
            className="nav-indicator"
            style={{
              transform: `translateX(${indicatorStyle.left}px)`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.opacity,
            }}
            aria-hidden="true"
          />

          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              ref={(el) => {
                linkRefs.current[item.id] = el;
              }}
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => setActiveSection(item.id)}
            >
              {item.label}
            </a>
          ))}

          <button
            onClick={toggleTheme}
            className={`theme-switch ${theme}`}
            aria-label="Toggle dark and light mode"
            role="switch"
            aria-checked={theme === 'light'}
          >
            <span className="switch-track">
              <span className="switch-icon moon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
                </svg>
              </span>
              <span className="switch-icon sun" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4" fill="currentColor" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              </span>
              <span className="switch-thumb" />
            </span>
          </button>
        </nav>
      </header>

      <main className={`main-content ${loaderExiting ? 'entered' : ''}`}>
        <section id="home" className="hero reveal-on-scroll is-visible">
          <div className="hero-content">
            <div className="hero-text">
              <p className="hero-greeting">
                Hi, I'm <span className="gradient-name">Mark Joshua Suyko</span>
              </p>
              <h1 className="hero-typing">
                {typedText}
                <span className="typing-cursor">|</span>
              </h1>
              <p className="hero-description">
                I'm a beginner web developer who enjoys creating simple, clean websites while
                continuously learning new tools and technologies.
              </p>
              <div className="hero-buttons">
                <a href="#projects" className="btn-primary">View My Work</a>
                <a href="#contact" className="btn-secondary">Get in Touch</a>
              </div>

              {/* Social Links Matching Dark Bordered Style */}
              <div className="hero-buttons hero-socials">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  aria-label="Facebook"
                  title="Connect on Facebook"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  Facebook
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  aria-label="Instagram"
                  title="Follow on Instagram"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  Instagram
                </a>
              </div>
            </div>

            <div className="profile-wrapper">
              <div className="profile-ring">
                <div className="profile-ring-inner">
                  <img src={profileImg} alt="Mark Joshua Suyko" className="profile-photo" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Redesigned About Me Section */}
        <section id="about" className="about-section reveal-on-scroll">
          <div className="about-layout">
            <div className="about-media">
              <div className="about-photo-frame">
                <img src={profileImg} alt="Mark Joshua Suyko" className="about-photo" />
              </div>
            </div>

            <div className="about-content">
              <span className="section-eyebrow">Get to know me</span>
              <h2 className="section-title about-title">About Me</h2>

              <p className="about-bio">
                I'm <strong>Mark Joshua Suyko</strong>, a beginner web developer who enjoys
                building clean, simple websites and figuring out how things work behind the screen.
                I'm curious, consistent, and always excited to learn new tools to make every
                project better than the last.
              </p>
              <p className="about-bio">
                Right now, I'm focused on strengthening my fundamentals in frontend and backend
                development by creating small projects, experimenting with UI designs, and
                improving a little bit every day.
              </p>

              <div className="about-stats">
                <div className="about-stat">
                  <span className="stat-label">Focus</span>
                  <span className="stat-value">Web Development</span>
                </div>
                <div className="about-stat">
                  <span className="stat-label">Level</span>
                  <span className="stat-value">Beginner & Learning</span>
                </div>
                <div className="about-stat">
                  <span className="stat-label">Mindset</span>
                  <span className="stat-value">Build & Improve</span>
                </div>
              </div>

              <div className="about-socials">
                <span className="socials-label">Find me on:</span>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-link github"
                  aria-label="GitHub"
                  title="Check out my GitHub"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style={{ flexShrink: 0, display: 'block' }}>
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-link instagram"
                  aria-label="Instagram"
                  title="Follow on Instagram"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-link facebook"
                  aria-label="Facebook"
                  title="Connect on Facebook"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Experience / Cebu Educational Tour Journey Section (Click any photo to expand) */}
        <section id="experience" className="experience-section reveal-on-scroll">
          <span className="section-eyebrow">My Journey</span>
          <h2 className="section-title">Experience & Cebu Educ Tour</h2>
          <p className="section-subtitle">
            Highlights and takeaways from our 6-stop Cebu educational tour. Click any photo to
            expand and view it up close!
          </p>

          <div className="timeline">
            {EDUC_TOUR_JOURNEY.map((stop, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-dot" aria-hidden="true" />
                <div className="timeline-card">
                  <button
                    type="button"
                    className="timeline-image-box clickable-photo"
                    onClick={() =>
                      stop.image &&
                      setLightboxImage({
                        src: stop.image,
                        title: stop.title,
                        subtitle: stop.location,
                      })
                    }
                    aria-label={`Expand photo of ${stop.title}`}
                  >
                    {stop.image ? (
                      <>
                        <img src={stop.image} alt={stop.title} className="timeline-img" />
                        <span className="expand-hint" aria-hidden="true">Click to expand</span>
                      </>
                    ) : (
                      <div className="timeline-img-placeholder">
                        <span>Add Tour Photo</span>
                      </div>
                    )}
                  </button>

                  <div className="timeline-content">
                    <div className="timeline-header">
                      <span className="timeline-date">{stop.date}</span>
                      <span className="timeline-location">{stop.location}</span>
                    </div>
                    <h3>{stop.title}</h3>
                    <p>{stop.description}</p>
                    <div className="tags">
                      {stop.highlights.map((item, i) => (
                        <span key={i} className="tag">{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cebu Educational Tour Certificate Card (Click to expand) */}
          <div className="certificate-card">
            <button
              type="button"
              className="certificate-image-box clickable-photo"
              onClick={() =>
                CERTIFICATE_IMAGE &&
                setLightboxImage({
                  src: CERTIFICATE_IMAGE,
                  title: 'Certificate of Attendance — Cebu Educational Tour',
                  subtitle: 'Lapu-Lapu City & Cebu City',
                })
              }
              aria-label="Expand Certificate of Attendance"
            >
              <img
                src={CERTIFICATE_IMAGE}
                alt="Certificate of Attendance - Cebu Educational Tour"
                className="certificate-img"
              />
              <span className="expand-hint" aria-hidden="true">Click to expand</span>
            </button>
            <div className="certificate-content">
              <span className="section-eyebrow">Certification</span>
              <h3>Certificate of Attendance — Cebu Educational Tour</h3>
              <p>
                Awarded for active participation and completion of the Cebu Educational Tour,
                visiting tech companies and innovation hubs across Lapu-Lapu City and Cebu City.
              </p>
              <div className="tags">
                <span className="tag">Cebu City</span>
                <span className="tag">Lapu-Lapu City</span>
                <span className="tag">Verified Attendance</span>
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated Photo Storage Gallery Section */}
        <section id="gallery" className="gallery-section reveal-on-scroll">
          <span className="section-eyebrow">Photo Storage</span>
          <h2 className="section-title">Captured Moments</h2>
          <p className="section-subtitle">
            A growing collection of tour snapshots and memories. Click any photo to expand it full
            screen.
          </p>

          <div className="gallery-grid">
            {GALLERY_PHOTOS.map((photo, index) => (
              <button
                key={index}
                type="button"
                className="gallery-card clickable-photo"
                onClick={() =>
                  setLightboxImage({
                    src: photo.src,
                    title: photo.title,
                    subtitle: photo.caption,
                  })
                }
                aria-label={`Expand ${photo.title}`}
              >
                <img src={photo.src} alt={photo.title} className="gallery-img" />
                <div className="gallery-overlay">
                  <h3>{photo.title}</h3>
                  <span>{photo.caption}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section id="skills" className="reveal-on-scroll">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="skills-grid">
            {SKILLS.map((group, index) => (
              <div key={index} className="skill-card">
                <h3>{group.category}</h3>
                <div className="skill-list">
                  {group.items.map((skill, i) => (
                    <span key={i} className="skill-badge">
                      <i className={skill.icon} aria-hidden="true" />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="reveal-on-scroll">
          <h2 className="section-title">Selected Projects</h2>
          {PROJECTS.length > 0 ? (
            <div className="projects-grid">
              {PROJECTS.map((project, index) => (
                <div key={index} className="project-card">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tags">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <a href={project.link} className="project-link">
                    View Project →
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="projects-empty">
              <div className="projects-empty-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  <line x1="9" y1="14" x2="15" y2="14" />
                </svg>
              </div>
              <h3>No projects yet</h3>
              <p>
                I'm currently learning and working on my first projects. Check back soon to see
                what I'm building!
              </p>
            </div>
          )}
        </section>

        <section id="contact" className="reveal-on-scroll is-visible">
          <h2 className="section-title">Let's Connect</h2>
          <p className="contact-text">
            Have a project in mind or just want to say hi? Feel free to reach out on my socials
            below!
          </p>
          <div className="social-buttons">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-social github"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
                style={{ flexShrink: 0, display: 'block' }}
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-social instagram"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              Instagram
            </a>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-social facebook"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
              Facebook
            </a>

            <a href="mailto:hello@example.com" className="btn-secondary">
              Say Hello
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Mark Joshua Suyko. Built with React & Vite.</p>
      </footer>
    </div>
  );
}