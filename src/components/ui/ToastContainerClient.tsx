"use client";

import dynamic from "next/dynamic";

// Dynamically import ToastContainer with SSR disabled to reduce initial JavaScript payload
// and improve Time to Interactive (TTI), as toasts are only needed on the client-side.
const ToastContainer = dynamic(
  () => import("react-toastify").then((mod) => mod.ToastContainer),
  { ssr: false }
);

export default ToastContainer;
