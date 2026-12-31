import { useEffect } from "react";
import CairoBackground from "./components/CairoBackground/CairoBackground.jsx";
import ProfileHeader from "./components/ProfileHeader.jsx";
import SocialList from "./components/SocialList.jsx";
import Spinner from "./components/Spinner/Spinner.jsx";
import { useProfile } from "./hooks/useProfile.js";

export default function App() {
  const { profile, failed } = useProfile();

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
          <SocialList socialApps={profile.socialApps} />
        </>
      )}
    </main>
  );
}
