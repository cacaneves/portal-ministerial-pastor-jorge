import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vídeos | Portal Ministerial",
  description:
    "Assista às aulas e ensinamentos do Pastor Jorge Soares sobre hebraico bíblico, raízes da fé cristã e estudos bíblicos.",
};

const videos = [
  {
    id: "yGMNW1eqhOg",
    title: "Aula de Hebraico Bíblico",
    category: "Hebraico Bíblico",
    desc: "Ensinamento do Pastor Jorge Soares sobre hebraico bíblico — COGIC Brasil Word Missions.",
  },
  {
    id: "taVsPJiukqE",
    title: "Ensino Bíblico",
    category: "Estudo Bíblico",
    desc: "Estudo bíblico ministrado pelo Pastor Jorge Soares.",
  },
  {
    id: "Zzr6WGkHU0Q",
    title: "Ensino das Raízes Hebraicas",
    category: "Hebraico Bíblico",
    desc: "Pastor Jorge Soares ministrando sobre as raízes hebraicas da fé cristã.",
  },
  {
    id: "W2pGQsiHTsw",
    title: "Palestra Ministerial",
    category: "Palestra",
    desc: "Palestra ministerial do Pastor Jorge Soares.",
  },
  {
    id: "DOr-H4Wdrh4",
    title: "Transmissão ao Vivo",
    category: "Ao Vivo",
    desc: "Transmissão ao vivo com o Pastor Jorge Soares.",
  },
];

const playlist = "PLwVTILQRJQSIrYJDqPAWeSD6d9gG1yJ8w";

const categoryColors: Record<string, string> = {
  "Hebraico Bíblico": "bg-gold/10 text-gold border-gold/30",
  "Estudo Bíblico": "bg-green-900/40 text-green-300 border-green-700/40",
  "Palestra": "bg-blue-900/40 text-blue-300 border-blue-700/40",
  "Ao Vivo": "bg-red-900/40 text-red-300 border-red-700/40",
};

export default function VideosPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* HERO */}
        <section className="bg-navy-medium py-16 px-6 text-center border-b border-gold/15">
          <p className="section-label">Ensinamentos</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream-light font-bold mb-4">
            Vídeos e Aulas
          </h1>
          <p className="text-cream-muted text-base max-w-xl mx-auto leading-relaxed">
            Assista aos ensinamentos do Pastor Jorge Soares sobre hebraico
            bíblico, raízes da fé cristã e estudos bíblicos.
          </p>
        </section>

        {/* VÍDEOS */}
        <section className="bg-navy py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="section-label">Aulas e Palestras</p>
            <h2 className="section-title">Ensinamentos em Vídeo</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {videos.map((v) => (
                <div
                  key={v.id}
                  className="bg-navy-light border border-gold/15 rounded-xl overflow-hidden hover:border-gold/40 transition-colors"
                >
                  {/* Player do YouTube */}
                  <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                    <iframe
                      className="absolute top-0 left-0 w-full h-full"
                      src={"https://www.youtube.com/embed/" + v.id}
                      title={v.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <span className={"text-xs px-2.5 py-0.5 rounded-full border mb-3 inline-block " + (categoryColors[v.category] || "bg-navy text-cream-muted border-cream-muted/20")}>
                      {v.category}
                    </span>
                    <h3 className="font-serif text-cream-light text-lg font-semibold mb-2">
                      {v.title}
                    </h3>
                    <p className="text-cream-muted/70 text-sm leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PLAYLIST */}
        <section className="bg-navy-light py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <p className="section-label">Playlist Completa</p>
            <h2 className="section-title">Todos os Ensinamentos</h2>
            <div className="bg-navy border border-gold/15 rounded-xl overflow-hidden">
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={"https://www.youtube.com/embed/videoseries?list=" + playlist}
                  title="Playlist Pastor Jorge Soares"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
            <p className="text-cream-muted/50 text-xs text-center mt-4">
              Playlist completa de ensinamentos do Pastor Jorge Soares
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gold py-16 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold mb-3" style={{ color: "#0D1B2A" }}>
              Quer aprender pessoalmente?
            </h2>
            <p className="text-sm mb-8 leading-relaxed" style={{ color: "#2a1a00" }}>
              Agende uma palestra ou curso de hebraico bíblico com o Pastor
              Jorge Soares para sua igreja ou comunidade.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="/contato"
                className="inline-block font-semibold px-8 py-3 rounded-md text-sm transition-colors"
                style={{ backgroundColor: "#0D1B2A", color: "#D4AF37" }}>
                Entrar em Contato
              </a>
              <a href="/agenda"
                className="inline-block font-semibold px-8 py-3 rounded-md text-sm transition-colors"
                style={{ backgroundColor: "transparent", color: "#0D1B2A", border: "1px solid #0D1B2A" }}>
                Ver Agenda
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}