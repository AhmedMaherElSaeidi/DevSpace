import { FaBriefcase } from "react-icons/fa6";
import { PORTFOLIO } from "../config/portfolio.js";
import { PLATFORMS } from "../config/platforms.js";
import SocialCard from "./SocialCard.jsx";

export default function SocialList({ socialApps }) {
  return (
    <ul>
      <SocialCard {...PORTFOLIO} Icon={FaBriefcase} />
      {Object.entries(PLATFORMS)
        .filter(([key]) => /^https?:\/\//.test(socialApps[key]))
        .map(([key, platform]) => (
          <SocialCard key={key} url={socialApps[key]} {...platform} />
        ))}
    </ul>
  );
}
