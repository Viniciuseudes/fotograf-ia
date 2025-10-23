// Conteúdo para: fotografia-app/app/auth/callback/route.ts

import { type NextRequest, NextResponse } from "next/server"
// Vamos usar a sua própria função de servidor do Supabase
import { getSupabaseServerClient } from "@/lib/supabase/server"

// Esta função é chamada automaticamente quando o Google redireciona o usuário de volta
export async function GET(request: NextRequest) {
  // 1. Pegamos os parâmetros da URL que o Google nos enviou
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  
  // 'next' é um parâmetro opcional que podemos usar para redirecionar o usuário
  // para a página que ele estava tentando acessar antes do login
  const next = searchParams.get("next") || "/home"

  // 2. Verificamos se o 'code' (a prova de login) realmente veio
  if (code) {
    // 3. Criamos um cliente Supabase que pode ler e escrever cookies
    const supabase = await getSupabaseServerClient()
    
    // 4. Esta é a linha mais importante:
    // Trocamos o 'code' (do Google) por uma Sessão de usuário (do Supabase)
    // O Supabase automaticamente salva essa sessão nos cookies do navegador
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error) {
      // 5. Se tudo deu certo (sem erro), redirecionamos o usuário 
      // para a página de destino (ex: /home)
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // 6. Se deu algum erro ou o 'code' não veio, registramos no console
  console.error("[Auth Callback] Erro ao trocar o código pela sessão.");
  // E redirecionamos para uma página de erro (que podemos criar depois)
  return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}