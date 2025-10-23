// Conteúdo para: fotografia-app/middleware.ts

import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"

export async function middleware(request: NextRequest) {
  // 1. Cria uma resposta em branco. Vamos precisar dela para
  // passar os cookies atualizados para o navegador.
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  // 2. Cria um cliente Supabase *específico para middleware*.
  // Ele precisa de acesso especial para ler e escrever cookies.
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: any) {
          // Se o middleware precisar definir um cookie (como atualizar a sessão),
          // ele o adiciona à requisição e à resposta.
          request.cookies.set(name, value)
          response.cookies.set(name, value, options)
        },
        remove(name: string, options: any) {
          request.cookies.set(name, "", options)
          response.cookies.set(name, "", options)
        },
      },
    },
  )

  // 3. O trabalho principal: Atualiza a sessão do usuário.
  // Isso também nos diz se o usuário está logado ou não.
  const {
    data: { session },
  } = await supabase.auth.getSession()

  // 4. Pega o caminho que o usuário está tentando acessar (ex: "/form")
  const { pathname } = request.nextUrl

  // 5. Define quais são as nossas rotas protegidas
  const protectedUserRoutes = ["/home", "/form", "/results"]

  // 6. LÓGICA DE PROTEÇÃO:
  // Se o usuário NÃO está logado (sem sessão) E está tentando
  // acessar uma das rotas protegidas...
  if (!session && protectedUserRoutes.some((route) => pathname.startsWith(route))) {
    // ...nós o redirecionamos para a página de login (a raiz '/').
    return NextResponse.redirect(new URL("/", request.url))
  }

  // 7. LÓGICA DE CONVENIÊNCIA:
  // Se o usuário JÁ ESTÁ logado (com sessão) E está tentando
  // acessar a página de login ('/')...
  if (session && pathname === "/") {
    // ...nós o redirecionamos direto para a home, pois ele já está logado.
    return NextResponse.redirect(new URL("/home", request.url))
  }

  // 8. Se nenhuma das regras acima se aplicar (ex: usuário logado acessando /form,
  // ou usuário não logado acessando /admin/login), apenas retorne
  // a resposta e deixe-o continuar.
  return response
}

// 9. Configuração do "Matcher" (Filtro)
// Isso diz ao Next.js EM QUAIS ROTAS este middleware deve rodar.
// É mais fácil dizer para ele rodar em TUDO, EXCETO...
export const config = {
  matcher: [
    /*
     * Corresponde a todas as rotas, EXCETO as que começam com:
     * - api (rotas de API, como /api/submissions)
     * - _next/static (arquivos estáticos do Next.js)
     * - _next/image (arquivos de otimização de imagem)
     * - auth/callback (a nossa rota de callback!)
     * - favicon.ico (o ícone do site)
     */
    "/((?!api|_next/static|_next/image|auth/callback|favicon.ico).*)",
  ],
}