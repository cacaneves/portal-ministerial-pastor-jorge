import type { Metadata } from  "next";

export const metadata: Metadata = {
    title: "Contato",
    description:
      "Agende uma palestra, um curso de hebraico bíblico ou tire suas dúvidas com o Pastor Jorge Soares.",
};

export default function ContatoLayout({ children}: {children: React.ReactNode}) {
   return <>{children}</>; 
}