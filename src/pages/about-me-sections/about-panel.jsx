import { useState, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { WavyUnderline } from "../../theme/icons";
import { headingStyle, btnStyle, panelStyle } from "./shared-style.js";

import devfest from "../../assets/images/devfest.png";
import ferret from "../../assets/images/ferret-coc.png";
import hosting from "../../assets/images/website-hosting.png";
import convention from "../../assets/images/ICpEP-Regional-Convention.jpg";
import matilos from "../../assets/images/MATILOS.png";
import coc from "../../assets/images/coc.jpg";
import akuni from "../../assets/images/akuni-completion.jpg";
// import session1 from "../../assets/images/session1.jpg";
// import session2 from "../../assets/images/session2.jpg";
// import session3 from "../../assets/images/session3.jpg";
// import session4 from "../../assets/images/session4.jpg";
import intropackettracer from "../../assets/images/introduction-to-packet-tracer-cert.png";
import itsupportcert from "../../assets/images/it-support-cert.png";
import ossupportcert  from "../../assets/images/os-support-cert.png";
import exploringIoTcert from "../../assets/images/exploring-IoT-cert.png";
import tek from "../../assets/images/26.jpg";

// ── Config ────────────────────────────────────────────────────────────────────
const PREVIEW_COUNT  = 3;   // certs shown in the About panel preview
const COLS           = 5;   // columns in the full-page grid
const ROWS           = 3;   // rows in the full-page grid
const TOTAL_SLOTS    = COLS * ROWS; // 15 total slots

// ── Plus icon ─────────────────────────────────────────────────────────────────
function PlusIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12.5" y="4" width="3" height="20" rx="1.5" fill="#7B5800" />
      <rect x="4" y="12.5" width="20" height="3" rx="1.5" fill="#7B5800" />
    </svg>
  );
}

