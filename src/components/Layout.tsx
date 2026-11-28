import { Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ScrollToTop } from "./ScrollToTop";

/** Casca comum a todas as rotas: header fixo, conteúdo e rodapé. */
export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <ScrollToTop />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:border focus:border-ink focus:bg-paper focus:px-5 focus:py-3 focus:font-sans focus:text-label focus:uppercase focus:tracking-label"
      >
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
