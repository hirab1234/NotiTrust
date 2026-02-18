"use client";

import { useState } from "react";

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];

    if (selected && selected.type === "application/pdf") {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
    } else {
      alert("Please select a PDF file");
      setFile(null);
      setPreview(null);
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to upload");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/upload-pdf", {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${token}`, // ✅ Add JWT token
        },
      });

      const data = await res.json();

      if (res.ok) {
        const prediction = data?.results?.[0]?.prediction || "unknown";
        setResult(prediction);
        setFile(null);
        setPreview(null);
      } else {
        alert(data.detail || "Upload failed."); // show backend error
      }
    } catch (error) {
      console.error(error);
      alert("Upload error.");
    } finally {
      setUploading(false);
    }
  };

  return (
  <div
    className="min-h-screen flex items-center justify-center bg-cover bg-center relative p-6"
    style={{ backgroundImage: "url('/backgroundimage.png')" }}
  >
    {/* Light overlay to brighten background */}
    <div className="absolute inset-0 bg-black/35" />


    {/* Content Card */}
    <div className="relative bg-white/40 shadow-2xl rounded-2xl p-8 w-full max-w-md border border-gray-300">
      
      <h1 className="text-4xl font-extrabold mb-6 text-center text-gray-900 drop-shadow">
        Upload Notification for Verification
      </h1>

      <div
        className="border-2 border-dashed border-gray-500 p-6 rounded-xl text-center cursor-pointer hover:border-indigo-600 transition font-extrabold text-gray-800 bg-white"
        onClick={() => document.getElementById('fileInput')?.click()}
      >
        {file ? (
          <p className="font-extrabold">{file.name}</p>
        ) : (
          <p className="font-extrabold">
            Click here or drag your PDF to upload
          </p>
        )}

        <input
          id="fileInput"
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {preview && (
        <div className="mt-4">
          <iframe
            src={preview}
            className="w-full h-48 border-2 rounded-lg"
            title="PDF Preview"
          />
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={!file || uploading}
        className="mt-6 w-full bg-purple-900 text-white py-3 rounded-xl font-extrabold text-lg hover:bg-purple-800 transition disabled:opacity-50 shadow-lg"
      >
        {uploading ? "Uploading..." : "Upload PDF"}
      </button>

      {result && (
        <div className="mt-6 text-center bg-gray-100 rounded-xl p-4 font-extrabold text-2xl shadow-inner">
          Result:{" "}
          <span
            className={
              result.toLowerCase() === "fake"
                ? "text-red-600"
                : "text-green-600"
            }
          >
            {result.toUpperCase()}
          </span>
        </div>
      )}
    </div>
  </div>
);
}