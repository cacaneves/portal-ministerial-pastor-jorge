import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agenda de Eventos | Portal Ministerial",
  description:
    "Confira os próximos seminários, palestras, conferências e estudos bíblicos. Acompanhe o calendário ministerial.",
};

type Evento = {
  day: string;
  month: string;
  year: string;
  title: string;
  location: string;
  type: "presencial" | "online";
  category: "palestra" | "seminario" | "estudo" | "conferencia";
  description: string;
  time: string;
};

const eventos: Evento[] = [
  {
    day: "12",
    month: "Jul",
    year: "2026",
    title: "Seminário de Hebraico Bíblico",
    location: "Igreja Batista Central — São Paulo, SP",
    type: "presencial",
    category: "seminario",
    description:
      "Um dia inteiro mergulhado nas raízes do hebraico bíblico. Aprenda a ler, compreender e aplicar o idioma original do Antigo Testamento.",
    time: "09h00 às 18h00",
  },
  {
    day: "19",
    month: "Jul",
    year: "2026",
    title: "Palestra: As Raízes da Fé",
    location: "Centro Cristão — Rio de Janeiro, RJ",
    type: "presencial",
    category: "palestra",
    description:
      "Uma palestra profunda sobre as origens hebraicas da fé cristã e como esse entendimento transforma nossa leitura das Escrituras.",
    time: "19h00 às 21h30",
  },
  {
    day: "26",
    month: "Jul",
    year: "2026",
    title: "Estudo Bíblico Online: Shemá Israel",
    location: "Online — via Zoom",
    type: "online",
    category: "estudo",
    description:
      "Estudo detalhado sobre o Shemá Israel (Deuteronômio 6:4), a declaração central da fé hebraica e sua influência no Novo Testamento.",
    time: "20h00 às 22h00",
  },
  {
    day: "02",
    month: "Ago",
    year: "2026",
    title: "Conferência de Líderes Cristãos",
    location: "Auditório Betel — Belo Horizonte, MG",
    type: "presencial",
    category: "conferencia",
    description:
      "Conferência voltada para pastores e líderes cristãos com foco no ensino das raízes hebraicas e sua aplicação no ministério.",
    time: "08h00 às 20h00",
  },
  {
    day: "09",
    month: "Ago",
    year: "2026",
    title: "Palestra: Torah e Evangelhos",
    location: "Igreja Presbiteriana — Curitiba, PR",
    type: "presencial",
    category: "palestra",
    description:
      "Como a Torah ilumina os Evangelhos? Uma jornada pela continuidade entre o Antigo e o Novo Testamento.",
    time: "19h30 às 21h30",
  },
  {
    day: "15",
    month: "Ago",
    year: "2026",
    title: "Estudo Bíblico: Torah e Evangelhos",
    location: "Online — via Zoom",
    type: "online",
    category: "estudo",
    description:
      "Estudo aprofundado sobre a relação entre a Torah e os Evangelhos, com análise textual em hebraico e grego.",
    time: "20h00 às 22h00",
  },
  {
    day: "22",
    month: "Ago",
    year: "2026",
    title: "Seminário: Festas Bíblicas de Israel",
    location: "Centro Cristão — Brasília, DF",
    type: "presencial",
    category: "seminario",
    description:
      "As festas bíblicas de Israel e seu cumprimento profético em Cristo. Um olhar hebraico sobre o calendário sagrado.",
    time: "09h00 às 17h00",
  },
  {
    day: "05",
    month: "Set",
    year: "2026",
    title: "Conferência Nacional de Hebraico Bíblico",
    location: "Centro de Convenções — São Paulo, SP",
    type: "presencial",
    category: "conferencia",
    description:
      "O maior evento anual do ministério. Dois dias de ensinamentos, adoração e imersão nas raízes hebraicas da fé cristã.",
    time: "08h00 às 20h00",
  },
];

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
                        `Olá! Tenho interesse no evento "${evento.title}" no dia ${evento.day}/${evento.month}. Poderia me dar mais informações?`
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
