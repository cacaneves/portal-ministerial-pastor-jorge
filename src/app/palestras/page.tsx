import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Palestras | Portal Ministerial",
  description:
    "Conheça as palestras e seminários ministeriais disponíveis para sua igreja ou evento. Temas bíblicos, hebraico e liderança cristã.",
};

type Palestra = {
  title: string;
  category: string;
  duration: string;
  audience: string;
  description: string;
  topics: string[];
  icon: string;
};

const palestras: Palestra[] = [
  {
    icon: "✡",
    title: "As Raízes Hebraicas da Fé Cristã",
    category: "Hebraico Bíblico",
    duration: "2h a 3h",
    audience: "Igrejas, líderes e leigos",
    description:
      "Uma jornada pelas raízes hebraicas do Novo Testamento. Como o contexto cultural e linguístico do primeiro século transforma nossa compreensão do Evangelho.",
    topics: [
      "O contexto judaico de Jesus",
      "Palavras-chave em hebraico",
      "Festas bíblicas e seu cumprimento em Cristo",
      "A continuidade entre os Testamentos",
    ],
  },
  {
    icon: "📖",
    title: "Torah e Evangelhos: Uma Leitura Integrada",
    category: "Estudo Bíblico",
    duration: "2h a 4h",
    audience: "Pastores, líderes e seminaristas",
    description:
      "Como a Torah ilumina os Evangelhos? Uma análise profunda da continuidade entre Moisés e Jesus, mostrando que o Novo Testamento é a plena expressão do Antigo.",
    topics: [
      "Sermão do Monte e a Torah",
      "Citações do AT no NT",
      "Tipologia mosaica em Cristo",
      "O Pentateuco como chave hermenêutica",
    ],
  },
  {
    icon: "🕎",
    title: "Festas Bíblicas de Israel",
    category: "Hebraico Bíblico",
    duration: "3h a 6h",
    audience: "Igrejas e comunidades cristãs",
    description:
      "As sete festas bíblicas de Israel e seu cumprimento profético em Jesus Cristo. Uma revelação do plano redentor de Deus inscrito no calendário sagrado.",
    topics: [
      "Pessach (Páscoa) e a Cruz",
      "Shavuot (Pentecostes) e o Espírito",
      "Rosh Hashaná e a Segunda Vinda",
      "Yom Kippur e a Expiação",
      "Sukkot e o Reino",
    ],
  },
  {
    icon: "👑",
    title: "Liderança Segundo o Modelo Bíblico",
    category: "Liderança",
    duration: "2h a 3h",
    audience: "Pastores e líderes cristãos",
    description:
      "O modelo de liderança servil apresentado nas Escrituras, com base no conceito hebraico de Talmidim — discipulado à maneira de Jesus.",
    topics: [
      "O líder como servo",
      "Discipulado no modelo hebraico",
      "Autoridade e humildade",
      "Formação de líderes bíblicos",
    ],
  },
  {
    icon: "🔤",
    title: "Introdução ao Hebraico Bíblico",
    category: "Curso / Seminário",
    duration: "6h a 8h",
    audience: "Estudantes de teologia e interessados",
    description:
      "Seminário introdutório ao alfabeto e vocabulário hebraico bíblico. Ao final, os participantes conseguem identificar e pronunciar palavras do Antigo Testamento.",
    topics: [
      "O alfabeto hebraico",
      "Leitura básica da direita para esquerda",
      "Palavras essenciais do AT",
      "Raízes e seu significado profundo",
    ],
  },
  {
    icon: "🕊️",
    title: "O Espírito Santo nas Escrituras Hebraicas",
    category: "Teologia Bíblica",
    duration: "2h a 3h",
    audience: "Igrejas e grupos de estudo",
    description:
      "O Ruach HaKodesh (Espírito Santo) no Antigo Testamento: sua presença, ação e plena revelação no Novo Testamento. Uma visão integrada e transformadora.",
    topics: [
      "Ruach HaKodesh no AT",
      "O Espírito e a criação",
      "Profetas e a unção do Espírito",
      "Continuidade no NT",
    ],
  },
];

const depoimentos = [
  {
    text: "Uma das palestras mais transformadoras que já trouxemos para nossa igreja. Os irmãos saíram com uma visão completamente renovada das Escrituras.",
    author: "Pr. João Silva",
    church: "Igreja Batista Central — São Paulo",
  },
  {
    text: "O seminário de hebraico abriu os olhos da nossa liderança para riquezas que estavam escondidas no texto original. Recomendo a todas as igrejas.",
    author: "Pr. Marcos Costa",
    church: "Comunidade Cristã — Belo Horizonte",
  },
  {
    text: "A palestra sobre as Festas Bíblicas foi reveladora. Entendemos o plano de Deus de uma forma que nunca havíamos visto antes.",
    author: "Pastora Ana Lima",
    church: "Igreja Presbiteriana — Curitiba",
  },
];

