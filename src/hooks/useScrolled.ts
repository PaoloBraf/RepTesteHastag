import { useEffect, useState } from "react";

/** Informa se a página já rolou além do limite dado. Usado pelo header. */
export function useScrolled(limite = 24): boolean {
  const [passou, setPassou] = useState(false);

  useEffect(() => {
    const aoRolar = () => setPassou(window.scrollY > limite);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, [limite]);

  return passou;
}
