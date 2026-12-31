import { FaBehance, FaDiscord, FaFacebookF, FaFileLines, FaGithub, FaInstagram, FaKaggle, FaLinkedinIn, FaMedium, FaStackOverflow, FaTelegram, FaTiktok, FaWhatsapp, FaXTwitter, FaYoutube } from "react-icons/fa6";

// Keys match the socialApps map in Firestore. Order here is the order on the page.
export const PLATFORMS = {
  faLinkedin: { label: "LinkedIn", text: "Professional profile", Icon: FaLinkedinIn, color: "#0a66c2" },
  faGithub: { label: "GitHub", text: "My open-source projects", Icon: FaGithub, color: "#24292f" },
  faFileLines: { label: "Resume", text: "View my CV", Icon: FaFileLines, color: "#0f8a6a" },
  faKaggle: { label: "Kaggle", text: "My Machine Learning work", Icon: FaKaggle, color: "#20beff" },
  faStackOverflow: { label: "Stack Overflow", text: "Questions and answers", Icon: FaStackOverflow, color: "#f48024" },
  faBehance: { label: "Behance", text: "My design work", Icon: FaBehance, color: "#1769ff" },
  faMedium: { label: "Medium", text: "Read my articles", Icon: FaMedium, color: "#000000" },
  faYoutube: { label: "YouTube", text: "Watch my videos", Icon: FaYoutube, color: "#ff0000" },
  faXTwitter: { label: "X", text: "Follow me for updates", Icon: FaXTwitter, color: "#000000" },
  faInstagram: { label: "Instagram", text: "See my daily life", Icon: FaInstagram, color: "linear-gradient(45deg, #f09433, #dc2743, #bc1888)" },
  faFacebook: { label: "Facebook", text: "Connect with me", Icon: FaFacebookF, color: "#1877f2" },
  faTiktok: { label: "TikTok", text: "Short videos", Icon: FaTiktok, color: "#010101" },
  faWhatsapp: { label: "WhatsApp", text: "Chat with me", Icon: FaWhatsapp, color: "#25d366" },
  faTelegram: { label: "Telegram", text: "Send me a message", Icon: FaTelegram, color: "#229ed9" },
  faDiscord: { label: "Discord", text: "Join me on Discord", Icon: FaDiscord, color: "#5865f2" },
};
