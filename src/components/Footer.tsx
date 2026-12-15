import Link from "next/link";
import { redes } from "@/data/redes";

export default function Footer() {
  return (
    <footer className="bg-navy-dark border-t border-gold/15">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <p className="font-serif text-gold text-lg font-bold mb-3">✡ Portal Ministerial</p>
          <p className="text-sm text-cream-muted leading-relaxed">
            Levando o ensino das raízes hebraicas e a Palavra de Deus às igrejas e comunidades cristãs.
          </p>
        </div>

        {/* Links */}
        <div>
          <p className="text-xs text-gold tracking-widest uppercase mb-4">Páginas</p>
          <ul className="flex flex-col gap-2">
            {[
              { label: "Início", href: "/" },
              { label: "Sobre", href: "/sobre" },
              { label: "Palestras", href: "/palestras" },
              { label: "Hebraico", href: "/hebraico" },
              { label: "Agenda", href: "/agenda" },
              { label: "Contato", href: "/contato" },
              { label: "Política de Privacidade", href: "/privacidade" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-cream-muted hover:text-gold transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contato */}
        <div>
          <p className="text-xs text-gold tracking-widest uppercase mb-4">Contato</p>
          <ul className="flex flex-col gap-3 text-sm text-cream-muted">
            <li>📱 WhatsApp: (21) 98634-5177</li>
            <li>✉️ yorgius@gmail.com</li>
            {redes.length > 0 && (
              <li className="flex gap-3 mt-2">
                {redes.map((r) => (
                  <a
                    key={r.nome}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold transition-colors"
                  >
                    {r.nome}
                  </a>
                ))}
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/10 py-5 text-center">
        <p className="text-xs text-cream-muted/50">
          © {new Date().getFullYear()} <span className="text-gold">Portal Ministerial</span> — Todos os direitos reservados
        </p>
      </div>
    </footer>
  );
}
