import { useEffect, useState } from "react";
import { FaArrowLeft, FaDownload } from "react-icons/fa6";
import "./ResumeViewer.scss";

// Cloudinary turns each PDF page into a picture, which every phone can show
const pageUrl = (url, page) => url.replace("/upload/", `/upload/pg_${page},w_1400,q_auto,f_jpg/`);

export default function ResumeViewer({ url, onClose }) {
  const [count, setCount] = useState(1);
  const [failed, setFailed] = useState(false);

  // The phone's back button closes the viewer instead of leaving the site
  useEffect(() => {
    window.history.pushState({ resume: true }, "");
    window.addEventListener("popstate", onClose);
    return () => window.removeEventListener("popstate", onClose);
  }, [onClose]);

  const handleError = (page) => {
    if (page === 1) setFailed(true);
    else setCount(page - 1); // past the last page
  };

  return (
    <div className="resume" role="dialog" aria-modal="true" aria-label="Resume">
      <div className="resume-bar">
        <button onClick={() => window.history.back()}>
          <FaArrowLeft aria-hidden="true" /> Back
        </button>
        <a href={url.replace("/upload/", "/upload/fl_attachment/")}>
          <FaDownload aria-hidden="true" /> Download
        </a>
      </div>

      <div className="resume-pages">
        {failed ? (
          <p>Couldn’t show the CV here. Use Download instead.</p>
        ) : (
          Array.from({ length: count }, (_, i) => i + 1).map((page) => (
            <img
              key={page}
              src={pageUrl(url, page)}
              alt={`CV page ${page}`}
              onLoad={() => setCount((c) => Math.max(c, page + 1))}
              onError={() => handleError(page)}
            />
          ))
        )}
      </div>
    </div>
  );
}