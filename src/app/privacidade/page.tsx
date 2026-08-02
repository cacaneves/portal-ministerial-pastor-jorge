import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade | Portal Ministerial",
  description: "Política de privacidade e proteção de dados do Portal Ministerial do Pastor Jorge Soares.",
};

const secoes = [
  {
    titulo: "1. Informações que Coletamos",
    conteudo: "Coletamos informações que você nos fornece diretamente, como nome, e-mail e nome da sua igreja, quando você preenche nosso formulário de contato ou entra em contato via WhatsApp. Não coletamos dados de forma automática além dos necessários para o funcionamento básico do site.",
  },
  {
    titulo: "2. Como Usamos suas Informações",
    conteudo: "As informações coletadas são utilizadas exclusivamente para responder às suas solicitações, agendar palestras e seminários, enviar informações sobre eventos ministeriais quando solicitado, e melhorar nossos serviços. Não utilizamos seus dados para fins comerciais não relacionados ao ministério.",
  },
  {
    titulo: "3. Compartilhamento de Dados",
    conteudo: "Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros. Seus dados são utilizados apenas internamente pelo ministério do Pastor Jorge Soares para os fins descritos nesta política.",
  },
  {
    titulo: "4. WhatsApp e Comunicação",
    conteudo: "Ao utilizar nosso formulário de contato, você será redirecionado para o WhatsApp do Pastor Jorge Soares com sua mensagem preenchida. Ao iniciar essa conversa, você concorda com os Termos de Serviço e Política de Privacidade do WhatsApp (Meta). Não armazenamos as conversas realizadas pelo WhatsApp.",
  },
  {
    titulo: "5. Cookies",
    conteudo: "Este site utiliza cookies essenciais para seu funcionamento básico. Não utilizamos cookies de rastreamento ou publicidade. Os cookies essenciais são necessários para que o site funcione corretamente e não podem ser desativados.",
  },
  {
    titulo: "6. Segurança",
    conteudo: "Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição. O site utiliza protocolo HTTPS para garantir a segurança das informações transmitidas.",
  },
  {
    titulo: "7. Seus Direitos (LGPD)",
    conteudo: "De acordo com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018), você tem direito a: acessar seus dados pessoais, corrigir dados incompletos ou incorretos, solicitar a exclusão de seus dados, revogar o consentimento a qualquer momento, e obter informações sobre o compartilhamento de dados. Para exercer esses direitos, entre em contato pelo e-mail yorgius@gmail.com.",
  },
  {
    titulo: "8. Retenção de Dados",
    conteudo: "Mantemos seus dados pessoais apenas pelo tempo necessário para cumprir os fins para os quais foram coletados ou conforme exigido por lei. Quando seus dados não forem mais necessários, serão excluídos de forma segura.",
  },
  {
    titulo: "9. Alterações nesta Política",
    conteudo: "Podemos atualizar esta Política de Privacidade periodicamente. Quando fizermos alterações significativas, atualizaremos a data de revisão no topo desta página. Recomendamos que você revise esta política regularmente.",
  },
  {
    titulo: "10. Contato",
    conteudo: "Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos seus dados pessoais, entre em contato conosco pelo e-mail yorgius@gmail.com ou pelo WhatsApp (21) 98634-5177.",
  },
];

export default function PrivacidadePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-navy-medium py-16 px-6 text-center border-b border-gold/15">
          <p className="section-label">Legal</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream-light font-bold mb-4">
            Política de Privacidade
          </h1>
          <p className="text-cream-muted text-base max-w-xl mx-auto leading-relaxed">
            Última atualização: junho de 2026
          </p>
        </section>
        
        <section className="bg-navy py-20 px-6">
          <div className="max-w-3xl mx-auto">

            <div className="bg-navy-light border border-gold/20 rounded-xl p-6 mb-10">
              <p className="text-cream-muted/80 text-sm leading-relaxed">
                O <strong className="text-cream-light">Portal Ministerial do Pastor Jorge Soares</strong> está
                comprometido com a proteção da sua privacidade. Esta política
                descreve como coletamos, usamos e protegemos suas informações
                pessoais, em conformidade com a Lei Geral de Proteção de Dados
                (LGPD — Lei nº 13.709/2018).
              </p>
            </div>

            <div className="flex flex-col gap-8">
              {secoes.map((s) => (
                <div key={s.titulo} className="border-b border-gold/10 pb-8 last:border-0">
                  <h2 className="font-serif text-cream-light text-xl font-semibold mb-3">
                    {s.titulo}
                  </h2>
                  <p className="text-cream-muted/70 text-sm leading-relaxed">
                    {s.conteudo}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-navy-light border border-gold/20 rounded-xl p-6 text-center">
              <p className="text-xs text-gold tracking-widest uppercase mb-2">Dúvidas?</p>
              <p className="text-cream-muted/70 text-sm mb-4">
                Entre em contato com o Pastor Jorge Soares.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a href="mailto:yorgius@gmail.com"
                  className="text-sm font-medium text-gold hover:text-gold-light transition-colors">
                  ✉️ yorgius@gmail.com
                </a>
                <span className="text-cream-muted/30">|</span>
                <a href="https://wa.me/5521986345177" target="_blank" rel="noopener noreferrer"
                  className="text-sm font-medium text-gold hover:text-gold-light transition-colors">
                  📱 (21) 98634-5177
                </a>
              </div>
            </div>

          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}