export default function PalestrasPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="bg-navy-medium py-16 px-6 text-center border-b border-gold/15">
          <p className="section-label">Ministério Bíblico</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream-light font-bold mb-4">
            Palestras e Seminários
          </h1>
          <p className="text-cream-muted text-base max-w-xl mx-auto leading-relaxed">
            Temas bíblicos profundos e transformadores para igrejas, líderes e
            comunidades cristãs. Leve o ensino das raízes hebraicas para sua
            congregação.
          </p>
        </section>

        {/* PORTFÓLIO */}
        <section className="bg-navy py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="section-label">Portfólio</p>
            <h2 className="section-title">Temas Disponíveis</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {palestras.map((p) => (
                <div
                  key={p.title}
                  className="bg-navy-light border border-gold/15 rounded-xl p-7 hover:border-gold/40 transition-colors flex flex-col gap-4"
                >
                  {/* Header */}
                  <div className="flex items-start gap-4">
                    <div className="text-3xl w-12 h-12 bg-navy rounded-lg flex items-center justify-center border border-gold/20 shrink-0">
                      {p.icon}
                    </div>
                    <div>
                      <span className="text-xs text-gold tracking-wider uppercase">
                        {p.category}
                      </span>
                      <h3 className="font-serif text-cream-light text-lg font-semibold leading-tight mt-0.5">
                        {p.title}
                      </h3>
                    </div>
                  </div>

                  {/* Descrição */}
                  <p className="text-cream-muted/70 text-sm leading-relaxed">
                    {p.description}
                  </p>

                  {/* Tópicos */}
                  <ul className="flex flex-col gap-1.5">
                    {p.topics.map((t) => (
                      <li key={t} className="flex items-start gap-2 text-xs text-cream-muted/60">
                        <span className="text-gold mt-0.5">✦</span>
                        {t}
                      </li>
                    ))}
                  </ul>

                  {/* Infos */}
                  <div className="flex flex-wrap gap-3 pt-2 border-t border-gold/10">
                    <span className="text-xs text-cream-muted/50">
                      🕐 Duração: {p.duration}
                    </span>
                    <span className="text-xs text-cream-muted/50">
                      👥 {p.audience}
                    </span>
                  </div>

                  {/* CTA */}
                  <a
                    href={`https://wa.me/5521986345177?text=${encodeURIComponent(
                      `Olá! Tenho interesse na palestra "${p.title}". Poderia me dar mais informações?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto text-center bg-gold font-semibold text-sm px-5 py-2.5 rounded-md hover:bg-gold-light transition-colors"
                    style={{ color: "#0D1B2A" }}
                  >
                    Solicitar esta Palestra
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* FOTO SEMINÁRIO */}
        <section className="bg-navy py-10 px-6">
          <div className="max-w-4xl mx-auto">
            <img
              src="/pastor-jorge-2.png"
              alt="Pastor Jorge Soares ministrando no Seminário Bíblico"
              className="w-full rounded-xl object-cover"
              style={{ maxHeight: "450px", objectPosition: "center top" }}
            />
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="bg-navy-light py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="section-label">Depoimentos</p>
            <h2 className="section-title">O que dizem as igrejas</h2>

            <div className="grid md:grid-cols-3 gap-6">
              {depoimentos.map((d) => (
                <div
                  key={d.author}
                  className="bg-navy border border-gold/15 rounded-xl p-6 flex flex-col gap-4"
                >
                  <p className="text-gold text-3xl font-serif leading-none">"</p>
                  <p className="text-cream-muted/80 text-sm leading-relaxed italic">
                    {d.text}
                  </p>
                  <div className="pt-3 border-t border-gold/10 mt-auto">
                    <p className="text-cream-light text-sm font-medium">{d.author}</p>
                    <p className="text-cream-muted/50 text-xs">{d.church}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gold py-16 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold mb-3" style={{ color: "#0D1B2A" }}>
              Agende uma Palestra
            </h2>
            <p className="text-sm mb-8 leading-relaxed" style={{ color: "#2a1a00" }}>
              Entre em contato para verificar disponibilidade e agendar uma
              palestra ou seminário para sua igreja ou evento.
            </p>
            <a
              href="/contato"
              className="inline-block font-semibold px-8 py-3 rounded-md text-sm hover:bg-navy-medium transition-colors"
              style={{ backgroundColor: "#0D1B2A", color: "#D4AF37" }}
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
