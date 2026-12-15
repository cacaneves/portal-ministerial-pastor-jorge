import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Metadata } from "next";
import { proximosEventos, type Evento } from "@/data/eventos";

// Atualiza a página a cada hora, para eventos passados saírem sozinhos
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Agenda de Eventos",
  description:
    "Confira os próximos seminários, palestras, conferências e estudos bíblicos. Acompanhe o calendário ministerial.",
};

const categoryColors: Record<Evento["category"], string> = {
  palestra: "bg-blue-900/40 text-blue-300 border-blue-700/40",
  seminario: "bg-gold/10 text-gold border-gold/30",
  estudo: "bg-green-900/40 text-green-300 border-green-700/40",
  conferencia: "bg-purple-900/40 text-purple-300 border-purple-700/40",
};

const categoryLabels: Record<Evento["category"], string> = {
  palestra: "Palestra",
  seminario: "Seminário",
  estudo: "Estudo Bíblico",
  conferencia: "Conferência",
};

export default function AgendaPage() {
  const eventos = proximosEventos();

  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="bg-navy-medium py-16 px-6 text-center border-b border-gold/15">
          <p className="section-label">Calendário Ministerial</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream-light font-bold mb-4">
            Agenda de Eventos
          </h1>
          <p className="text-cream-muted text-base max-w-xl mx-auto leading-relaxed">
            Acompanhe os próximos seminários, palestras, conferências e estudos
            bíblicos. Leve o ensino das raízes hebraicas para sua cidade.
          </p>
        </section>

        {/* LEGENDA */}
        <section className="bg-navy py-6 px-6 border-b border-gold/10">
          <div className="max-w-5xl mx-auto flex flex-wrap gap-3 justify-center">
            {(Object.keys(categoryLabels) as Evento["category"][]).map((cat) => (
              <span
                key={cat}
                className={`text-xs px-3 py-1 rounded-full border ${categoryColors[cat]}`}
              >
                {categoryLabels[cat]}
              </span>
            ))}
            <span className="text-xs px-3 py-1 rounded-full border bg-navy-light text-cream-muted border-cream-muted/20">
              📍 Presencial
            </span>
            <span className="text-xs px-3 py-1 rounded-full border bg-navy-light text-cream-muted border-cream-muted/20">
              🖥️ Online
            </span>
          </div>
        </section>

        {/* EVENTOS */}
        <section className="bg-navy py-16 px-6">
          <div className="max-w-5xl mx-auto flex flex-col gap-6">
            {eventos.length === 0 && (
              <div className="bg-navy-light border border-gold/15 rounded-xl p-10 text-center">
                <p className="font-serif text-xl text-cream-light mb-2">
                  Novos eventos em breve
                </p>
                <p className="text-sm text-cream-muted/70 leading-relaxed max-w-md mx-auto">
                  No momento não há eventos agendados. Quer levar uma palestra ou
                  seminário para a sua igreja? Fale com o Pastor Jorge.
                </p>
              </div>
            )}
            {eventos.map((evento) => (
              <div
                key={evento.title + evento.day}
                className="bg-navy-light border border-gold/15 rounded-xl overflow-hidden hover:border-gold/40 transition-colors"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Data */}
                  <div className="bg-navy-medium md:w-32 flex flex-row md:flex-col items-center justify-center gap-3 md:gap-1 px-6 py-5 md:py-8 border-b md:border-b-0 md:border-r border-gold/15">
                    <p className="font-serif text-4xl font-bold text-gold leading-none">
                      {evento.day}
                    </p>
                    <div className="text-center">
                      <p className="text-xs uppercase tracking-widest text-cream-muted/60">
                        {evento.month}
                      </p>
                      <p className="text-xs text-cream-muted/40">{evento.year}</p>
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="flex-1 p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span
                        className={`text-xs px-2.5 py-0.5 rounded-full border ${categoryColors[evento.category]}`}
                      >
                        {categoryLabels[evento.category]}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full border bg-navy text-cream-muted/60 border-cream-muted/15">
                        {evento.type === "online" ? "🖥️ Online" : "📍 Presencial"}
                      </span>
                    </div>

                    <h2 className="font-serif text-cream-light text-xl font-semibold mb-2">
                      {evento.title}
                    </h2>

                    <p className="text-cream-muted/70 text-sm leading-relaxed mb-4">
                      {evento.description}
                    </p>

                    <div className="flex flex-wrap gap-4 text-xs text-cream-muted/50">
                      <span>🕐 {evento.time}</span>
                      <span>
                        {evento.type === "online" ? "🖥️" : "📍"} {evento.location}
                      </span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-center px-6 py-5 border-t md:border-t-0 md:border-l border-gold/15">
                    <a
                      href={`https://wa.me/5521986345177?text=${encodeURIComponent(
                        `Olá! Tenho interesse no evento "${evento.title}" no dia ${evento.day}/${evento.month}/${evento.year}. Poderia me dar mais informações?`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gold text-navy font-semibold text-sm px-5 py-2.5 rounded-md hover:bg-gold-light transition-colors whitespace-nowrap"
                      style={{ color: "#0D1B2A" }}
                    >
                      Tenho Interesse
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA CONVITE */}
        <section className="bg-gold py-16 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold mb-3" style={{ color: "#0D1B2A" }}>
              Convide para sua Cidade
            </h2>
            <p className="text-sm mb-8 leading-relaxed" style={{ color: "#2a1a00" }}>
              Quer levar o ensino de hebraico bíblico e palestras ministeriais
              para sua igreja ou cidade? Entre em contato e verifique
              disponibilidade.
            </p>
            <a
              href="/contato"
              className="inline-block bg-navy-DEFAULT font-semibold px-8 py-3 rounded-md text-sm hover:bg-navy-medium transition-colors"
              style={{ color: "#D4AF37" }}
            >
              Entrar em Contato
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
