import { useCallback, useEffect, useState } from "react";
import CairoBackground from "./components/CairoBackground/CairoBackground.jsx";
import ResumeViewer from "./components/ResumeViewer/ResumeViewer.jsx";
import ProfileHeader from "./components/ProfileHeader.jsx";
import Spinner from "./components/Spinner/Spinner.jsx";
import SocialList from "./components/SocialList.jsx";
import { useProfile } from "./hooks/useProfile.js";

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
          {showCv && <ResumeViewer url={profile.cv} onClose={closeCv} />}
        </>
      )}
    </main>
  );
}