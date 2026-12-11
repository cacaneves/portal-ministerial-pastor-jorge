"use client";

import { useState } from "react";

export default function Newsletter() {
  const [form, setForm] = useState({ nome: "", email: "", website: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [mensagem, setMensagem] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMensagem("Inscrição realizada com sucesso! Em breve você receberá nossas novidades. 🙏");
        setForm({ nome: "", email: "", website: "" });
      } else {
        setStatus("error");
        setMensagem(data.error || "Erro ao inscrever. Tente novamente.");
      }
    } catch {
      setStatus("error");
      setMensagem("Erro de conexão. Tente novamente.");
    }
  }

  return (
    <section className="bg-navy-medium py-16 px-6 border-t border-gold/15">
      <div className="max-w-2xl mx-auto text-center">
        <p className="section-label">Fique por dentro</p>
        <h2 className="font-serif text-3xl text-cream-light font-bold mb-3">
          Receba Novidades do Ministério
        </h2>
        <p className="text-cream-muted/70 text-sm leading-relaxed mb-8">
          Cadastre-se e receba eventos, estudos bíblicos e novidades do
          Pastor Jorge Soares diretamente no seu e-mail.
        </p>

        {status === "success" ? (
          <div className="bg-navy-light border border-gold/30 rounded-xl p-8">
            <div className="text-4xl mb-3">🙏</div>
            <p className="text-cream-light font-semibold text-lg mb-2">
              Obrigado por se inscrever!
            </p>
            <p className="text-cream-muted/70 text-sm">{mensagem}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md mx-auto">
            <input
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Seu nome"
              className="bg-navy-light border border-gold/20 rounded-md px-4 py-3 text-sm text-cream-light placeholder-cream-muted/30 focus:outline-none focus:border-gold/60 transition-colors"
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Seu melhor e-mail *"
              className="bg-navy-light border border-gold/20 rounded-md px-4 py-3 text-sm text-cream-light placeholder-cream-muted/30 focus:outline-none focus:border-gold/60 transition-colors"
            />
            {/* Honey anti-spam: campo invisível para humanos, visível para bots */}
            <input
              type= "text"
              name = "website"
              value = {form.website}
              onChange = {handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "9999px",
                width: "1px",
                height: "1px",
                opacity: 0,
              }}
            />

            {status === "error" && (
              <p className="text-red-400 text-xs text-left">{mensagem}</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="bg-gold font-semibold text-sm px-8 py-3 rounded-md hover:bg-gold-light transition-colors disabled:opacity-60"
              style={{ color: "#0D1B2A" }}
            >
              {status === "loading" ? "Inscrevendo..." : "Quero Receber Novidades"}
            </button>

            <p className="text-xs text-cream-muted/40">
              Seus dados estão seguros. Não enviamos spam. 🔒
            </p>
          </form>
        )}
      </div>
    </section>
  );
}