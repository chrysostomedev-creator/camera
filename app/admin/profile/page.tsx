import React from 'react';
import PageHeader from '../../../components/ui/PageHeader';

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Profil" subtitle="Gérez vos informations personnelles et vos préférences" />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-[--color-text]">Mon profil</h2>
          <div className="mt-5 space-y-5 text-sm text-[--color-text-secondary]">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="font-medium text-[--color-text]">Nom</p>
                <p>Admin CamAdmin CI</p>
              </div>
              <div>
                <p className="font-medium text-[--color-text]">Email</p>
                <p>admin@ci.local</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="font-medium text-[--color-text]">Rôle</p>
                <p>Administrateur</p>
              </div>
              <div>
                <p className="font-medium text-[--color-text]">Dernière connexion</p>
                <p>Aujourd'hui</p>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-medium text-[--color-text]">Sécurité</p>
              <p className="mt-2 text-sm text-[--color-text-secondary]">Votre session est protégée. La gestion des accès API et la double authentification seront activées prochainement.</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-[--color-text]">Actions rapides</h2>
          <div className="mt-5 space-y-3">
            <button className="w-full rounded-3xl bg-[--color-primary-alt] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[--color-primary]">Modifier le profil</button>
            <button className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[--color-text] transition hover:bg-slate-50">Changer de mot de passe</button>
          </div>
        </section>
      </div>
    </div>
  );
}
