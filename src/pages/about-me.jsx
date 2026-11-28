import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import '../theme/index.css';
import SEO from '../widgets/SEO.jsx'
import { GitHubIcon, LinkedInIcon, FacebookIcon, AsteriskDeco, FlowerDeco } from "../theme/icons.jsx";
import AboutPanel       from "./about-me-sections/about-panel.jsx";
import ExperiencesPanel from "./about-me-sections/experience-panel.jsx";
import EducationPanel   from "./about-me-sections/education-panel.jsx";
import { DEFAULT, experiences, educations } from "./about-me-sections/portfolio-data";


// ─── Constants ────────────────────────────────────────────────────────────────
const SECTIONS   = ["card", "about", "experiences", "education"];
const SECTION_BG = {
  card:        "#FFFFFF",
  about:       "#F1EAE9",
  experiences: "#F1EAE9",
  education:   "#F1EAE9",
};


// ─── Main Component ───────────────────────────────────────────────────────────
export default function PortfolioCard() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 900);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);


  // ── Desktop state ──────────────────────────────────────────────────────────
  const [section,      setSection]      = useState("about");
  const [activeExpIdx, setActiveExpIdx] = useState(null);
  const [activeEduIdx, setActiveEduIdx] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const certificateTriggerRef = useRef(null);
  const openCertificate = (path) => {
    certificateTriggerRef.current = document.activeElement;
    setSelectedCert(path);
  };
  const scrollRef = useRef(null);
  const mobileAboutScrollRef = useRef(null);

  // ── Mobile parallax state ──────────────────────────────────────────────────
  const [currentIdx,    setCurrentIdx]    = useState(0); // starts at "card"
  const [nextIdx,       setNextIdx]       = useState(null);
  const [slideProgress, setSlideProgress] = useState(0);

  const wheelAccum  = useRef(0);
  const touchStartY = useRef(null);
  const touchStartScroll = useRef(null);
  const animRef     = useRef(null);
  const isAnimating = useRef(false);
  const mobileWrapRef = useRef(null);


  // ── Left panel derived values ──────────────────────────────────────────────
  const selectedExp = activeExpIdx !== null ? experiences[activeExpIdx] : null;
  const selectedEdu = activeEduIdx !== null ? educations[activeEduIdx]  : null;

  const leftImg      = selectedEdu?.img    ?? selectedExp?.img      ?? DEFAULT.img;
  const leftName     = selectedEdu?.school ?? selectedExp?.expTitle ?? DEFAULT.name;
  const leftSubtitle = selectedEdu?.years  ?? selectedExp?.expRole  ?? DEFAULT.subtitle;
  const leftTag1     = selectedEdu?.degree ?? selectedExp?.tag1     ?? DEFAULT.tag1;
  const leftTag2     = selectedEdu ? null  : (selectedExp?.tag2     ?? DEFAULT.tag2);
  const leftHashtags = (selectedEdu || selectedExp) ? null : DEFAULT.hashtags;
  const leftExpDesc  = selectedEdu?.desc   ?? selectedExp?.expDesc  ?? null;


  // ── Desktop scroll ─────────────────────────────────────────────────────────
