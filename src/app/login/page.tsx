import Image from 'next/image';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <main className="flex flex-1 flex-col items-center justify-center">
        <div className="w-full max-w-[440px] animate-fade-in-up rounded-2xl bg-card p-10 text-center shadow-lg shadow-gray-200/50">
          <div className="flex justify-center">
            <Image
              src="https://konquistadigital.com/wp-content/uploads/2025/07/K-del-logo-sin-fondo.png"
              alt="Konquista Digital Logo"
              width={96}
              height={96}
              className="mb-4 h-24 w-24 animate-fade-in-scale-up"
              priority
            />
          </div>
          <h1 className="mb-6 font-headline text-2xl font-bold text-primary">
            Iniciar sesión
          </h1>
          <form className="space-y-4">
            <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="Correo electrónico"
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-[#222222]"
                />
                <Input
                  type="password"
                  placeholder="Contraseña"
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-[#222222]"
                />
            </div>
            <div className="pt-2">
              <Button
                type="submit"
                className="w-full rounded-md bg-[#0053A4] py-3 font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:scale-105 hover:bg-[#004381]"
              >
                ACCEDER
              </Button>
            </div>
          </form>
          <Link
            href="#"
            className="mt-4 inline-block text-sm text-primary hover:text-[#004381]"
          >
            ¿Has olvidado tu contraseña?
          </Link>
        </div>
      </main>
      <footer className="mt-10 animate-fade-in py-8 text-center text-xs text-muted-foreground">
        © 2025 konquistadigital · Konquista Panel Pro v4.0
      </footer>
    </div>
  );
}
