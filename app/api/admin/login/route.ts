import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    const expectedUser = process.env.ADMIN_USER;
    const expectedPassword = process.env.ADMIN_PASSWORD;

    if (!expectedUser || !expectedPassword) {
      console.error("ADMIN_USER ou ADMIN_PASSWORD não configurados no .env.local");
      return NextResponse.json({ error: "Erro de configuração do servidor" }, { status: 500 });
    }

    if (username === expectedUser && password === expectedPassword) {
      // Retornar com cookie HTTP-only
      const response = NextResponse.json({ success: true });
      response.cookies.set("admin_token", "authenticated", {
        maxAge: 60 * 60 * 24, // 24 horas
        path: "/",
        sameSite: "lax",
        httpOnly: true,
      });

      return response;
    }

    return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 });
  } catch (error) {
    console.error("[POST /api/admin/login]", error);
    return NextResponse.json({ error: "Erro interno no servidor" }, { status: 500 });
  }
}