const handleDesktopScroll = (e) => {
  const container = e.currentTarget;
  const height = container.clientHeight;
  const containerTop = container.getBoundingClientRect().top;
  const marker = containerTop + height * 0.4;
  const experienceTop = container.querySelector('#experiences')?.getBoundingClientRect().top ?? Infinity;
  const educationTop = container.querySelector('#education')?.getBoundingClientRect().top ?? Infinity;

  if (marker < experienceTop) {
    setSection("about");
    setActiveExpIdx(null);
    setActiveEduIdx(null);
  } else if (marker < educationTop) {
    if (section !== "experiences") {
      setSection("experiences");
      setActiveEduIdx(null);
      setActiveExpIdx(prev => prev !== null ? prev : 0);  // ← keep existing or default to 0
    }
  } else {
    if (section !== "education") {
      setSection("education");
      setActiveExpIdx(null);
      setActiveEduIdx(prev => prev !== null ? prev : 0);  // ← keep existing or default to 0
    }
  }
};

  // ── Mobile: eased slide animation ─────────────────────────────────────────
  const animateSlide = useCallback((targetIdx) => {
    if (isAnimating.current) return;
    if (targetIdx < 0 || targetIdx >= SECTIONS.length) return;
    if (targetIdx === currentIdx) return;

    isAnimating.current = true;
    setNextIdx(targetIdx);

    const DURATION = 500;
    const start    = performance.now();
    const ease     = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const tick = (now) => {
      const raw      = Math.min((now - start) / DURATION, 1);
      const progress = ease(raw);
      setSlideProgress(progress);

      if (raw < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        setCurrentIdx(targetIdx);
        setNextIdx(null);
        setSlideProgress(0);
        wheelAccum.current  = 0;
        isAnimating.current = false;
      }
    };
    animRef.current = requestAnimationFrame(tick);
  }, [currentIdx]);


  // ── Mobile: wheel ─────────────────────────────────────────────────────────
  const handleWheel = useCallback((e) => {
    if (!isMobile || selectedCert) return;
    if (isAnimating.current) {
      e.preventDefault();
      return;
    }
    const panel = mobileWrapRef.current?.querySelector(`[data-portfolio-panel="${currentIdx}"]`);
    if (panel) {
      const maxScroll = Math.max(0, panel.scrollHeight - panel.clientHeight);
      if ((e.deltaY > 0 && panel.scrollTop < maxScroll - 2) ||
          (e.deltaY < 0 && panel.scrollTop > 2)) {
        wheelAccum.current = 0;
        return; // Allow native scrolling within overflowing content.
      }
    }
    e.preventDefault();
    wheelAccum.current += e.deltaY;
    if      (wheelAccum.current >  60) animateSlide(currentIdx + 1);
    else if (wheelAccum.current < -60) animateSlide(currentIdx - 1);
  }, [isMobile, currentIdx, animateSlide, selectedCert]);


  // ── Mobile: touch ─────────────────────────────────────────────────────────
  const resetTouch = useCallback(() => {
    touchStartY.current = null;
    touchStartScroll.current = null;
  }, []);

  const handleTouchStart = useCallback((e) => {
    // Let taps on interactive elements reach their normal click handlers.
    resetTouch();
    if (selectedCert || isAnimating.current || e.touches.length !== 1) return;
    if (e.target.closest?.('button, a, input, select, textarea, [role="button"], [data-no-swipe]')) return;
    touchStartY.current = e.touches[0].clientY;
    const panel = mobileWrapRef.current?.querySelector(`[data-portfolio-panel="${currentIdx}"]`);
    touchStartScroll.current = panel ? {
      top: panel.scrollTop,
      max: Math.max(0, panel.scrollHeight - panel.clientHeight),
    } : null;
  }, [currentIdx, selectedCert, resetTouch]);

  const handleTouchEnd = useCallback((e) => {
    if (!isMobile || selectedCert || touchStartY.current === null) {
      resetTouch();
      return;
    }
    const delta = touchStartY.current - e.changedTouches[0].clientY;
    touchStartY.current = null;
    const startScroll = touchStartScroll.current;
    touchStartScroll.current = null;
    if (Math.abs(delta) < 40) return;
    // Keep the existing swipe animation, but only switch at a content edge.
    if (startScroll && ((delta > 0 && startScroll.top < startScroll.max - 2) ||
                       (delta < 0 && startScroll.top > 2))) return;
    if (delta > 0) animateSlide(currentIdx + 1);
    else           animateSlide(currentIdx - 1);
  }, [isMobile, currentIdx, animateSlide, selectedCert, resetTouch]);

  
  // Non-passive wheel listener
  useEffect(() => {
    const el = mobileWrapRef.current;
    if (!el || !isMobile) return;
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [isMobile, handleWheel]);

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  useEffect(() => {
    if (!selectedCert) {
      certificateTriggerRef.current?.focus?.({ preventScroll: true });
      certificateTriggerRef.current = null;
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  // ── Slide geometry ─────────────────────────────────────────────────────────
  const isForward    = nextIdx !== null && nextIdx > currentIdx;
  const slideInFrom  = isForward ? 100 : -100;
  const slidePercent = slideInFrom * (1 - slideProgress); // 100→0 or -100→0

  // ── Panel content by section key ──────────────────────────────────────────
  const panelContent = (key) => {
    if (key === "card")        return <MobileProfileCard {...{ leftImg, leftName, leftSubtitle, leftTag1, leftTag2, leftHashtags, leftExpDesc }} />;
    if (key === "about")       return <AboutPanel visible={true} isMobile={true} setSelectedCert={openCertificate} scrollContainer={mobileAboutScrollRef} />;
    if (key === "experiences") return <ExperiencesPanel visible={true} isMobile={true} activeIdx={activeExpIdx} onSelect={(i) => { setActiveExpIdx(i); setActiveEduIdx(null); }} />;
    return                            <EducationPanel  visible={true} isMobile={true} activeIdx={activeEduIdx}  onSelect={(i) => { setActiveEduIdx(i); setActiveExpIdx(null); }} />;
  };

  const renderPanel = (idx, extraStyle = {}) => {
    const key = SECTIONS[idx];
    return (
      
      <div
        key={key}
        ref={key === "about" ? mobileAboutScrollRef : undefined}
        data-portfolio-panel={idx}
        className="portfolio-mobile-panel"
        style={{
          position: "absolute",
          inset: 0,
          background: SECTION_BG[key],
          overflowY: "auto",
          overflowX: "hidden",
          overscrollBehaviorY: "contain",
          borderRadius: 0,
          padding: key === "card" || key === "about" ? 0 : "24px clamp(18px, 5vw, 28px) max(36px, env(safe-area-inset-bottom))",
          touchAction: "pan-y pinch-zoom",
          ...extraStyle,
        }}
      > 
        {panelContent(key)}
      </div>
    );
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <>
      <SEO title="About" />
      <style>{`
        .portfolio-page, .portfolio-page * { box-sizing: border-box; }
        body { margin: 0; }
        .portfolio-page { height: 100vh; height: 100dvh; }
        .portfolio-profile-content { scrollbar-width: thin; scrollbar-color: #c4bda8 transparent; }
        .portfolio-profile-content > * { flex-shrink: 0; max-width: 100%; }
        .portfolio-profile-content p { overflow-wrap: anywhere; }
        .portfolio-mobile-panel button,
        .portfolio-mobile-panel [role="button"],
        .portfolio-mobile-panel a { touch-action: manipulation; }
        .portfolio-mobile-panel[data-portfolio-panel="1"] button,
        .portfolio-mobile-panel[data-portfolio-panel="1"] [role="button"] { min-height: 44px; }
        .portfolio-mobile-panel img { max-width: 100%; }
        .portfolio-mobile-panel { scrollbar-width: thin; scrollbar-color: #c4bda8 transparent; }
        .portfolio-cert-overlay { box-sizing: border-box; }

        .right-scroll { scroll-behavior: smooth; }
        .right-scroll::-webkit-scrollbar { width: 4px; }
        .right-scroll::-webkit-scrollbar-thumb { background: #c4bda8; border-radius: 4px; }

        @keyframes fadeIn  { from { opacity: 0; transform: scale(1.04); } to { opacity: 1; transform: scale(1); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div className="portfolio-page" style={{
        background: "#ffffff",
        display: "flex",
        alignItems: isMobile ? "stretch" : "center",
        justifyContent: "center",
        padding: isMobile ? "var(--portfolio-mobile-nav-offset, 76px) 0 0" : "88px clamp(20px, 3vw, 40px) 20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        overflow: "hidden",
      }}>
        <div
          className="portfolio-outer"
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? 0 : "clamp(16px, 2vw, 24px)",
            alignItems: "stretch",
            maxWidth: isMobile ? "100%" : 1200,
            width: "100%",
            height: "100%",
            minHeight: 0,
            minWidth: 0,
          }}
        >

          {/* ══════════ LEFT PANEL — desktop only ══════════ */}
          {!isMobile && (
            <div className="portfolio-left" style={{ position: "relative", flex: "0 0 clamp(280px, 28vw, 350px)", minWidth: 0, minHeight: 0 }}>
              <svg viewBox="0 0 586 900" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }} preserveAspectRatio="none">
                <path d="M0 0H586C578.88 349.171 584.905 826.5 586 878C587.095 929.5 217.546 873.772 0 878C8.66129 535.119 8.49425 342.88 0 0Z" fill="#E7E0CA" />
              </svg>

              <div className="portfolio-profile-content" style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "clamp(24px, 7vh, 72px) 22px 36px", height: "100%", gap: 10, justifyContent: "flex-start", overflowY: "auto", overflowX: "hidden" }}>
                <div style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: -16 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#7B4A2D", zIndex: 1 }} />
              </div>
                <div style={{ width: 210, maxWidth: "100%", aspectRatio: "210 / 185", background: "#F8F4F0", borderRadius: 10, boxShadow: "0 4px 14px rgba(0,0,0,0.10)", padding: "0px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: "100%", height: "100%", borderRadius: 6, overflow: "hidden" }}>
                    <img key={leftImg} src={leftImg} alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover", animation: "fadeIn 0.4s ease" }} />
                  </div>
                </div>
                {leftHashtags && (
                  <p className="font-halfre" style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#1a1a2e", textAlign: "center", animation: "fadeIn 0.3s ease" }}>{leftHashtags}</p>
                )}
                
                <p key={leftName} className="font-surgena" style={{ margin: "0", fontSize: "clamp(22px, 2.3vw, 26px)", lineHeight: 1.2, fontWeight: 800, color: "#1a1a2e", textAlign: "center", animation: "slideUp 0.35s ease" }}>{leftName}</p>
                <p key={leftSubtitle} style={{ margin: "0", fontSize: 12, lineHeight: 1.5, color: "#555", textAlign: "center", animation: "slideUp 0.35s ease" }}>{leftSubtitle}</p>
                {leftExpDesc && <p key={leftExpDesc} style={{ margin: "0", fontSize: 11, color: "#444", textAlign: "center", lineHeight: 1.6, padding: "0 8px", animation: "slideUp 0.35s ease" }}>{leftExpDesc}</p>}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 12, marginTop: 2 }}>
                  {[leftTag1, leftTag2].filter(Boolean).map((label) => (
                    <span key={label} style={{ background: "#1a1a2e", color: "#E7E0CA", fontSize: 11, fontWeight: 600, padding: "5px 13px", borderRadius: 20, maxWidth: "100%", overflowWrap: "anywhere", textAlign: "center", animation: "slideUp 0.35s ease" }}>{label}</span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 22, marginTop: "auto", paddingTop: 10, paddingBottom: 4, justifyContent: "center", flexWrap: "wrap" }}>
                  {[
                    { icon: <GitHubIcon key="gh" />,   href: "https://github.com/marjorie033" },
                    { icon: <LinkedInIcon key="in" />, href: "https://www.linkedin.com/in/marjorie-matilos-a4767435a/" },
                    { icon: <FacebookIcon key="fb" />, href: "https://www.facebook.com/marjorie.matilos/" },
                  ].map((item, i) => (
                    <a key={i} href={item.href} target="_blank" rel="noreferrer"
                      style={{ color: "#1a1a2e", display: "flex", transition: "color 0.2s, transform 0.2s" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = "#E8A820"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "#1a1a2e"; e.currentTarget.style.transform = "none"; }}
                    >{item.icon}</a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ══════════ RIGHT / FULL PANEL ══════════ */}
          {isMobile ? (

            /* ── MOBILE: fixed-section parallax reveal, no dots ── */
            <div
              ref={mobileWrapRef}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={resetTouch}
              style={{ flex: 1, minHeight: 0, minWidth: 0, position: "relative", overflow: "hidden" }}
            >
              {/* Current section — stays put */}
              {renderPanel(currentIdx, { zIndex: 1, pointerEvents: nextIdx === null ? "auto" : "none" })}

              {/* Incoming section — slides over */}
              {nextIdx !== null && renderPanel(nextIdx, {
                zIndex: 2,
                pointerEvents: "none",
                transform: `translateY(${slidePercent}%)`,
                willChange: "transform",
                boxShadow: isForward
                  ? "0 -10px 40px rgba(0,0,0,0.15)"
                  : "0 10px 40px rgba(0,0,0,0.15)",
              })}
            </div>

          ) : (

 /* ── DESKTOP: original scroll behaviour ── */
            <div
              className="right-scroll portfolio-right"
              ref={scrollRef}
              data-scroll-container
              onScroll={handleDesktopScroll}
              style={{ flex: "1 1 0", minWidth: 0, minHeight: 0, background: "#F1EAE9", borderRadius: 16, position: "relative", overflowY: "auto", overflowX: "hidden", height: "100%" }}
            >
              <div style={{ display: "flex", flexDirection: "column", height: "100%", minWidth: 0 }}>
                
                {/* ABOUT SECTION */}
                <div style={{ minHeight: "100%", position: "relative", flexShrink: 0, minWidth: 0 }}>
                  <AboutPanel visible={section === "about"} setSelectedCert={openCertificate} scrollContainer={scrollRef} />
                </div>
                
                {/* EXPERIENCES SECTION */}
                <div id="experiences" style={{ minHeight: "100%", position: "relative", flexShrink: 0, minWidth: 0 }}>
                  <ExperiencesPanel 
                    visible={section === "experiences"} 
                    activeIdx={activeExpIdx} 
                    onSelect={(idx) => { 
                      setActiveExpIdx(idx ?? 0);      
                      setActiveEduIdx(null); 
                    }} 
                  />
                </div>

                {/* EDUCATION SECTION */}
                <div id="education" style={{ minHeight: "100%", position: "relative", flexShrink: 0, minWidth: 0 }}>
                  <EducationPanel 
                    visible={section === "education"} 
                    activeIdx={activeEduIdx} 
                    onSelect={(idx) => { 
                      setActiveEduIdx(idx ?? 0);      
                      setActiveExpIdx(null); 
                    }} 
                  />
                </div>

              </div>
            </div>
            
          )}

        </div>
      </div>

      {/* ── Certificate lightbox ── */}
      {selectedCert && createPortal(
        <div className="portfolio-cert-overlay" role="dialog" aria-modal="true" aria-label="Certificate preview"
          onClick={() => setSelectedCert(null)}
          onTouchStart={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
          style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.65)", zIndex: 99999, display: "flex", justifyContent: "center", alignItems: "center", padding: isMobile ? "max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom))" : 16, boxSizing: "border-box", backdropFilter: "blur(2px)", overflow: "auto", overscrollBehavior: "contain" }}>
          {isMobile ? (
            <div onClick={(e) => e.stopPropagation()} style={{
              width: "100%", maxWidth: 680, minWidth: 0, maxHeight: "100%",
              display: "flex", flexDirection: "column", boxSizing: "border-box",
              background: "#fff", borderRadius: 12, padding: 12,
              boxShadow: "0 30px 60px rgba(0,0,0,0.4)"
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, paddingBottom: 10, flexShrink: 0 }}>
                <span className="font-halfre" style={{ fontWeight: 700, fontSize: 14, color: "#1a1a2e" }}>Certificate preview</span>
                <button type="button" autoFocus aria-label="Close certificate preview" onClick={() => setSelectedCert(null)} style={{ cursor: "inherit", background: "#F1EAE9", border: "none", borderRadius: "50%", width: 44, height: 44, flexShrink: 0, display: "grid", placeItems: "center", fontSize: 18, color: "#1a1a2e", touchAction: "manipulation" }}>✕</button>
              </div>
              <div style={{ minHeight: 0, overflow: "auto", display: "flex", justifyContent: "center", background: "#fff", borderRadius: 6 }}>
                <img src={selectedCert} alt="Expanded certificate" style={{ display: "block", width: "100%", height: "auto", maxHeight: "calc(100dvh - 140px - env(safe-area-inset-top) - env(safe-area-inset-bottom))", objectFit: "contain", alignSelf: "center" }} />
              </div>
            </div>
          ) : (
            <div style={{ position: "relative", display: "inline-flex", maxWidth: "100%", maxHeight: "100%", background: "#fff", borderRadius: 12, boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }} onClick={(e) => e.stopPropagation()}>
              <button type="button" aria-label="Close certificate preview" onClick={() => setSelectedCert(null)} style={{ cursor: "inherit", position: "absolute", top: 8, right: 8, background: "rgba(255,255,255,0.85)", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", justifyContent: "center", alignItems: "center", fontSize: 16, fontWeight: "bold", color: "#1a1a2e", zIndex: 10 }}>✕</button>
              <img src={selectedCert} alt="Expanded" style={{ maxWidth: "90vw", maxHeight: "85vh", width: "auto", height: "auto", objectFit: "contain", display: "block", borderRadius: 12 }} />
            </div>
          )}
        </div>, document.body
      )}
    </>
  );
}

// ─── Mobile Profile Card Panel ────────────────────────────────────────────────
// Full-screen version of the left panel, shown as section 0 on mobile.

function MobileProfileCard({ leftImg, leftName, leftSubtitle, leftTag1, leftTag2, leftHashtags, leftExpDesc }) {
  return (
    <div style={{ width: "100%", minHeight: "100%", display: "flex", flexDirection: "column", alignItems: "center", padding: "clamp(32px, 6vh, 56px) clamp(24px, 7vw, 32px) max(40px, env(safe-area-inset-bottom))", position: "relative", overflow: "hidden" }}>

      {/* Background blob shape — same SVG as desktop left panel */}
      <svg viewBox="0 0 586 900" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }} preserveAspectRatio="xMidYMid slice">
        <path d="M0 0H586C578.88 349.171 584.905 826.5 586 878C587.095 929.5 217.546 873.772 0 878C8.66129 535.119 8.49425 342.88 0 0Z" fill="#D9D1B8" />
      </svg>

      <div className="portfolio-profile-content" style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: 420, margin: "auto 0", flexShrink: 0 }}>

        {/* Decorative row */}
<div style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1, marginBottom: -10 }}>
  <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#7B4A2D" }} />
</div>

        {/* Profile image */}
        <div style={{ width: "clamp(130px, 28vh, 200px)", maxWidth: "100%", aspectRatio: "200 / 205", background: "#F8F4F0", borderRadius: 12, overflow: "hidden", boxShadow: "0 6px 24px rgba(0,0,0,0.13)" }}>
          <img src={leftImg} alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover", animation: "fadeIn 0.4s ease" }} />
        </div>

        {/* Hashtags */}
        {leftHashtags && (
          <p className="font-halfre" style={{ margin: "12px 0 0", fontSize: 13, fontWeight: 700, color: "#1a1a2e", textAlign: "center" }}>
            {leftHashtags}
          </p>
        )}

        <div style={{ width: "80%", height: 1, background: "#b8b0a0", margin: "14px 0" }} />

        {/* Name */}
        <p className="font-surgena" style={{ margin: "0 0 4px", fontSize: "clamp(22px, 6vw, 28px)", lineHeight: 1.2, fontWeight: 800, color: "#1a1a2e", textAlign: "center" }}>
          {leftName}
        </p>

        {/* Subtitle */}
        <p style={{ margin: "0 0 10px", fontSize: 13, lineHeight: 1.5, color: "#555", textAlign: "center" }}>
          {leftSubtitle}
        </p>

        {/* Description */}
        {leftExpDesc && (
          <p style={{ margin: "0 0 12px", fontSize: 12, color: "#444", textAlign: "center", lineHeight: 1.6, padding: "0 12px" }}>
            {leftExpDesc}
          </p>
        )}

        {/* Tags */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 20 }}>
          {[leftTag1, leftTag2].filter(Boolean).map((label) => (
            <span key={label} style={{ background: "#1a1a2e", color: "#E7E0CA", fontSize: 12, fontWeight: 600, padding: "6px 16px", borderRadius: 20, maxWidth: "100%", overflowWrap: "anywhere", textAlign: "center" }}>
              {label}
            </span>
          ))}
        </div>

        {/* Social links */}
        <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { icon: <GitHubIcon />,   href: "https://github.com/marjorie033" },
            { icon: <LinkedInIcon />, href: "https://www.linkedin.com/in/marjorie-matilos-a4767435a/" },
            { icon: <FacebookIcon />, href: "https://www.facebook.com/marjorie.matilos/" },
          ].map((item, i) => (
            <a key={i} href={item.href} target="_blank" rel="noreferrer"
              style={{ color: "#1a1a2e", display: "flex", transition: "color 0.2s, transform 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#E8A820"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "#1a1a2e"; e.currentTarget.style.transform = "none"; }}
            >{item.icon}</a>
          ))}
        </div>
      </div>
    </div>
  );
}