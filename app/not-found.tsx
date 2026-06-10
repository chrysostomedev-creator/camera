import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[--color-bg] px-6 py-20 text-center">
      <div className="max-w-xl rounded-[32px] border border-slate-200 bg-white p-10 shadow-lg">
        <p className="text-sm uppercase tracking-[0.3em] text-[--color-primary-alt]">Page introuvable</p>
        <h1 className="mt-5 text-4xl font-semibold text-[--color-text]">404</h1>
        <p className="mt-4 text-sm leading-7 text-[--color-text-secondary]">
          La page que vous recherchez n'existe pas ou a été déplacée. Revenez à votre tableau de bord pour continuer.
        </p>
        <Link href="/admin/dashboard" className="mt-8 inline-flex rounded-3xl bg-[--color-primary-alt] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[--color-primary]">
          Retour au dashboard
        </Link>
      </div>
    </div>
  );
}
