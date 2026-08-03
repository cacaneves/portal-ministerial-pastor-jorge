import { NextRequest, NextResponse } from "next/server";

const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_LIST_ID = Number(process.env.BREVO_LIST_ID);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT) return true;
  entry.count++;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Muitas tentativas. Tente novamente mais tarde." },
        { status: 429 }
      );
    }

    const { email, nome, website } = await req.json();
    // Honeypot: campo invisível que só bots preenchem
    if (website){
          return NextResponse.json(
        
        { message: "Inscrito com sucesso"},
        { status: 200 }
      );
    }

    if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "E-mail inválido." },
        { status: 400}
      );
    }  

    if (nome && (typeof nome !== "string" || nome.length > 100)) {
      return NextResponse.json(
        { error: "Nome inválido." },
        { status: 400 }
      );
    }

    console.log("Chamando Brevo com listId:", BREVO_LIST_ID, "| chave existe?", !!BREVO_API_KEY);

    // const response = await fetch("https://api.brevo.com/v3/contacts", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     "api-key": BREVO_API_KEY || "",
    //   },
    //   body: JSON.stringify({
    //     email: email.trim().toLowerCase(),
    //     attributes: { FIRSTNAME: (nome || "").trim() },
    //     listIds: [BREVO_LIST_ID],
    //     updateEnabled: true,
    //   }),
    // });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    
    const response = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": BREVO_API_KEY || "",
      },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        attributes: { FIRSTNAME: (nome || "").trim()},
        listIds: [BREVO_LIST_ID],
        updateEnabled: true,
      }),
      signal: controller.signal,
    })
    clearTimeout(timeoutId);

    const responseBody = await response.text();
    console.log("Status da Brevo:", response.status, "| Resposta:", responseBody);

    if (response.status === 201 || response.status === 204) {
      return NextResponse.json(
        { message: "Inscrito com sucesso!" },
        { status: 200 }
      );
    }

    if (response.status === 400) {
      return NextResponse.json(
        { error: "E-mail inválido." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Erro ao inscrever. Tente novamente." },
      { status: 500 }
    );

  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      console.error("Timeout na chamada à Brevo");
      return NextResponse.json(
        { error: "Tempo esgotado. Tente novamente."},
        { status: 504}
      );
    }
    console.error("Erro interno na API newsletter:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor." },
      { status: 500 }
    );
  }
}