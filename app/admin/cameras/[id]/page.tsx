import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Camera as CameraIcon, ArrowLeft } from 'lucide-react';
import { CAMERAS } from '../../../../core/mockData';
import PageHeader from '../../../../components/ui/PageHeader';
import CameraTypeTag from '../../../../components/cameras/CameraTypeTag';
import CameraStatusBadge from '../../../../components/cameras/CameraStatusBadge';

interface PageProps {
  params: { id: string };
}

export default function CameraDetailPage({ params }: PageProps) {
  const camera = CAMERAS.find((item) => item.id === params.id);

  if (!camera) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <PageHeader title={camera.nom} subtitle={`Détails de la caméra ${camera.id}`} />

      <div className="grid gap-6 xl:grid-cols-[1.6fr_0.9fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 text-sm text-[--color-text-secondary]">
              <ArrowLeft size={18} />
              <Link href="/admin/cameras" className="font-medium text-[--color-primary-alt] hover:text-[--color-primary]">Retour à la liste</Link>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <CameraTypeTag type={camera.type} />
              <CameraStatusBadge status={camera.status} />
            </div>
          </div>

          <div className="aspect-video w-full overflow-hidden rounded-3xl bg-slate-900 text-white shadow-inner">
            <div className="relative h-full w-full bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.26),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(124,58,237,0.2),_transparent_20%)]">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <CameraIcon size={40} />
                <p className="text-sm uppercase tracking-[0.3em] text-slate-300/80">Flux en direct</p>
                <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white/90">Simulé pour démonstration</div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-[--color-text-secondary]">Localisation</p>
              <p className="mt-2 text-sm text-[--color-text]">{camera.localisation}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-[--color-text-secondary]">Quartier</p>
              <p className="mt-2 text-sm text-[--color-text]">{camera.quartier}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-[--color-text-secondary]">Adresse IP</p>
              <p className="mt-2 mono text-sm text-[--color-text]">{camera.adresseIP || 'Non renseignée'}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-[--color-text-secondary]">Dernière connexion</p>
              <p className="mt-2 text-sm text-[--color-text]">{new Date(camera.derniereConnexion).toLocaleString()}</p>
            </div>
          </div>
        </section>

        <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h3 className="text-lg font-semibold text-[--color-text]">Détails techniques</h3>
            <p className="mt-2 text-sm text-[--color-text-secondary]">Informations sur le modèle, l’installation et le signal.</p>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-[--color-text-secondary]">Marque / Modèle</p>
              <p className="mt-2 text-sm text-[--color-text]">{camera.marque ?? 'N/A'} / {camera.modele ?? 'N/A'}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-[--color-text-secondary]">Résolution</p>
              <p className="mt-2 text-sm text-[--color-text]">{camera.resolutionVideo ?? 'N/A'}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-[--color-text-secondary]">Signal</p>
              <p className="mt-2 text-sm text-[--color-text]">{camera.signalForce ? `${camera.signalForce}%` : 'Non applicable'}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-[--color-text-secondary]">Notes du technicien</p>
              <p className="mt-2 text-sm text-[--color-text]">{camera.notesTechnicien ?? 'Aucune note pour le moment.'}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
