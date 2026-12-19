"use client";

import { useEffect } from "react";

// ลงทะเบียน service worker (ทำงานเฉพาะบน production/https หรือ localhost)
export default function PWARegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const register = () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* เงียบไว้ ถ้าลงทะเบียนไม่ได้ก็ไม่เป็นไร */
      });
    };

    // ถ้าหน้าโหลดเสร็จแล้ว register เลย ไม่งั้นรอ event load
    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register);
      return () => window.removeEventListener("load", register);
    }
  }, []);

  return null;
}
