import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { FaArrowLeft, FaDownload } from "react-icons/fa6";
import Spinner from "../Spinner/Spinner.jsx";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import "./ResumeViewer.scss";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

// Fit the screen, up to a comfortable reading width
const pageWidth = () => Math.min(window.innerWidth - 24, 800);

export default function ResumeViewer({ url, onClose }) {
  const [pages, setPages] = useState(0);
  const [width, setWidth] = useState(pageWidth);

  useEffect(() => {
    const resize = () => setWidth(pageWidth());
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // The phone's back button closes the viewer instead of leaving the site
  useEffect(() => {
    window.history.pushState({ resume: true }, "");
    window.addEventListener("popstate", onClose);
    return () => window.removeEventListener("popstate", onClose);
  }, [onClose]);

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
        <Document
          file={url}
          externalLinkTarget="_blank"
          onLoadSuccess={({ numPages }) => setPages(numPages)}
          loading={<Spinner />}
          error={<p>Couldn’t show the CV here. Use Download instead.</p>}
        >
          {Array.from({ length: pages }, (_, i) => (
            <Page key={i} pageNumber={i + 1} width={width} />
          ))}
        </Document>
      </div>
    </div>
  );
}