import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Newsletter from "@/components/Newsletter";
const services = [
  {
    icon: "🎤",
    title: "Palestras",
    desc: "Conferências e seminários bíblicos para igrejas, líderes e comunidades cristãs.",
    href: "/palestras",
  },
  {
    icon: "✡",
    title: "Ensino de Hebraico",
    desc: "Aulas e estudos das raízes hebraicas, introdução ao Hebraico Bíblico, Grego Koinê e Língua Portuguesa, promovendo uma compreensão mais profunda da Palavra.",
    href: "/hebraico",
  },
  {
    icon: "📅",
    title: "Agenda de Eventos",
    desc: "Acompanhe os próximos seminários, retiros e conferências ministeriais.",
    href: "/agenda",
  },
];

const events = [
  {
    day: "12",
    month: "Jul",
    title: "Seminário de Hebraico Bíblico",
    location: "Igreja Batista Central — São Paulo",
    type: "presencial",
  },
  {
    day: "19",
    month: "Jul",
    title: "Palestra: As Raízes da Fé",
    location: "Centro Cristão — Rio de Janeiro",
    type: "presencial",
  },
  {
    day: "02",
    month: "Ago",
    title: "Conferência de Líderes Cristãos",
    location: "Auditório Betel — Belo Horizonte",
    type: "presencial",
  },
  {
    day: "15",
    month: "Ago",
    title: "Estudo Bíblico: Torah e Evangelhos",
    location: "Online — via Zoom",
    type: "online",
  },
];

const audience = [
  { icon: "⛪", label: "Pastores" },
  { icon: "👑", label: "Líderes Cristãos" },
  { icon: "🏛️", label: "Igrejas" },
  { icon: "🎓", label: "Estudantes de Teologia" },
  { icon: "✡", label: "Interessados em Hebraico Bíblico" },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* ── HERO ── */}
        <section className="bg-navy-medium py-20 md:py-28 text-center px-6 relative overflow-hidden">
          {/* Decorative background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-3xl" />
          </div>

          <p className="section-label tracking-[4px] mb-5">Ministério Bíblico</p>

          <h1 className="font-serif text-4xl md:text-6xl font-bold text-cream-light leading-tight mb-5 relative">
            Ensino de{" "}
            <span className="text-gold">Hebraico Bíblico</span>
            <br />
            Palestras e Estudos
          </h1>

          <p className="text-cream-muted text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Aprofunde sua fé através do estudo das raízes hebraicas, palestras
            ministeriais e eventos de enriquecimento espiritual.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/agenda" className="btn-primary">
              Ver Agenda de Eventos
            </Link>
            <Link href="/sobre" className="btn-outline">
              Conhecer o Ministério
            </Link>
          </div>

          {/* Divider */}
          <div className="w-14 h-0.5 bg-gold/40 mx-auto mt-16" />
        </section>

        {/* ── PÚBLICO-ALVO ── */}
        <section className="bg-navy py-14 px-6">
          <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8">
            {audience.map((a) => (
              <div key={a.label} className="flex flex-col items-center gap-2 text-center">
                <div className="w-14 h-14 rounded-full bg-navy-light border border-gold/25 flex items-center justify-center text-2xl">
                  {a.icon}
                </div>
                <span className="text-xs text-cream-muted">{a.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── SERVIÇOS ── */}
        <section className="bg-navy-light py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="section-label">O que oferecemos</p>
            <h2 className="section-title">Ministério e Ensino</h2>

            <div className="grid md:grid-cols-3 gap-6">
              {services.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="bg-navy border border-gold/20 rounded-xl p-7 text-center hover:border-gold/50 transition-colors group"
                >
                  <div className="text-4xl mb-4">{s.icon}</div>
                  <h3 className="font-serif text-cream-light text-lg mb-2 group-hover:text-gold transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-cream-muted/70 leading-relaxed">{s.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── AGENDA ── */}
        <section className="bg-navy py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="section-label">Calendário</p>
            <h2 className="section-title">Próximos Eventos</h2>

            <div className="grid md:grid-cols-2 gap-4">
              {events.map((e) => (
                <div
                  key={e.title}
                  className="bg-navy-light border-l-4 border-gold rounded-r-xl p-5 flex gap-5 items-start hover:bg-navy-medium transition-colors"
                >
                  <div className="text-center min-w-[48px]">
                    <p className="font-serif text-3xl font-bold text-gold leading-none">{e.day}</p>
                    <p className="text-xs uppercase tracking-wider text-cream-muted/60 mt-1">{e.month}</p>
                  </div>
                  <div>
                    <p className="text-cream-light text-sm font-medium mb-1">{e.title}</p>
                    <p className="text-xs text-cream-muted/60">
                      {e.type === "online" ? "🖥️" : "📍"} {e.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link href="/agenda" className="btn-outline">
                Ver agenda completa
              </Link>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="bg-gold py-16 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl text-navy font-bold mb-3">
              Convide o Pastor para sua Igreja
            </h2>
            <p className="text-navy/70 text-sm mb-8 leading-relaxed">
              Leve o ensino de hebraico bíblico e palestras ministeriais para sua
              comunidade. Entre em contato e agende uma visita.
            </p>
            <Link
              href="/contato"
              className="inline-block bg-navy text-gold font-semibold px-8 py-3 rounded-md text-sm hover:bg-navy-medium transition-colors"
            >
              Entrar em Contato
            </Link>
          </div>
        </section>
      </main>
      <Newsletter />       
      <Footer />
      <WhatsAppButton />
    </>
  );
}
