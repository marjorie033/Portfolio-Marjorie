import { useState, useEffect } from 'react'
import '../theme/index.css'
import '../theme/hero-photo.css'
import ToolsSection from './tools-section.jsx'
import ProjectsSection from './projects-section.jsx'
import ContactSection from './contact-section.jsx'
import FloatingStar from '../theme/svgs.jsx'
import { useTransition } from '../theme/page-transition.jsx'
import SEO from '../widgets/SEO.jsx'
import { HeroBottomSVG } from "../theme/icons";
import myPhoto from '../assets/my-photo.png';
import resumePDF from '../assets/MatilosM-Resume.pdf';


/* ── Responsive breakpoints ───────────────────────────────────────────────── */
// mobile  : < 640px
// tablet  : 640px – 1023px
// desktop : ≥ 1024px

/* ── Responsive hook ─────────────────────────────────────────────────────── */
function useBreakpoint() {
  const [bp, setBp] = useState(() => {
    if (typeof window === 'undefined') return 'desktop'
    const w = window.innerWidth
    if (w < 640) return 'mobile'
    if (w < 1024) return 'tablet'
    return 'desktop'
  })

  useEffect(() => {
    const handler = () => {
      const w = window.innerWidth
      if (w < 640) setBp('mobile')
      else if (w < 1024) setBp('tablet')
      else setBp('desktop')
    }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return bp
}

/* ── Home ─────────────────────────────────────────────────────────────────── */
export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const { navigateTo } = useTransition()
  const bp = useBreakpoint()

  const isMobile  = bp === 'mobile'
  const isTablet  = bp === 'tablet'
  const isDesktop = bp === 'desktop'

  useEffect(() => { setLoaded(true) }, [])

  /* ── derived sizing ── */
  const headingSize   = isMobile ? 'clamp(38px, 10vw, 56px)' : isTablet ? 'clamp(48px, 7vw, 76px)' : 'clamp(44px, 5.5vw, 76px)'
  const nameSize      = isMobile ? 'clamp(56px, 14vw, 80px)' : isTablet ? 'clamp(64px, 10vw, 96px)' : 'clamp(60px, 8.5vw, 118px)'
  const descSize      = isMobile ? 15 : 17

  return (
    
    <div style={{ background: '#15141F', minHeight: '100vh' }}>
      <SEO title="Home" />
      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section
        id="about"
        style={{
          background: '#FFFFFF',
          minHeight: '100vh',
          paddingTop: isMobile ? '90px' : isTablet ? '110px' : '150px',
          paddingBottom: isMobile ? '120px' : '100px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        {/* ── Decorative floating stars — fewer on mobile ── */}
        {!isMobile && (
          <>
            <FloatingStar color="#FFD341" size={isTablet ? 80 : 128} delay={0}   style={{ position: 'absolute', top: 140,  right:  '9%' }} />
            <FloatingStar color="#9089FC" size={isTablet ? 64 : 96}  delay={0.4} style={{ position: 'absolute', top: 260,  right: '16%'   }} />
            <FloatingStar color="#15141F" size={isTablet ? 52 : 72}  delay={1.2} style={{ position: 'absolute', top: 260,  left:  '30%'  }} />
          </>
        )}
        {isMobile && (
          <>
            <FloatingStar color="#FFD341" size={40} delay={0}   style={{ position: 'absolute', top: 100, right: '6%'  }} />
            <FloatingStar color="#9089FC" size={28} delay={0.5} style={{ position: 'absolute', top: 80,  left:  '6%'  }} />
            <FloatingStar color="#15141F" size={22} delay={1}   style={{ position: 'absolute', top: 200, left:  '12%' }} />
            <FloatingStar color="#FFD341" size={18} delay={0.8} style={{ position: 'absolute', top: 180, right: '18%' }} />
          </>
        )}

        {/* ── Main content ── */}
        <div
          style={{
            maxWidth: isDesktop ? 1200 : '100%',
            margin: '0 auto',
            padding: isMobile
              ? '40px 24px 50px'
              : isTablet
              ? '60px 48px 200px'
              : '60px 64px 200px 64px',
            width: '100%',
            boxSizing: 'border-box',
            display: 'grid',
            /* Mobile & tablet: single column; desktop: two columns */
            gridTemplateColumns: isDesktop ? 'minmax(0, 1fr) minmax(0, 1fr)' : 'minmax(0, 1fr)',
            gap: isDesktop ? 80 : isTablet ? 48 : 32,
            alignItems: 'center',
          }}
        >

          {/* ── Photo — appears FIRST on mobile/tablet (order trick) ── */}
          {!isDesktop && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                minWidth: 0,
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'none' : 'translateY(20px)',
                transition: 'all 0.8s 0.2s',
              }}
            >
              <PhotoBlock />
            </div>
          )}

          {/* ── LEFT: Text ── */}
          <div
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'none' : 'translateY(30px)',
              transition: 'all 0.8s 0.2s',
              textAlign: isMobile ? 'center' : 'left',
            }}
          >

            {/* HI! I'M */}
            <div
              className="font-oslla"
              style={{
                fontSize: headingSize,
                color: '#15141F',
                lineHeight: 1.05,
                marginBottom: 4,
                whiteSpace: 'nowrap',
              }}
            >
              HI! <span style={{ color: '#FFD341' }}>I&apos;M</span>
            </div>

            {/* MARJORIE */}
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                marginBottom: isMobile ? 24 : 36,
              }}
            >
              {/* Yellow parallelogram under MARJ */}
              <div
                style={{
                  position: 'absolute',
                  left: '-6px',
                  top: '0%',
                  height: '90%',
                  width: '56%',
                  background: '#FFD341',
                  transform: 'skewX(-10deg)',
                  zIndex: 0,
                  borderRadius: 2,
                }}
              />
              <h1
                className="font-surgena"
                style={{
                  fontSize: nameSize,
                  color: '#15141F',
                  lineHeight: 0.92,
                  letterSpacing: '-3px',
                  margin: 0,
                  position: 'relative',
                  zIndex: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                {'MARJORIE'.split('').map((c, i) => (
                  <span
                    key={i}
                    style={{
                      display: 'inline-block',
                      transition: 'transform 0.18s',
                      cursor: 'inherit',
                      color: i < 4 ? '#FFFFFF' : '#15141F',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-7px) rotate(-3deg)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = '' }}
                  >
                    {c}
                  </span>
                ))}
              </h1>
            </div>

            {/* Description */}
            <p
              className="font-halfre"
              style={{
                fontSize: descSize,
                color: '#3a3a3a',
                lineHeight: 1.7,
                maxWidth: isMobile ? '100%' : 480,
                marginBottom: isMobile ? 28 : 44,
                marginLeft: isMobile ? 'auto' : 0,
                marginRight: isMobile ? 'auto' : 0,
              }}
            >
              A Computer Engineering graduate crafting user-centered digital experiences through UI/UX design, 
              front-end development, and WordPress — turning ideas into functional, thoughtfully designed solutions.
            </p>

            {/* Buttons */}
            <div
              style={{
                display: 'flex',
                gap: 12,
                flexWrap: 'wrap',
                justifyContent: isMobile ? 'center' : 'flex-start',
              }}
            >
              <a
                href={resumePDF}
                target="_blank"
                rel="noopener noreferrer"
                className="font-halfre"
                style={{
                  background: '#15141F',
                  color: '#FFFFFF',
                  padding: isMobile ? '13px 28px' : '15px 34px',
                  borderRadius: 999,
                  fontSize: isMobile ? 14 : 15,
                  textDecoration: 'none',
                  display: 'inline-block',
                  border: '2px solid #15141F',
                  transition: 'transform 0.2s, background 0.2s',
                  letterSpacing: 0.3,
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = '' }}
              >
                Download Resume
              </a>
              <a
                href="/projects"
                onClick={e => { e.preventDefault(); navigateTo('/projects') }}
                className="font-halfre"
                style={{
                  background: 'transparent',
                  color: '#15141F',
                  padding: isMobile ? '13px 28px' : '15px 34px',
                  borderRadius: 999,
                  fontSize: isMobile ? 14 : 15,
                  textDecoration: 'none',
                  border: '2px solid #15141F',
                  display: 'inline-block',
                  transition: 'all 0.2s',
                  letterSpacing: 0.3,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#15141F'
                  e.currentTarget.style.color = '#FFD341'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#15141F'
                }}
              >
                View My Works
              </a>
            </div>
          </div>

          {/* ── RIGHT: Photo — desktop only ── */}
          {isDesktop && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                minWidth: 0,
                minHeight: 420,
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'none' : 'translateY(30px)',
                transition: 'all 0.8s 0.4s',
              }}
            >
              <PhotoBlock />
            </div>
          )}
        </div>

        {/* ── Cat ear divider ── */}
        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0, lineHeight: 0 }}>
          <HeroBottomSVG />
        </div>
      </section>

      {/* ── OTHER SECTIONS ─────────────────────────────────────────────────── */}
      <ToolsSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  )
}

