// Conteúdo para: fotografia-app/app/page.tsx

"use client"; // 1. OBRIGATÓRIO: Esta página agora precisa ser um Client Component

import { Camera, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
// 2. Importamos o cliente Supabase que funciona no navegador
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LoginPage() {
  // 3. Criamos a instância do cliente Supabase
  const supabase = getSupabaseBrowserClient();

  // 4. Esta é a nossa nova função de login
  const handleOAuthLogin = async (provider: "google") => {
    // 5. Esta é a chamada de login do Supabase
    const { error } = await supabase.auth.signInWithOAuth({
      provider: provider, // 'google'
      options: {
        // 6. Esta é a URL para onde o Google vai nos mandar de volta
        // O location.origin garante que funcione tanto em localhost
        // quanto no seu site em produção.
        redirectTo: `${location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error("Erro no login OAuth:", error);
      // No futuro, podemos adicionar um 'toast' de erro aqui
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="flex flex-col items-center space-y-3">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center">
              <Camera className="w-8 h-8 text-accent-foreground" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-accent-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground text-balance text-center">
            Fotograf-IA
          </h1>
        </div>

        {/* Welcome Text */}
        <div className="text-center space-y-2">
          <p className="text-muted-foreground text-lg leading-relaxed text-balance">
            Transforme suas fotos em imagens profissionais com inteligência
            artificial.
          </p>
        </div>

        {/* Auth Buttons */}
        <div className="space-y-3 pt-4">
          <Button
            // 7. MUDANÇA PRINCIPAL AQUI:
            // Trocamos o <Link> por um 'onClick'
            onClick={() => handleOAuthLogin("google")}
            size="lg"
            className="w-full h-14 text-base font-medium rounded-2xl bg-white text-foreground border-2 border-border hover:bg-secondary transition-all shadow-sm"
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Entrar com Google
          </Button>

          {/* O botão do Facebook foi removido, como solicitado */}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground pt-6">
          Ao continuar, você concorda com nossos{" "}
          <a href="#" className="text-accent hover:underline">
            Termos de Serviço
          </a>{" "}
          e{" "}
          <a href="#" className="text-accent hover:underline">
            Política de Privacidade
          </a>
        </p>
      </div>
    </div>
  );
}
