"use client";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

interface Props {
  targetId: string;
}

export default function PDFButton({ targetId }: Props) {
  async function downloadPDF() {
    try {
      const element = document.getElementById(targetId);

      if (!element) {
        alert("Target not found.");
        return;
      }

      console.log("Generating canvas...");

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: true,
        backgroundColor: "#0f172a",
      });

      console.log("Canvas created.");

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");

      const width = 210;
      const height = (canvas.height * width) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, width, height);

      pdf.save("Investment-Report.pdf");
    } catch (err) {
      console.error(err);
      alert(String(err));
    }
  }

  return (
    <button
      onClick={downloadPDF}
      className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold hover:bg-cyan-600"
    >
      Download PDF
    </button>
  );
}