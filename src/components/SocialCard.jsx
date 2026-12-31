import { FaChevronRight } from "react-icons/fa6";

export default function SocialCard({ url, label, text, Icon, color, onClick }) {
  return (
    <li>
      <a href={url} onClick={onClick} target="_blank" rel="me noopener noreferrer">
        <span className="icon" style={{ background: color }}>
          <Icon aria-hidden="true" />
        </span>
        <span className="text">
          <strong>{label}</strong>
          <small>{text}</small>
        </span>
        <FaChevronRight aria-hidden="true" />
      </a>
    </li>
  );
}
