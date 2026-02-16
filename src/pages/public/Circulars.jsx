import React, { useState } from "react";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";

const circularsData = [
  {
    id: 1,
    title: "Legal Policy",
    date: "10 Feb 2026",
    file: "/pdfs/Risk_Management.pdf",
  },
  {
    id: 2,
    title: "Member Policy",
    date: "02 Feb 2026",
    file: "/pdfs/Risk_Management.pdf",
  },
  {
    id: 3,
    title: "Risk-Management policy",
    date: "20 Jan 2026",
    file: "/pdfs/Risk_Management.pdf",
  },
   {
    id: 4,
    title: "Trading Technology & Operation Policy",
    date: "20 Jan 2026",
    file: "/pdfs/Risk_Management.pdf",
  },
   {
    id: 5,
    title: "Settlement Policy",
    date: "20 Jan 2026",
    file: "/pdfs/Risk_Management.pdf",
  },
   {
    id: 6,
    title: "Delivery Policy",
    date: "20 Jan 2026",
    file: "/pdfs/Risk_Management.pdf",
  },
   {
    id: 7,
    title: "Custody Policy",
    date: "20 Jan 2026",
    file: "/pdfs/Risk_Management.pdf",
  },
   {
    id: 8,
    title: "Quality Policy",
    date: "20 Jan 2026",
    file: "/pdfs/Risk_Management.pdf",
  },
];

function Circulars() {
  const [selectedPdf, setSelectedPdf] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Company Circulars
        </h1>

        <div className="space-y-4">
          {circularsData.map((circular) => (
            <div
              key={circular.id}
              className="bg-white shadow-md rounded-xl p-6 flex justify-between items-center hover:shadow-lg transition"
            >
              <div>
                <h2 className="text-lg font-semibold text-gray-700">
                  {circular.title}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Issued on: {circular.date}
                </p>
              </div>

              <button
                onClick={() => setSelectedPdf(circular.file)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                View
              </button>
            </div>
          ))}
        </div>
      </div>

     
      {selectedPdf && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl overflow-hidden w-11/12 max-w-4xl h-4/5 relative">
            <button
              onClick={() => setSelectedPdf(null)}
              className="absolute top-3 right-3 text-white bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Close
            </button>
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
              <Viewer fileUrl={selectedPdf} />
            </Worker>
          </div>
        </div>
      )}
    </div>
  );
}
export default Circulars;
