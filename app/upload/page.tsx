"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const router = useRouter();

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) router.push("/login"); // redirect if not logged in
  // }, []);

  return <h1 className="text-center mt-20">Upload Page (Protected)</h1>;
}
