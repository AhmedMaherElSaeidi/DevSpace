import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import CairoBackground from "./components/CairoBackground/CairoBackground.jsx";
import ProfileHeader from "./components/ProfileHeader.jsx";
import SocialList from "./components/SocialList.jsx";
import Spinner from "./components/Spinner/Spinner.jsx";
import { useProfile } from "./hooks/useProfile.js";

// Downloaded only when someone opens the CV
const ResumeViewer = lazy(() => import("./components/ResumeViewer/ResumeViewer.jsx"));

export default function App() {
  const { profile, failed } = useProfile();

  const [showCv, setShowCv] = useState(false);
  const closeCv = useCallback(() => setShowCv(false), []);

  useEffect(() => {
    if (profile?.name) document.title = [profile.name, profile.title || "Links"].join(" | ");
  }, [profile]);

  return (
    <main>
      <CairoBackground />
      {failed && <p className="status">Couldn’t load the profile. Please refresh.</p>}
      {!failed && !profile && <Spinner />}
      {profile && (
        <>
          <ProfileHeader {...profile} />
          <SocialList socialApps={profile.socialApps} cv={profile.cv} onOpenCv={() => setShowCv(true)} />
          {showCv && (
            <Suspense
              fallback={
                <div style={{ position: "fixed", inset: 0, zIndex: 20, display: "grid", placeItems: "center", background: "var(--from)" }}>
                  <Spinner />
                </div>
              }
            >[]
              <ResumeViewer url={profile.cv} onClose={closeCv} />
            </Suspense>
          )}
        </>
      )}
    </main>
  );
}