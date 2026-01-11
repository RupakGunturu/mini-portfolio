"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "react-toastify";

export default function ToastHandler() {
    const searchParams = useSearchParams();
    const hasShownToast = useRef(false);

    useEffect(() => {
        if (hasShownToast.current) return;

        const success = searchParams.get("success");

        if (success === "true") {
            hasShownToast.current = true;
            toast.success("✅ Message sent successfully!", {
                position: "top-center",
                autoClose: 3000,
            });
            // Clean up URL
            window.history.replaceState({}, '', '/');
        } else if (success === "false") {
            hasShownToast.current = true;
            toast.error("❌ Something went wrong!", {
                position: "top-center",
                autoClose: 3000,
            });
            // Clean up URL
            window.history.replaceState({}, '', '/');
        }
    }, [searchParams]);

    return null;
}