/* ── Layered bench portrait ─────────────────────────────────────────── */
const heroBadges = [
  { label: 'Game Dev', position: 'game', color: '#FFFFFF', delay: '-0.4s' },
  { label: 'UI/UX', position: 'ui', color: '#9089FC', delay: '-1.1s' },
  { label: 'Web Dev', position: 'web', color: '#FFFFFF', delay: '-2s' },
  { label: 'Front End Dev', position: 'front', color: '#FFD341', delay: '-0.8s' },
]

function PhotoBlock() {
  // Use CSS custom properties rather than setting React state on every move.
  // Touch and reduced-motion users retain the static composition.
  const resetMotion = (event) => {
    const style = event.currentTarget.style
    for (const key of ['--portrait-x', '--portrait-y', '--badge-x', '--badge-y', '--tilt-x', '--tilt-y']) {
      style.removeProperty(key)
    }
  }

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      resetMotion(event)
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
    const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))
    const style = event.currentTarget.style

    style.setProperty('--portrait-x', `${x * 7}px`)
    style.setProperty('--portrait-y', `${y * 5}px`)
    style.setProperty('--tilt-x', `${-y * 3}deg`)
    style.setProperty('--tilt-y', `${x * 3}deg`)
    style.setProperty('--badge-x', `${x * 10}px`)
    style.setProperty('--badge-y', `${y * 8}px`)
  }

  return (
    <div
      className="hero-portrait"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetMotion}
      onPointerCancel={resetMotion}
    >
      {/* Background layers */}
      <div className="hero-portrait-blob" aria-hidden="true" />
      <div className="hero-portrait-orbit" aria-hidden="true" />
      <div className="hero-portrait-shadow" aria-hidden="true" />

      {/* Full cutout: retain the person and the entire bench. */}
      <div className="hero-portrait-motion">
        <img
          className="hero-portrait-image"
          src={myPhoto}
          alt="Marjorie sitting on a wooden bench"
          width={1536}
          height={1024}
          fetchPriority="high"
          draggable={false}
        />
      </div>

      {/* Decorative sparkles */}
      {['left', 'right'].map((side) => (
        <svg
          key={side}
          className={`hero-portrait-sparkle hero-portrait-sparkle--${side}`}
          viewBox="0 0 48 48"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M24 0 Q27 21 48 24 Q27 27 24 48 Q21 27 0 24 Q21 21 24 0Z" />
        </svg>
      ))}

      {/* Skill stickers with independent animation delays */}
      {heroBadges.map((badge) => (
        <div
          key={badge.position}
          className={`hero-portrait-sticker hero-portrait-sticker--${badge.position}`}
          style={{
            '--sticker-color': badge.color,
            '--sticker-delay': badge.delay,
          }}
        >
          <span className="hero-portrait-sticker-inner font-halfre">
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10 0 Q12 8 20 10 Q12 12 10 20 Q8 12 0 10 Q8 8 10 0Z" />
            </svg>
            {badge.label}
          </span>
        </div>
      ))}
    </div>
  )
}
