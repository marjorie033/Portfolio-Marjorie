import { useEffect, useRef, useState } from 'react'
import { CatPawSVG } from "../theme/icons";
import '../theme/index.css'
import { projects } from "../theme/data";

// ── Project Card ──────────────────────────────────────────────────────────────

function ProjectCard({ project, stackIndex, dragY, isDragging }) {
  // stackIndex 0 = top card, 1 = second, etc.
  // Cards below are scaled down slightly and offset to give a stack feel
  const [isImageHovered, setIsImageHovered] = useState(false);
  const scale   = 1 - stackIndex * 0.04
  const offsetY = stackIndex * 14
  const opacity = stackIndex === 0 ? 1 : Math.max(0, 1 - stackIndex * 0.25)

  return (
    <div className="projects-card-layer" style={{
      position: 'absolute',
      top: 0, left: 0, right: 0,
      transformOrigin: 'top center',
      transform: `
        translateY(${stackIndex === 0 ? dragY : offsetY}px)
        scale(${scale})
      `,
      opacity,
      transition: isDragging && stackIndex === 0
        ? 'none'                          // top card follows scroll instantly
        : 'transform 0.4s ease, opacity 0.4s ease',
      zIndex: projects.length - stackIndex,
      pointerEvents: stackIndex === 0 ? 'auto' : 'none',
    }}>

      <div className="projects-card-shell" style={{
        background: '#FFFFFF',
        borderRadius: 20,
        overflow: 'hidden',
        boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
        border: '1.5px solid rgba(255,255,255,0.06)',
      }}>


        {/* Image area */}
        <a href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'block', textDecoration: 'none' }}>

        <div className="projects-card-image"
             onMouseEnter={() => setIsImageHovered(true)}
             onMouseLeave={() => setIsImageHovered(false)}
            style={{
              position: "relative",
              height: 220,
              background: "#E0E0E0",
              overflow: "hidden",
              cursor: "inherit",
            }}>
          {/* Status badge */}
          <div className="projects-card-badge projects-card-status" style={{
            position: 'absolute', top: 14, left: 14, zIndex: 2,
            background: project.accent,
            color: '#15141F',
            borderRadius: 999,
            padding: '5px 16px',
            fontSize: 13,
            fontWeight: 700,
            fontFamily: 'Surgena, cursive',
            WebkitFontSmoothing: 'antialiased',
          }}>
            {project.status}
          </div>

          {/* Date badge */}
          <div className="projects-card-badge projects-card-date" style={{
            position: 'absolute', top: 14, right: 14, zIndex: 2,
            background: 'rgb(255, 255, 255)',
            color: '#73643C',
            borderRadius: 999,
            padding: '5px 16px',
            fontSize: 13,
            fontFamily: 'Surgena, cursive',
            border: '1px solid rgba(0,0,0,0.08)',
            WebkitFontSmoothing: 'antialiased',
          }}>
            {project.date}
          </div>


          {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                  transform: isImageHovered ? "scale(1.1)" : "scale(1)",
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(135deg, #d4d4d4, #eaeaea)",
                  transition: "transform 0.5s ease",
                  transform: isImageHovered ? "scale(1.1)" : "scale(1)",
                }}
              />
            )}
          </div>
        </a>

        {/* Content */}
        <div className="projects-card-content" style={{ padding: '20px 24px 26px' }}>
          <h3 className="font-halfre projects-card-title" style={{
            fontSize: 26, fontWeight: 600, color: '#15141F',
            margin: '0 0 8px', WebkitFontSmoothing: 'antialiased',
          }}>
            {project.title}
          </h3>
          <p className="font-halfre projects-card-description" style={{
            fontSize: 14, color: '#737279', lineHeight: 1.65, margin: '0 0 16px',
          }}>
            {project.description}
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {project.tags.map(tag => (
              <span key={tag} className="font-halfre projects-card-tag" style={{
                background: project.accent,
                color: '#15141F',
                borderRadius: 999,
                padding: '4px 14px',
                fontSize: 12,
                fontWeight: 600,
                WebkitFontSmoothing: 'antialiased',
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Projects Section ──────────────────────────────────────────────────────────

export default function ProjectsSection() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const stackRef = useRef(null)
  const pawRef = useRef(null)

  // Latches to true if position: sticky doesn't actually pin on this device
  const stickyBrokenRef = useRef(false)

  const [topIndex, setTopIndex]     = useState(0)
  const [dragY, setDragY]           = useState(0)
  const [pawVisible, setPawVisible] = useState(false)
  const [pawY, setPawY]             = useState(0)
  const [phase, setPhase]           = useState('idle')

  // 'sticky' = normal CSS sticky (desktop + any phone where it works)
  // 'before' | 'fixed' | 'after' = JS-driven pin, only used if sticky is broken
  const [pinMode, setPinMode]       = useState('sticky')

  const CARD_HEIGHT  = 380
  const DRAG_THRESH  = 120

  useEffect(() => {
    const handleScroll = () => {
      if (
        !sectionRef.current ||
        !stageRef.current ||
        !stackRef.current ||
        !pawRef.current ||
        !projects.length
      ) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const stage = stageRef.current;
      const winH = stage.clientHeight;
      const secH = sectionRef.current.offsetHeight;
      const scrolled = Math.max(-rect.top, 0);

      // ── Pin check ──
      // While we're inside the section, a working sticky stage stays at
      // top = 0. If it moves with the page instead, sticky is being blocked
      // (usually by overflow on a parent, common on mobile), so we pin it
      // ourselves with position: fixed.
      if (!stickyBrokenRef.current) {
        const insidePinnedRange = rect.top < -2 && rect.bottom > winH + 2;
        if (insidePinnedRange && Math.abs(stage.getBoundingClientRect().top) > 2) {
          stickyBrokenRef.current = true;
        }
      }

      if (stickyBrokenRef.current) {
        setPinMode(
          rect.top > 0 ? 'before' : rect.bottom < winH ? 'after' : 'fixed'
        );
      }

      // Reserve scroll space before the contact section
      const endingSpace = winH * 0.25;
      const range = Math.max(secH - winH - endingSpace, 1);
      const progress = Math.min(scrolled / range, 1);

      // Actual card and paw positions
      const viewportRect = stage.getBoundingClientRect();
      const stackRect = stackRef.current.getBoundingClientRect();

      const stackTop = stackRect.top - viewportRect.top;
      const pawTop = stackTop + pawRef.current.offsetTop;

      // Paw starts outside the visible viewport
      const pawStart = Math.max(200, winH - pawTop + 24);

      // Card and paw fully exit the viewport
      const dragDistance = Math.max(
        winH,
        winH - Math.min(stackTop, pawTop) + 24
      );

      // Card progress
      const total = projects.length;
      const sliceSize = 1 / total;

      const cardIndex = Math.min(
        Math.floor(progress / sliceSize),
        total - 1
      );

      const cardProg = progress >= 1
        ? 1
        : (progress - cardIndex * sliceSize) / sliceSize;

      setTopIndex(cardIndex);

      // ── PHASE 1: Rising ──
      if (cardProg < 0.35) {
        const t = cardProg / 0.35;

        setPawVisible(true);
        setPawY(pawStart - t * pawStart);
        setDragY(0);
        setPhase('rising');
      }

      // ── PHASE 2: Gripping ──
      else if (cardProg < 0.65) {
        setPawVisible(true);
        setPawY(0);
        setDragY(0);
        setPhase('gripping');
      }

      // ── PHASE 3: Dragging ──
      else {
        const t = (cardProg - 0.65) / 0.35;
        const drag = t * dragDistance;

        setPawVisible(true);
        setPawY(drag);
        setDragY(drag);
        setPhase('dragging');
      }

      // Only hide the paw after completing the final drag
      if (cardIndex === total - 1 && progress >= 1) {
        setPawVisible(false);
      }
    };

    // capture: true so we still hear scrolling if the page scrolls inside
    // an element (e.g. body/#root) instead of the window
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    window.addEventListener('resize', handleScroll);
    window.addEventListener('orientationchange', handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll, { capture: true });
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('orientationchange', handleScroll);
    };
  }, []);

  const visibleCards = projects
    .slice(topIndex)
    .slice(0, 3)

  const pinStyle = {
    sticky: { position: 'sticky', top: 0 },
    before: { position: 'absolute', top: 0, left: 0, right: 0 },
    fixed:  { position: 'fixed',    top: 0, left: 0, right: 0 },
    after:  { position: 'absolute', bottom: 0, left: 0, right: 0 },
  }[pinMode]

  return (
    <section
      ref={sectionRef}
      id="projects"
      style={{
        background: '#15141F',
        minHeight: `${projects.length * 220}vh`,
        position: 'relative',
      }}
    >
      {/* Mobile-only card sizing overrides. Desktop styles remain unchanged. */}
      <style>{`
        @media (max-width: 768px) {
          .projects-card-stack {
            width: calc(100% - 32px) !important;
            max-width: 500px !important;
            padding: 0 !important;
            height: 400px !important;
          }

          .projects-card-layer {
            left: 0 !important;
            right: 0 !important;
            width: 100%;
          }

          .projects-card-shell {
            width: 100%;
            box-sizing: border-box;
            border-radius: 17px !important;
          }

          .projects-card-image {
            height: clamp(150px, 32vw, 185px) !important;
          }

          .projects-card-content {
            padding: 16px 18px 19px !important;
          }

          .projects-card-title {
            font-size: clamp(21px, 4.8vw, 24px) !important;
          }

          .projects-card-description {
            font-size: 13px !important;
            line-height: 1.55 !important;
          }

          .projects-card-badge {
            top: 10px !important;
            max-width: calc(50% - 24px);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            padding: 4px 10px !important;
            font-size: 11px !important;
          }

          .projects-card-status { left: 10px !important; }
          .projects-card-date { right: 10px !important; }

          .projects-card-tag {
            padding: 4px 10px !important;
            font-size: 11px !important;
          }

          .projects-heading {
            font-size: clamp(25px, 6vw, 32px) !important;
            margin-bottom: 20px !important;
            padding: 0 12px;
          }

          .projects-cat-paw {
            width: 88px !important;
          }
        }

        @media (max-width: 480px) {
          .projects-card-stack {
            width: calc(100% - 28px) !important;
            height: 380px !important;
          }

          .projects-card-image {
            height: 148px !important;
          }

          .projects-card-content {
            padding: 15px 16px 18px !important;
          }

          .projects-card-title {
            font-size: 21px !important;
          }

          .projects-card-description {
            font-size: 12.5px !important;
            line-height: 1.5 !important;
          }

          .projects-heading {
            margin-bottom: 17px !important;
          }
        }

        @media (max-width: 360px) {
          .projects-card-stack {
            width: calc(100% - 24px) !important;
            height: 355px !important;
          }

          .projects-card-image {
            height: 132px !important;
          }

          .projects-card-content {
            padding: 13px 14px 16px !important;
          }

          .projects-card-title {
            font-size: 19px !important;
          }

          .projects-card-description {
            font-size: 12px !important;
          }

          .projects-card-badge {
            font-size: 10px !important;
            padding: 3px 8px !important;
          }

          .projects-card-tag {
            font-size: 10px !important;
            padding: 3px 9px !important;
          }

          .projects-heading {
            font-size: 24px !important;
          }

          .projects-cat-paw {
            width: 78px !important;
          }
        }
      `}</style>

      {/* Pinned viewport */}
      <div
        ref={stageRef}
        style={{
          ...pinStyle,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          padding: '0 0 clamp(48px, 10vh, 100px)',
          boxSizing: 'border-box',
          margin: 0,
        }}
      >

        {/* Heading */}
        <h2 className="font-surgena projects-heading" style={{
          fontSize: 'clamp(26px, 3.5vw, 44px)',
          fontWeight: 600,
          color: '#FFFFFF',
          margin: '0 0 28px',
          textAlign: 'center',
          WebkitFontSmoothing: 'antialiased',
          position: 'relative',
          zIndex: 10,
          flexShrink: 0,
        }}>
          My Featured Projects
        </h2>

        {/* Card stack area */}
        <div
          ref={stackRef}
          className="projects-card-stack"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 560,
            height: CARD_HEIGHT + 60,
            padding: '0 24px',
            boxSizing: 'border-box',
            flexShrink: 0,
          }}
        >

          {[...visibleCards].reverse().map((project, revIdx) => {
            const stackIndex = visibleCards.length - 1 - revIdx
            const isTop = stackIndex === 0
            return (
              <ProjectCard
                key={project.title}
                project={project}
                stackIndex={stackIndex}
                dragY={isTop ? dragY : 0}
                isDragging={isTop && phase === 'dragging'}
              />
            )
          })}

          {/* Cat paw */}
          <div
            ref={pawRef}
            className="projects-cat-paw"
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: -20,
              left: '50%',
              transform: `translateX(-50%) translateY(${pawY}px)`,
              width: 110,
              zIndex: 50,
              pointerEvents: 'none',
              filter: 'drop-shadow(0 6px 18px rgba(0,0,0,0.55))',
              visibility: pawVisible ? 'visible' : 'hidden',
            }}
          >
            <CatPawSVG
              style={{
                width: '100%',
                height: 'auto'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}