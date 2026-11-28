import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Leva a página ao topo a cada troca de rota, sem animação. */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}
