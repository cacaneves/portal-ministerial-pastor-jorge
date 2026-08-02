"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const waBase = "https://wa.me/5521986345177?text=";
const waLink = "https://wa.me/5521986345177";

const assuntos = [
  "Agendar uma Palestra",
  "Curso de Hebraico Bíblico",
  "Curso de Grego Koinê",
  "Seminário Intensivo",
  "Estudo Bíblico Online",
  "Outro assunto",
];

const waWhats = waBase + encodeURIComponent("Olá Pastor Jorge! Vim pelo Portal Ministerial e gostaria de mais informações.");

export default function ContatoPage() {
  const [form, setForm] = useState({ nome: "", email: "", igreja: "", assunto: "", mensagem: "" });
  const [enviado, setEnviado] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const texto = "Olá Pastor Jorge! Meu nome é " + form.nome + (form.igreja ? ", da " + form.igreja : "") + ". Assunto: " + form.assunto + ". " + form.mensagem + " (E-mail: " + form.email + ")";
    window.open(waBase + encodeURIComponent(texto), "_blank");
    setEnviado(true);
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-navy-medium py-16 px-6 text-center border-b border-gold/15">
          <p className="section-label">Fale Conosco</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream-light font-bold mb-4">
            Entre em Contato
          </h1>
          <p className="text-cream-muted text-base max-w-xl mx-auto leading-relaxed">
            Agende uma palestra, um curso de hebraico ou tire suas dúvidas com
            o Pastor Jorge Soares. Responderemos o mais breve possível.
          </p>
        </section>

        <section className="bg-navy py-16 px-6">
          <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">

            <div className="bg-navy-light border border-gold/15 rounded-xl p-7 flex flex-col gap-4 hover:border-gold/40 transition-colors">
              <div className="text-4xl">📱</div>
              <div>
                <h3 className="font-serif text-cream-light text-lg font-semibold mb-1">WhatsApp</h3>
                <p className="text-cream-muted/70 text-sm leading-relaxed mb-1">Fale diretamente com o Pastor Jorge Soares pelo WhatsApp.</p>
                <p className="text-gold text-sm font-medium">(21) 98634-5177</p>
              </div>
              <a href={waWhats} target="_blank" rel="noopener noreferrer"
                className="mt-auto inline-block text-center font-semibold text-sm px-5 py-2.5 rounded-md transition-colors"
                style={{ backgroundColor: "#25D366", color: "#0D1B2A" }}>
                Abrir WhatsApp
              </a>
            </div>

            <div className="bg-navy-light border border-gold/15 rounded-xl p-7 flex flex-col gap-4 hover:border-gold/40 transition-colors">
              <div className="text-4xl">✉️</div>
              <div>
                <h3 className="font-serif text-cream-light text-lg font-semibold mb-1">E-mail</h3>
                <p className="text-cream-muted/70 text-sm leading-relaxed mb-1">Envie sua mensagem por e-mail para o ministério.</p>
                <p className="text-gold text-sm font-medium">yorgius@gmail.com</p>
              </div>
              <a href="mailto:yorgius@gmail.com"
                className="mt-auto inline-block text-center font-semibold text-sm px-5 py-2.5 rounded-md transition-colors"
                style={{ backgroundColor: "#D4AF37", color: "#0D1B2A" }}>
                Enviar E-mail
              </a>
            </div>

          </div>
        </section>

        {/* QR CODE */}
        <section className="bg-navy-light py-16 px-6">
          <div className="max-w-sm mx-auto text-center">
            <p className="section-label">Acesso Rápido</p>
            <h2 className="font-serif text-2xl text-cream-light font-bold mb-2">
              Aponte a câmera para o QR Code
            </h2>
            <p className="text-cream-muted/70 text-sm mb-8 leading-relaxed">
              Escaneie o QR Code com a câmera do seu celular e fale diretamente
              com o Pastor Jorge Soares no WhatsApp.
            </p>
            <div className="flex justify-center mb-6">
              <div className="bg-white p-4 rounded-2xl shadow-lg">
                <QRCodeSVG
                  value={waLink}
                  size={200}
                  bgColor="#ffffff"
                  fgColor="#0D1B2A"
                  level="H"
                />
              </div>
            </div>
            <p className="text-xs text-cream-muted/40 mt-4">
              WhatsApp: (21) 98634-5177
            </p>
          </div>
        </section>

        <section className="bg-navy py-20 px-6">
          <div className="max-w-2xl mx-auto">
            <p className="section-label">Formulário</p>
            <h2 className="section-title">Envie sua Mensagem</h2>

            {enviado ? (
              <div className="bg-navy-light border border-gold/30 rounded-xl p-10 text-center">
                <div className="text-5xl mb-4">🙏</div>
                <h3 className="font-serif text-cream-light text-2xl font-bold mb-3">Mensagem Enviada!</h3>
                <p className="text-cream-muted/70 text-sm leading-relaxed mb-6">
                  Sua mensagem foi encaminhada para o WhatsApp do Pastor Jorge Soares. Em breve você receberá uma resposta.
                </p>
                <button
                  onClick={() => { setEnviado(false); setForm({ nome: "", email: "", igreja: "", assunto: "", mensagem: "" }); }}
                  className="bg-gold font-semibold text-sm px-6 py-2.5 rounded-md hover:bg-gold-light transition-colors"
                  style={{ color: "#0D1B2A" }}>
                  Enviar nova mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-navy-light border border-gold/15 rounded-xl p-8 flex flex-col gap-5">

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gold tracking-wider uppercase">Nome completo *</label>
                  <input type="text" name="nome" value={form.nome} onChange={handleChange} required
                    placeholder="Seu nome"
                    className="bg-navy border border-gold/20 rounded-md px-4 py-3 text-sm text-cream-light placeholder-cream-muted/30 focus:outline-none focus:border-gold/60 transition-colors" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gold tracking-wider uppercase">E-mail *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required
                    placeholder="seu@email.com"
                    className="bg-navy border border-gold/20 rounded-md px-4 py-3 text-sm text-cream-light placeholder-cream-muted/30 focus:outline-none focus:border-gold/60 transition-colors" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gold tracking-wider uppercase">Igreja / Organização</label>
                  <input type="text" name="igreja" value={form.igreja} onChange={handleChange}
                    placeholder="Nome da sua igreja (opcional)"
                    className="bg-navy border border-gold/20 rounded-md px-4 py-3 text-sm text-cream-light placeholder-cream-muted/30 focus:outline-none focus:border-gold/60 transition-colors" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gold tracking-wider uppercase">Assunto *</label>
                  <select name="assunto" value={form.assunto} onChange={handleChange} required
                    className="bg-navy border border-gold/20 rounded-md px-4 py-3 text-sm text-cream-light focus:outline-none focus:border-gold/60 transition-colors">
                    <option value="" disabled>Selecione um assunto</option>
                    {assuntos.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gold tracking-wider uppercase">Mensagem *</label>
                  <textarea name="mensagem" value={form.mensagem} onChange={handleChange} required rows={5}
                    placeholder="Escreva sua mensagem aqui..."
                    className="bg-navy border border-gold/20 rounded-md px-4 py-3 text-sm text-cream-light placeholder-cream-muted/30 focus:outline-none focus:border-gold/60 transition-colors resize-none" />
                </div>

                <p className="text-xs text-cream-muted/40">
                  * Ao enviar, você será redirecionado para o WhatsApp do Pastor Jorge Soares com sua mensagem preenchida.
                </p>

                <button type="submit"
                  className="bg-gold font-semibold text-sm px-8 py-3 rounded-md hover:bg-gold-light transition-colors mt-2"
                  style={{ color: "#0D1B2A" }}>
                  Enviar Mensagem via WhatsApp
                </button>

              </form>
            )}
          </div>
        </section>

        <section className="bg-navy-light py-16 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="section-label">Localização</p>
            <h2 className="section-title">Baseado no Rio de Janeiro</h2>
            <p className="text-cream-muted/70 text-sm leading-relaxed mb-6">
              O Pastor Jorge Soares está baseado no Rio de Janeiro e atende
              igrejas em todo o Brasil — presencialmente ou online via Zoom.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-cream-muted/60">
              <span>📍 Rio de Janeiro, RJ</span>
              <span>🇧🇷 Atendimento nacional</span>
              <span>🖥️ Online via Zoom</span>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}