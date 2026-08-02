import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ensino de Hebraico | Portal Ministerial",
  description: "Aprenda hebraico bíblico, grego koinê e aprofunde sua compreensão das Escrituras com o Pastor Jorge Soares.",
};

const waBase = "https://wa.me/5521986345177?text=";

const cursos = [
  {
    icon: "✡",
    title: "Hebraico Bíblico",
    level: "Introdutório ao Avançado",
    desc: "Estudo do hebraico bíblico do Antigo Testamento. Do alfabeto à leitura de textos originais, com foco na compreensão profunda da Palavra de Deus.",
    topics: ["Alfabeto hebraico e pronúncia","Leitura da direita para esquerda","Vocabulário essencial do AT","Raízes e seus significados profundos","Leitura de textos bíblicos no original","Contexto cultural e histórico"],
    wa: waBase + encodeURIComponent("Olá Pastor Jorge! Tenho interesse no curso de Hebraico Bíblico. Poderia me dar mais informações?"),
  },
  {
    icon: "🔤",
    title: "Grego Koinê",
    level: "Introdutório ao Intermediário",
    desc: "O grego do Novo Testamento, idioma no qual foram escritos os Evangelhos e as Epístolas. Compreenda as nuances do texto original.",
    topics: ["Alfabeto grego e pronúncia","Estrutura gramatical básica","Vocabulário do NT","Leitura de textos do NT no original","Comparação com traduções modernas","Aprofundamento exegético"],
    wa: waBase + encodeURIComponent("Olá Pastor Jorge! Tenho interesse no curso de Grego Koinê. Poderia me dar mais informações?"),
  },
  {
    icon: "📖",
    title: "Língua Portuguesa Bíblica",
    level: "Todos os níveis",
    desc: "Estudo aprofundado da língua portuguesa aplicada à leitura e interpretação bíblica, com foco na precisão exegética e hermenêutica.",
    topics: ["Hermenêutica e exegese bíblica","Análise de traduções da Bíblia","Comparação entre versões","Técnicas de estudo bíblico","Redação e interpretação teológica","Contexto literário das Escrituras"],
    wa: waBase + encodeURIComponent("Olá Pastor Jorge! Tenho interesse no curso de Língua Portuguesa Bíblica. Poderia me dar mais informações?"),
  },
];

const porqueAprender = [
  { icon: "🔍", title: "Compreensão Mais Profunda", desc: "As nuances do hebraico e grego revelam significados que as traduções não conseguem capturar completamente." },
  { icon: "🌱", title: "Fé Transformada", desc: "Conhecer as línguas originais transforma a forma como você lê, ora e vive a Palavra de Deus." },
  { icon: "🏛️", title: "Contexto Cultural", desc: "Entender o mundo bíblico — seus costumes, idiomas e cultura — ilumina cada passagem das Escrituras." },
  { icon: "✝️", title: "Jesus em Seu Contexto", desc: "Jesus viveu, ensinou e citou as Escrituras em hebraico e aramaico. Conhecer essas línguas aproxima você do Messias." },
];

const formatos = [
  {
    icon: "🏛️",
    title: "Presencial nas Igrejas",
    desc: "Seminários e cursos realizados diretamente na sua igreja ou comunidade cristã, com aulas práticas e interativas.",
    details: ["Duração variável: 1 dia a múltiplos encontros", "Para grupos a partir de 10 pessoas", "Material de apoio incluso"],
  },
  {
    icon: "🖥️",
    title: "Online via Zoom",
    desc: "Estudos bíblicos e aulas ao vivo pelo Zoom, com interação em tempo real e gravação disponível para revisão.",
    details: ["Encontros semanais ou intensivos", "Acesso de qualquer lugar do Brasil", "Gravações disponíveis"],
  },
  {
    icon: "📅",
    title: "Seminários Intensivos",
    desc: "Imersões de 1 a 2 dias focadas em um tema específico, ideal para conferências e eventos ministeriais.",
    details: ["Formato intensivo de 6h a 16h", "Certificado de participação", "Ideal para líderes e pastores"],
  },
];



const credenciais = [
  { icon: "🎓", text: "Seminário Unido (hoje em Mesquita, RJ) — Formação Teológica concluída em 1981" },
  { icon: "🏛️", text: "UERJ — Curso de Grego-Português concluído em 1996" },
  { icon: "✡", text: "Mais de 25 anos de ensino de hebraico bíblico em igrejas e seminários" },
  { icon: "📍", text: "Peniel da Tijuca, Maranata da Tijuca, ADIG, CBN Ilha do Governador e Seminário de Três Rios" },
];

const waContato = waBase + encodeURIComponent("Olá Pastor Jorge! Tenho interesse em agendar um curso de hebraico bíblico para minha igreja. Poderia me dar mais informações?");

