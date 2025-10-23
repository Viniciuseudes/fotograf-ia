// Conteúdo para: fotografia-app/app/auth/auth-code-error/page.tsx
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AuthCodeErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-red-100 flex items-center justify-center border-2 border-red-200">
          <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">
          Erro na Autenticação
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Ocorreu um problema ao tentar validar seu login com o provedor
          (Google). Isso geralmente acontece devido a uma configuração incorreta
          das chaves ou URLs no Supabase ou no Google Cloud.
        </p>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          <strong>Possíveis causas:</strong>
          <ul className="list-disc list-inside mt-2 text-left">
            <li>
              Variáveis de ambiente (`.env.local`) incorretas (URL/Chave
              Supabase).
            </li>
            <li>
              Client ID ou Client Secret incorretos nas configurações do Google
              no Supabase.
            </li>
            <li>
              URL de Callback incorreta nas configurações do Google Cloud
              Console.
            </li>
            <li>
              Seu e-mail não está adicionado como usuário de teste (se o app
              estiver em modo Teste).
            </li>
          </ul>
        </div>
        <Button asChild variant="outline">
          <Link href="/">Tentar Login Novamente</Link>
        </Button>
      </div>
    </div>
  );
}
