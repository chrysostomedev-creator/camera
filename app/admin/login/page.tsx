"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

const VALID_EMAIL = 'admin@ci.local';
const VALID_PASSWORD = 'admin123';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(VALID_EMAIL);
  const [password, setPassword] = useState('admin123');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const auth = typeof window !== 'undefined' ? localStorage.getItem('camadmin_auth') : null;
    if (auth === 'true') router.replace('/admin/dashboard');
  }, [router]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.toLowerCase() === VALID_EMAIL && password === VALID_PASSWORD) {
      localStorage.setItem('camadmin_auth', 'true');
      router.push('/admin/dashboard');
      return;
    }
    setError('Identifiants incorrects. Utilisez admin@ci.local / admin123.');
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#071a2f] text-white">
      {/* Gradient déco */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(122,58,237,0.25),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.20),_transparent_30%)]" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-10">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-3xl overflow-hidden rounded-[32px] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl"
        >
          <div className="grid gap-0 lg:grid-cols-[1.05fr_1fr]">

            {/* Colonne gauche — dark */}
            <div className="bg-[#071a2f] p-10 lg:p-14">
              <div className="mb-10">
                <p className="text-sm uppercase tracking-[0.35em] text-sky-400">CamAdmin CI</p>
                <h1 className="mt-5 text-3xl font-semibold leading-tight text-white">
                  Supervision des caméras ivoiriennes
                </h1>
                <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
                  Accédez à votre tableau de vidéosurveillance avec une navigation claire et des alertes en temps réel.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-semibold text-white">Accès de démonstration</p>
                  <p className="mt-2 font-mono text-xs text-slate-300">admin@ci.local</p>
                  <p className="font-mono text-xs text-slate-300">admin123</p>
                </div>
                {/* <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-slate-200">Réseaux pris en charge :</p>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-400">
                    <li>• Analogique, IP, 4G, WiFi</li>
                    <li>• Dashboard entièrement statique</li>
                    <li>• Mock data Abidjan, prêt pour Firebase</li>
                  </ul>
                </div> */}
              </div>
            </div>

            {/* Colonne droite — blanche */}
            <div className="bg-white p-8 lg:p-12 text-slate-900">
              <div className="mb-8">
                <p className="text-sm uppercase tracking-[0.35em] text-[#071a2f]/60">Connexion</p>
                <h2 className="mt-4 text-2xl font-semibold text-slate-900">Entrez vos identifiants</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-slate-700">Adresse email</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    required
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 font-mono outline-none transition focus:border-[#071a2f] focus:ring-2 focus:ring-[#071a2f]/10"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">Mot de passe</label>
                  <div className="relative mt-2">
                    <input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      type={show ? 'text' : 'password'}
                      required
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 font-mono outline-none transition focus:border-[#071a2f] focus:ring-2 focus:ring-[#071a2f]/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShow((c) => !c)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#071a2f]/70 hover:text-[#071a2f]"
                    >
                      {show ? 'Cacher' : 'Afficher'}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700 border border-red-100">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-3xl bg-[#071a2f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 active:scale-[0.98]"
                >
                  Se connecter
                </button>
              </form>

              <p className="mt-7 text-xs text-slate-400">
                © 2025 CamAdmin CI · Abidjan, Côte d'Ivoire.
              </p>
            </div>

          </div>
        </motion.section>
      </div>
    </div>
  );
}