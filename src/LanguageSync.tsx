import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function LanguageSync() {
  const location = useLocation();
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  useEffect(() => {
    const { pathname } = location;
    const wantKK = pathname === "/kk" || pathname.startsWith("/kk/");
    const desired = wantKK ? "kk" : "ru";

    if (i18n.language !== desired) {
      i18n.changeLanguage(desired);
      try { localStorage.setItem("lang", desired); } catch { void 0; }
    }

    // Normalize accidental '/ru' to '/'
    if (pathname === "/ru" || pathname.startsWith("/ru/")) {
      navigate(pathname.replace(/^\/ru/, ""), { replace: true });
    }
  }, [location, i18n, navigate]);

  return null;
}
