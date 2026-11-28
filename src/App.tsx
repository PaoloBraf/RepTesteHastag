import { Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { Layout } from "@/components/Layout";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import Contato from "@/pages/Contato";
import Home from "@/pages/Home";
import NaoEncontrada from "@/pages/NaoEncontrada";
import ProjetoDetalhe from "@/pages/ProjetoDetalhe";
import Projetos from "@/pages/Projetos";
import Servicos from "@/pages/Servicos";
import Sobre from "@/pages/Sobre";

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/projetos/:slug" element={<ProjetoDetalhe />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>

      {/* Toast minimalista, alinhado à paleta do estúdio */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          unstyled: true,
          classNames: {
            toast:
              "flex w-full gap-3 border border-sand bg-paper px-6 py-5 font-sans text-sm text-ink shadow-none",
            title: "font-sans text-label uppercase tracking-label text-ink",
            description: "mt-2 font-sans text-sm leading-relaxed text-stone",
          },
        }}
      />
    </>
  );
}
