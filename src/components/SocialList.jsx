import { FaBriefcase, FaFileLines } from "react-icons/fa6";
import { PORTFOLIO } from "../config/portfolio.js";
import { PLATFORMS } from "../config/platforms.js";
import SocialCard from "./SocialCard.jsx";

export default function SocialList({ socialApps, cv, onOpenCv }) {
  return (
    <ul>
      <SocialCard {...PORTFOLIO} Icon={FaBriefcase} />
      {cv && (
        <SocialCard
          url={cv}
          label="Resume"
          text="View my CV"
          Icon={FaFileLines}
          color="#865a31"
          onClick={(event) => {
            event.preventDefault();
            onOpenCv();
          }}
        />
      )}
      {Object.entries(PLATFORMS)
        .filter(([key]) => /^https?:\/\//.test(socialApps[key]))
        .map(([key, platform]) => (
          <SocialCard key={key} url={socialApps[key]} {...platform} />
        ))}
    </ul>
  );
}