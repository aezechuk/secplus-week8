import { useState, useEffect, useCallback } from "react";
import { useHashRoute } from "./hooks/useHashRoute";
import { useLocalStorage } from "./hooks/useLocalStorage";
import TopNav from "./sections/TopNav";
import WelcomeSection from "./sections/WelcomeSection";
import CapstoneSection from "./sections/CapstoneSection";
import LightningRoundSection from "./sections/LightningRoundSection";
import GlossarySection from "./sections/GlossarySection";
import InstructorPanel from "./sections/InstructorPanel";
import SectionShell from "./components/SectionShell";
import { CONTENT_SECTIONS, renderSection } from "./sections/SectionRegistry";

const ROUTE_ORDER = ["welcome", ...CONTENT_SECTIONS.map((s) => s.id), "capstone", "lightning-round", "glossary"];

export default function App() {
  const { route, navigate } = useHashRoute();
  const [completedArr, setCompletedArr] = useLocalStorage<string[]>("d5-completed", []);
  const completed = new Set(completedArr);

  const [instructorOpen, setInstructorOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [resetKeys, setResetKeys] = useState<Record<string, number>>({});

  const markComplete = useCallback(
    (id: string) => {
      setCompletedArr((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    [setCompletedArr]
  );

  useEffect(() => {
    const onFsChange = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "i" || e.key === "I") setInstructorOpen((o) => !o);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  };

  const resetCurrentSection = () => {
    setResetKeys((prev) => ({ ...prev, [route]: (prev[route] ?? 0) + 1 }));
  };

  const resetAll = () => {
    setCompletedArr([]);
    setResetKeys((prev) => {
      const next: Record<string, number> = {};
      ROUTE_ORDER.forEach((id) => {
        next[id] = (prev[id] ?? 0) + 1;
      });
      return next;
    });
  };

  const idx = ROUTE_ORDER.indexOf(route);
  const prevId = idx > 0 ? ROUTE_ORDER[idx - 1] : undefined;
  const nextId = idx >= 0 && idx < ROUTE_ORDER.length - 1 ? ROUTE_ORDER[idx + 1] : undefined;
  const labelFor = (id?: string) => {
    if (!id) return undefined;
    if (id === "welcome") return "Welcome";
    if (id === "capstone") return "Capstone";
    if (id === "lightning-round") return "Lightning Round";
    if (id === "glossary") return "Glossary";
    return CONTENT_SECTIONS.find((s) => s.id === id)?.title;
  };

  const contentInfo = CONTENT_SECTIONS.find((s) => s.id === route);

  return (
    <div className="min-h-screen bg-bg text-text-main">
      <TopNav route={route} navigate={navigate} completed={completed} fullscreen={fullscreen} onToggleFullscreen={toggleFullscreen} />

      {route === "welcome" && <WelcomeSection onStart={navigate} completedCount={completed.size} total={ROUTE_ORDER.length - 1} />}

      {route === "capstone" && <CapstoneSection key={resetKeys["capstone"] ?? 0} onComplete={() => markComplete("capstone")} />}

      {route === "lightning-round" && <LightningRoundSection key={resetKeys["lightning-round"] ?? 0} onComplete={() => markComplete("lightning-round")} />}

      {route === "glossary" && <GlossarySection />}

      {contentInfo && (
        <SectionShell
          bigQuestionLabel={contentInfo.bigQuestionLabel}
          title={contentInfo.title}
          activityLabel={contentInfo.activityLabel}
          onPrev={prevId ? () => navigate(prevId) : undefined}
          onNext={nextId ? () => navigate(nextId) : undefined}
          prevLabel={labelFor(prevId)}
          nextLabel={labelFor(nextId)}
        >
          <div key={`${route}-${resetKeys[route] ?? 0}`}>{renderSection(route, () => markComplete(route))}</div>
        </SectionShell>
      )}

      <button
        onClick={() => setInstructorOpen(true)}
        aria-label="Instructor controls"
        className="fixed bottom-3 right-3 z-40 w-8 h-8 rounded-full opacity-10 hover:opacity-60 transition-opacity flex items-center justify-center text-text-muted"
        title="Instructor controls (press I)"
      >
        &#9881;
      </button>

      <InstructorPanel
        open={instructorOpen}
        onClose={() => setInstructorOpen(false)}
        route={route}
        navigate={navigate}
        onResetSection={resetCurrentSection}
        onResetAll={resetAll}
        fullscreen={fullscreen}
        onToggleFullscreen={toggleFullscreen}
      />
    </div>
  );
}