// ── Back arrow icon ───────────────────────────────────────────────────────────
function BackArrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 14L6 9L11 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── Full Certificates Page ────────────────────────────────────────────────────
function AllCertificatesPage({ certPaths, onBack, setSelectedCert, isMobile }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div
      style={{
        minHeight: "100%",
        background: "#F1EAE9",
        padding: isMobile ? "0 24px max(40px, env(safe-area-inset-bottom))" : "72px 40px 56px",
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        animation: "panelSlideIn 0.4s ease both",
      }}
    >
      {/* ── Inner container to keep heading + grid aligned ── */}
      <div
        style={{
          width: "100%",
          maxWidth: 1100,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {isMobile && (
          <div style={{ position: "sticky", top: 0, zIndex: 5, background: "#F1EAE9", padding: "max(16px, env(safe-area-inset-top)) 0 14px" }}>
            <button type="button" autoFocus onClick={onBack} style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "#1a1a2e", color: "#F1EAE9", border: "none",
              borderRadius: 20, padding: "10px 18px 10px 12px", minHeight: 44,
              fontSize: 13, fontWeight: 700, cursor: "inherit", touchAction: "manipulation"
            }}><BackArrow /> Back to About</button>
          </div>
        )}
        {/* ── Heading block with proper spacing ── */}
        <div
          style={{
            marginBottom: isMobile ? 24 : 36,
            paddingBottom: 16,
            borderBottom: "1px solid rgba(26, 26, 46, 0.12)",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: isMobile ? 24 : 30,
              fontWeight: 800,
              color: "#1a1a2e",
              letterSpacing: "-0.5px",
              lineHeight: 1.2,
            }}
          >
            Certificates
          </h2>
          <p
            style={{
              margin: "6px 0 0",
              fontSize: isMobile ? 13 : 14,
              color: "#5a5a6e",
              fontWeight: 500,
            }}
          >
            {certPaths.length} {certPaths.length === 1 ? "certificate" : "certificates"} earned
          </p>
        </div>

        {/* ── Grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile
              ? "repeat(2, minmax(0, 1fr))"
              : `repeat(${COLS}, minmax(0, 1fr))`,
            gap: 16,
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          {/* Filled cert slots */}
          {certPaths.map((path, i) => (
            <button
              type="button"
              key={path}
              aria-label={`Open certificate ${i + 1}`}
              onClick={() => setSelectedCert(path)}
              onMouseEnter={() => setHovered(`c${i}`)}
              onMouseLeave={() => setHovered(null)}
              style={{
                overflow: "hidden",
                minWidth: 0,
                width: "100%",
                padding: 0,
                boxSizing: "border-box",
                display: "block",
                position: "relative",
                minHeight: 0,
                touchAction: "manipulation",
                borderRadius: 14,
                border: "4px solid #E8A820",
                backgroundColor: "#fff",
                aspectRatio: isMobile ? "4 / 3" : "1 / 1",
                cursor: "inherit",
                transition: "transform 0.2s, opacity 0.2s, box-shadow 0.2s",
                transform: !isMobile && hovered === `c${i}` ? "scale(1.04)" : "scale(1)",
                boxShadow:
                  hovered === `c${i}`
                    ? "0 8px 24px rgba(232,168,32,0.38)"
                    : "0 3px 10px rgba(232,168,32,0.22)",
                animation: `certFadeIn 0.35s ease ${Math.min(i * 0.04, 0.4)}s backwards`,
              }}
            >
              <img
                src={path}
                alt={`Cert ${i + 1}`}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: isMobile ? "contain" : "cover", display: "block" }}
              />
            </button>
          ))}

          {/* Empty placeholder slots */}
          {!isMobile && Array.from({ length: Math.max(0, TOTAL_SLOTS - certPaths.length) }).map((_, i) => (
            <div
              key={`empty-${i}`}
              onMouseEnter={() => setHovered(`e${i}`)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: "#FFD341",
                borderRadius: 14,
                aspectRatio: "1 / 1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#7B5800",
                cursor: "inherit",
                transition: "opacity 0.2s, transform 0.2s",
                transform: hovered === `e${i}` ? "scale(1.04)" : "scale(1)",
                opacity: hovered === `e${i}` ? 0.75 : 1,
              }}
            >
              <PlusIcon />
            </div>
          ))}
        </div>

        {/* ── Bottom Back button ── */}
        {!isMobile && <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
          <button
            type="button"
            onClick={onBack}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#E8A820";
              e.currentTarget.style.color = "#F1EAE9";
              e.currentTarget.style.transform = "translateY(2px)";
              e.currentTarget.style.boxShadow = "0 4px 14px rgba(232,168,32,0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#1a1a2e";
              e.currentTarget.style.color = "#F1EAE9";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(26,26,46,0.18)";
            }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "#1a1a2e",
              color: "#F1EAE9",
              border: "none",
              borderRadius: 20,
              padding: "9px 22px 9px 14px",
              fontSize: 13,
              fontWeight: 700,
              cursor: "inherit",
              boxShadow: "0 2px 8px rgba(26,26,46,0.18)",
              transition: "background 0.2s, color 0.2s, transform 0.2s, box-shadow 0.2s",
            }}
          >
            <BackArrow />
            Back to About
          </button>
        </div>}
      </div>

      <style>{`
        @keyframes certFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes panelSlideIn {
          from { opacity: 0; transform: translateX(12px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

// ── Main AboutPanel ───────────────────────────────────────────────────────────
export default function AboutPanel({ visible, isMobile = false, setSelectedCert, scrollContainer }) {
  const certPaths = [
    itsupportcert,
    ossupportcert,
    exploringIoTcert,
    intropackettracer,
    devfest,
    hosting,
    convention,
    matilos,
    coc,
    akuni,
    tek,
    ferret,
  ];

  const certsRef = useRef(null);
  const seeMoreRef = useRef(null);
  const savedScroll = useRef(null);
  const [showAll, setShowAll] = useState(false);

  // Desktop keeps the existing in-panel gallery, but starts it at the top.
  // Mobile keeps the About panel mounted behind a separate scrollable gallery.
  useLayoutEffect(() => {
    const container = scrollContainer?.current;
    if (!isMobile && showAll && container) {
      container.scrollTo({ top: 0, behavior: "instant" });
    }
    if (!showAll && savedScroll.current !== null) {
      if (container) container.scrollTo({ top: savedScroll.current, behavior: "instant" });
      savedScroll.current = null;
      seeMoreRef.current?.focus({ preventScroll: true });
    }
  }, [showAll, isMobile, scrollContainer]);

  const openGallery = () => {
    savedScroll.current = scrollContainer?.current?.scrollTop ?? 0;
    setShowAll(true);
  };
  const closeGallery = () => setShowAll(false);

  if (showAll && !isMobile) {
    return <AllCertificatesPage certPaths={certPaths} onBack={closeGallery}
      setSelectedCert={setSelectedCert} isMobile={false} />;
  }

  const mobileGallery = showAll && isMobile && createPortal(
    <div role="dialog" aria-modal="true" aria-label="Certificates" data-no-swipe
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      onTouchCancel={(e) => e.stopPropagation()}
      onWheel={(e) => e.stopPropagation()}
      onKeyDown={(e) => { if (e.key === "Escape") closeGallery(); }}
      style={{
        position: "fixed", inset: 0, zIndex: 99990,
        background: "#F1EAE9", overflowY: "auto", overflowX: "hidden",
        overscrollBehavior: "contain", boxSizing: "border-box",
        touchAction: "pan-y pinch-zoom", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
      <AllCertificatesPage certPaths={certPaths} onBack={closeGallery}
        setSelectedCert={setSelectedCert} isMobile={true} />
    </div>, document.body
  );

  // ── Normal About panel ─────────────────────────────────────────────────────
  const wrapStyle = isMobile
    ? {
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        minHeight: "100%",
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
        padding: "32px 24px max(48px, env(safe-area-inset-bottom))",
        animation: "panelFadeIn 0.35s ease both",
      }
    : { ...panelStyle(visible), paddingTop: 0, animation: "panelFadeIn 0.35s ease both" };

  const resolvedHeadingStyle = isMobile
    ? { ...headingStyle, paddingTop: 0 }
    : headingStyle;

  // Preview: three on desktop; two plus a centered third on mobile.
  const previewCerts = certPaths.slice(0, PREVIEW_COUNT);

  return (
    <>
    <div className="section-panel" style={wrapStyle} aria-hidden={showAll && isMobile ? true : undefined}>

      <style>{`
        @keyframes certFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes panelFadeIn {
          from { opacity: 0; transform: translateX(-12px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      {/* ── Heading ── */}
      <div style={{ marginBottom: 4 }}>
        <h2 className="font-oslla" style={resolvedHeadingStyle}>About Me</h2>
        <WavyUnderline />
      </div>

      {/* ── Bio ── */}
      <p className="font-halfre" style={{ margin: "14px 0 12px", fontSize: isMobile ? 14 : 13.5, color: "#2a2a2a", lineHeight: 1.7 }}>
       A Computer Engineering graduate with a practical approach to designing and building digital solutions. 
       Passionate about creating user-centered experiences, I combine front-end development, UI/UX design, and problem-solving to deliver intuitive, functional, 
       and visually engaging digital products. I approach both development and design with attention to detail, usability, and precision.
      </p>
      <p className="font-halfre" style={{ margin: "0 0 28px", fontSize: isMobile ? 14 : 13.5, color: "#2a2a2a", lineHeight: 1.7 }}>
        Currently aiming to grow professionally while enjoying the journey. I'm passionate about crafting
        meaningful digital experiences—using modern tools and technologies to make everyday interactions
        smoother, smarter, and more enjoyable.
      </p>

      {/* ── Certificates heading ── */}
      <div ref={certsRef} style={{ marginBottom: 14 }}>
        <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#1a1a2e" }}>
          Certificates
        </h3>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(4, minmax(0, 1fr))" : "repeat(3, minmax(0, 1fr))",
          gap: isMobile ? "16px" : "12px",
          marginBottom: "22px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {previewCerts.map((path, i) => (
          <button
            type="button"
            key={path}
            aria-label={`Open certificate ${i + 1}`}
            tabIndex={showAll && isMobile ? -1 : undefined}
            onClick={() => setSelectedCert(path)}
            style={{
              cursor: "inherit",
              overflow: "hidden",
              width: "100%",
              minWidth: 0,
              padding: 0,
              display: "block",
              position: "relative",
              boxSizing: "border-box",
              touchAction: "manipulation",
              gridColumn: isMobile ? (i === 2 ? "2 / span 2" : "span 2") : undefined,
              borderRadius: 10,
              border: "4px solid #E8A820",
              boxShadow: "0 3px 10px rgba(232,168,32,0.22)",
              transition: "transform 0.2s",
              backgroundColor: "#fff",
              aspectRatio: "4/3",
              animation: "certFadeIn 0.35s ease",
            }}
            onMouseEnter={(e) => { if (!isMobile) e.currentTarget.style.transform = "scale(1.05)"; }}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img
              src={path}
              alt={`Cert ${i + 1}`}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: isMobile ? "contain" : "cover", display: "block" }}
            />
          </button>
        ))}
      </div>

      {/* ── See More button ── */}
      {certPaths.length > PREVIEW_COUNT && (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            type="button"
            ref={seeMoreRef}
            tabIndex={showAll && isMobile ? -1 : undefined}
            style={{ ...btnStyle, ...(isMobile ? { width: "100%", minHeight: 44, touchAction: "manipulation" } : {}) }}
            onClick={openGallery}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#E8A820";
              if (!isMobile) e.currentTarget.style.transform = "scale(1.04)";
              e.currentTarget.style.cursor = "inherit";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#1a1a2e";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            See More
          </button>
        </div>
      )}
    </div>
    {mobileGallery}
    </>
  );
}
