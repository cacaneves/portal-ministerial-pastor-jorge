// ─────────────────────────────────────────────────────────────
// AGENDA DE EVENTOS (única fonte: Home e página Agenda leem daqui)
//
// Para adicionar um evento, copie um bloco e preencha:
//   date: "AAAA-MM-DD"  (ex.: "2027-03-14")
//
// Eventos com data passada somem sozinhos do site (a página
// é atualizada a cada hora). Não precisa apagar nada.
// ─────────────────────────────────────────────────────────────

export type Evento = {
  date: string;
  title: string;
  location: string;
  type: "presencial" | "online";
  category: "palestra" | "seminario" | "estudo" | "conferencia";
  description: string;
  time: string;
};

export type EventoExibido = Evento & {
  day: string;
  month: string;
  year: string;
};

export const eventos: Evento[] = [
  // Exemplo (remova as barras // para usar):
  // {
  //   date: "2027-03-14",
  //   title: "Palestra: As Raízes da Fé",
  //   location: "Nome da Igreja — Cidade, UF",
  //   type: "presencial",
  //   category: "palestra",
  //   description: "Resumo do evento em uma ou duas frases.",
  //   time: "19h00 às 21h30",
  // },
];

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

// Data de hoje no horário de Brasília, no formato AAAA-MM-DD
function hoje(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
}

// Eventos de hoje em diante, em ordem de data, já com dia, mês e ano
export function proximosEventos(limite?: number): EventoExibido[] {
  const lista = eventos
    .filter((e) => e.date >= hoje())
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => {
      const [year, mes, day] = e.date.split("-");
      return { ...e, day, month: MESES[Number(mes) - 1], year };
    });
  return limite ? lista.slice(0, limite) : lista;
}
