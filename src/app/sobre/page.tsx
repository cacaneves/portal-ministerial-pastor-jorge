import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre | Portal Ministerial",
  description:
    "Conheça a história, missão e visão do ministério do Pastor Jorge Soares. Ensino de hebraico bíblico e palestras ministeriais.",
};

const valores = [
  {
    icon: "📖",
    title: "Fidelidade à Palavra",
    desc: "Todo ensino é fundamentado nas Escrituras, com rigor exegético e amor pela verdade bíblica.",
  },
  {
    icon: "✡",
    title: "Raízes Hebraicas",
    desc: "Cremos que compreender o contexto hebraico das Escrituras aprofunda e transforma a fé cristã.",
  },
  {
    icon: "🕊️",
    title: "Unidade do Corpo",
    desc: "Servimos a todas as denominações cristãs, promovendo a unidade em torno da Palavra de Deus.",
  },
  {
    icon: "🌱",
    title: "Discipulado",
    desc: "Nosso foco é formar discípulos maduros, capazes de ensinar e multiplicar o conhecimento bíblico.",
  },
];

const marcos = [
  {
    year: "1975",
    title: "Chegada ao Rio de Janeiro",
    desc: "Natural de Porto Alegre, Jorge Soares chega ao Rio de Janeiro para servir à Marinha do Brasil.",
  },
  {
    year: "1978–1981",
    title: "Formação Teológica",
    desc: "Conclui o curso no Seminário Unido, hoje em Mesquita, RJ, solidificando sua base bíblica e teológica.",
  },
  {
    year: "1996",
    title: "Grego-Português na UERJ",
    desc: "Conclui o curso de Grego-Português na UERJ, aprofundando o conhecimento das línguas bíblicas originais.",
  },
  {
    year: "1999",
    title: "Início do ministério nos seminários",
    desc: "Começa a ministrar em seminários como Peniel da Tijuca, Três Rios, Maranata da Tijuca, ADIG e CBN Ilha do Governador.",
  },
  {
    year: "2024",
    title: "Portal Ministerial",
    desc: "Criação do Portal Ministerial para ampliar o alcance do ensino bíblico e ministerial em todo o Brasil.",
  },
];
export default function SobrePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-navy-medium py-16 px-6 text-center border-b border-gold/15">
          <p className="section-label">O Ministério</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream-light font-bold mb-4">
            Sobre o Pastor Jorge Soares
          </h1>
          <p className="text-cream-muted text-base max-w-xl mx-auto leading-relaxed">
            Uma vida dedicada ao ensino das raízes hebraicas da fé cristã e à
            proclamação da Palavra de Deus em igrejas e comunidades por todo o Brasil.
          </p>
        </section>

        <section className="bg-navy py-20 px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-label text-left">História</p>
              <h2 className="font-serif text-3xl text-cream-light font-bold mb-6 text-left">
                Uma Chamada para as Raízes
              </h2>
              <div className="flex flex-col gap-4 text-cream-muted/80 text-sm leading-relaxed">
                <p>
                O Pastor Jorge Soares nasceu em Porto Alegre e veio servir à
                Marinha do Brasil em 1975, no Rio de Janeiro. Entre 1978 e 1981,
                concluiu sua formação teológica no Seminário Unido, hoje
                localizado em Mesquita, RJ.
                </p>
                <p>
                Em 1996, concluiu na UERJ o curso de Grego-Português, aprofundando
                seu conhecimento das línguas bíblicas originais. A partir de 1999,
                iniciou as aulas nas igrejas e em 1999 começou a ministrar em
                seminários como Peniel da Tijuca, Três Rios, Maranata da Tijuca,
                ADIG Ilha do Governador e na Igreja da Convenção Batista Nacional
                — CBN da Ilha do Governador, durante mais de uma década.
                </p>
                <p>
                Hoje, o ministério do Pastor Jorge Soares alcança igrejas em
                todo o território nacional, por meio de palestras presenciais,
                seminários, estudos online e materiais de apoio para o
                aprofundamento bíblico.
                </p>
              </div>
            </div>
            {/* Card de destaque */}
            <div className="bg-navy-light border border-gold/20 rounded-2xl overflow-hidden flex flex-col">
              <img
                src="/pastor-jorge-1.png"
                alt="Pastor Jorge Soares ministrando"
                className="w-full h-64 object-cover"
                style={{ objectPosition: "center top" }}
              />
              <div className="p-8 flex flex-col gap-6">
                <blockquote className="font-serif text-xl text-cream-light text-center leading-relaxed italic">
                  "Quanto mais mergulhamos nas raízes hebraicas das Escrituras,
                  mais profunda se torna nossa fé em Jesus Cristo."
                </blockquote>
                <div className="text-center">
                  <p className="text-gold text-sm font-medium">Pastor Jorge Soares</p>
                  <p className="text-cream-muted/50 text-xs">Ministério Bíblico</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-navy-light py-20 px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            <div className="bg-navy border border-gold/20 rounded-xl p-8">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="font-serif text-2xl text-gold font-bold mb-4">Nossa Missão</h3>
              <p className="text-cream-muted/80 text-sm leading-relaxed">
                Proclamar a Palavra de Deus em sua plenitude, conectando o povo
                cristão às raízes hebraicas da fé e promovendo um discipulado
                profundo, fiel às Escrituras e transformador na vida prática.
              </p>
            </div>
            <div className="bg-navy border border-gold/20 rounded-xl p-8">
              <div className="text-3xl mb-4">🔭</div>
              <h3 className="font-serif text-2xl text-gold font-bold mb-4">Nossa Visão</h3>
              <p className="text-cream-muted/80 text-sm leading-relaxed">
                Ver uma geração de cristãos enraizados na Palavra, capazes de
                compreender as Escrituras em seu contexto original e viver uma
                fé madura, integrada e fiel ao Deus de Israel e ao Senhor Jesus Cristo.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-navy py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="section-label">O que nos move</p>
            <h2 className="section-title">Nossos Valores</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {valores.map((v) => (
                <div key={v.title} className="bg-navy-light border border-gold/15 rounded-xl p-6 flex gap-5 items-start hover:border-gold/40 transition-colors">
                  <div className="text-3xl shrink-0">{v.icon}</div>
                  <div>
                    <h3 className="font-serif text-cream-light text-lg font-semibold mb-2">{v.title}</h3>
                    <p className="text-cream-muted/70 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy-light py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <p className="section-label">Trajetória</p>
            <h2 className="section-title">Nossa História</h2>
            <div className="flex flex-col gap-0">
              {marcos.map((m, i) => (
                <div key={m.year} className="flex gap-6 items-start">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center shrink-0">
                      <div className="w-3 h-3 rounded-full bg-navy" />
                    </div>
                    {i < marcos.length - 1 && (
                      <div className="w-0.5 h-16 bg-gold/20 mt-1" />
                    )}
                  </div>
                  <div className="pb-10">
                    <span className="text-gold text-xs font-semibold tracking-widest uppercase">{m.year}</span>
                    <h3 className="font-serif text-cream-light text-lg font-semibold mt-1 mb-1">{m.title}</h3>
                    <p className="text-cream-muted/70 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gold py-16 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold mb-3" style={{ color: "#0D1B2A" }}>
              Leve este Ministério para sua Igreja
            </h2>
            <p className="text-sm mb-8 leading-relaxed" style={{ color: "#2a1a00" }}>
              Entre em contato com o Pastor Jorge Soares e agende uma palestra,
              seminário ou estudo bíblico para sua comunidade.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="/contato" className="inline-block font-semibold px-8 py-3 rounded-md text-sm transition-colors" style={{ backgroundColor: "#0D1B2A", color: "#D4AF37" }}>
                Entrar em Contato
              </a>
              <a href="/palestras" className="inline-block font-semibold px-8 py-3 rounded-md text-sm transition-colors" style={{ backgroundColor: "transparent", color: "#0D1B2A", border: "1px solid #0D1B2A" }}>
                Ver Palestras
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