export default function HebraicoPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-navy-medium py-16 px-6 text-center border-b border-gold/15">
          <p className="section-label">Línguas Bíblicas</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream-light font-bold mb-4">
            Ensino de Hebraico Bíblico
          </h1>
          <p className="text-cream-muted text-base max-w-xl mx-auto leading-relaxed">
            Aprenda as línguas originais das Escrituras com o Pastor Jorge Soares
            — formado em Hebraico Bíblico e Grego-Português pela UERJ.
          </p>
        </section>

        <section className="bg-navy py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="section-label">A importância</p>
            <h2 className="section-title">Por que aprender as línguas bíblicas?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {porqueAprender.map((p) => (
                <div key={p.title} className="bg-navy-light border border-gold/15 rounded-xl p-6 flex gap-5 items-start hover:border-gold/40 transition-colors">
                  <div className="text-3xl shrink-0">{p.icon}</div>
                  <div>
                    <h3 className="font-serif text-cream-light text-lg font-semibold mb-2">{p.title}</h3>
                    <p className="text-cream-muted/70 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy-light py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="section-label">O que ensinamos</p>
            <h2 className="section-title">Cursos Disponíveis</h2>
            <div className="flex flex-col gap-6">
              {cursos.map((c) => (
                <div key={c.title} className="bg-navy border border-gold/15 rounded-xl overflow-hidden hover:border-gold/40 transition-colors">
                  <div className="flex flex-col md:flex-row">
                    <div className="bg-navy-medium md:w-56 flex flex-row md:flex-col items-center justify-center gap-3 md:gap-2 px-6 py-6 border-b md:border-b-0 md:border-r border-gold/15">
                      <div className="text-4xl">{c.icon}</div>
                      <div className="text-center">
                        <p className="font-serif text-cream-light font-semibold text-lg leading-tight">{c.title}</p>
                        <p className="text-xs text-gold mt-1">{c.level}</p>
                      </div>
                    </div>
                    <div className="flex-1 p-6">
                      <p className="text-cream-muted/80 text-sm leading-relaxed mb-4">{c.desc}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {c.topics.map((t) => (
                          <div key={t} className="flex items-start gap-2 text-xs text-cream-muted/60">
                            <span className="text-gold mt-0.5 shrink-0">✦</span>
                            {t}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-center px-6 py-5 border-t md:border-t-0 md:border-l border-gold/15">
                      <a href={c.wa} target="_blank" rel="noopener noreferrer"
                        className="bg-gold font-semibold text-sm px-5 py-2.5 rounded-md hover:bg-gold-light transition-colors whitespace-nowrap"
                        style={{ color: "#0D1B2A" }}>
                        Tenho Interesse
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="section-label">Como funciona</p>
            <h2 className="section-title">Formatos de Ensino</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {formatos.map((f) => (
                <div key={f.title} className="bg-navy-light border border-gold/15 rounded-xl p-7 flex flex-col gap-4 hover:border-gold/40 transition-colors">
                  <div className="text-4xl">{f.icon}</div>
                  <h3 className="font-serif text-cream-light text-lg font-semibold">{f.title}</h3>
                  <p className="text-cream-muted/70 text-sm leading-relaxed">{f.desc}</p>
                  <ul className="flex flex-col gap-2 mt-auto pt-4 border-t border-gold/10">
                    {f.details.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs text-cream-muted/60">
                        <span className="text-gold shrink-0">✦</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy-light py-16 px-6">
          <div className="max-w-3xl mx-auto mb-10">
            <img
              src="/pastor-jorge-3.png"
              alt="Pastor Jorge Soares estudando hebraico"
              className="w-full rounded-xl object-cover"
              style={{ maxHeight: "400px", objectPosition: "center top" }}

            />
          </div>
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label">Formação</p>
            <h2 className="section-title">Credenciais do Professor</h2>
            <div className="flex flex-col gap-4">
              {credenciais.map((c) => (
                <div key={c.text} className="bg-navy border border-gold/15 rounded-xl p-5 flex gap-4 items-start text-left">
                  <span className="text-2xl shrink-0">{c.icon}</span>
                  <p className="text-cream-muted/80 text-sm leading-relaxed">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gold py-16 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold mb-3" style={{ color: "#0D1B2A" }}>
              Leve o Ensino para sua Igreja
            </h2>
            <p className="text-sm mb-8 leading-relaxed" style={{ color: "#2a1a00" }}>
              Entre em contato com o Pastor Jorge Soares e agende um curso,
              seminário ou estudo de hebraico bíblico para sua comunidade.
            </p>
            <a href={waContato} target="_blank" rel="noopener noreferrer"
              className="inline-block font-semibold px-8 py-3 rounded-md text-sm transition-colors"
              style={{ backgroundColor: "#0D1B2A", color: "#D4AF37" }}>
              Falar com o Pastor Jorge
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}