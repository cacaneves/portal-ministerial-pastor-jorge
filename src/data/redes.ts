// ─────────────────────────────────────────────────────────────
// REDES SOCIAIS DO MINISTÉRIO
//
// Preencha o endereço (url) de cada rede entre as aspas.
// Rede com url vazia ("") não aparece no rodapé do site.
//
//   Instagram: https://www.instagram.com/usuario
//   YouTube:   https://www.youtube.com/@canal
//   Facebook:  https://www.facebook.com/pagina
// ─────────────────────────────────────────────────────────────

export type Rede = { nome: string; url: string };

const todas: Rede[] = [
  { nome: "Instagram", url: "" },
  { nome: "YouTube", url: "" },
  { nome: "Facebook", url: "" },
];

// Só as redes que já têm endereço
export const redes: Rede[] = todas.filter((r) => r.url !== "");
