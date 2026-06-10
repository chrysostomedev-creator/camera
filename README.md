#  CamCI — Plateforme d'Administration de Caméras de Surveillance

> Système de gestion centralisée pour caméras analogiques, IP, 4G et WiFi installées dans des résidences ivoiriennes.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Firebase](https://img.shields.io/badge/Firebase-Firestore-orange?logo=firebase)
![Django](https://img.shields.io/badge/Django-4.x-green?logo=django)
![Python](https://img.shields.io/badge/Python-3.11+-blue?logo=python)
![IoT](https://img.shields.io/badge/IoT-Ready-7C3AED)

---

## 🎯 Vision du Projet

CamAdmin CI est une plateforme web **monolithique, responsive et multiplateforme** dédiée aux techniciens et administrateurs de sécurité en Côte d'Ivoire. Elle permet de superviser en temps réel l'ensemble du parc de caméras installées dans les habitations : état de connexion, type de technologie, localisation, alertes et historique.

---

## 🏗️ Stack Technique

| Couche | Technologie | Rôle |
|--------|------------|------|
| **Frontend** | Next.js 16 + TypeScript | Interface admin responsive |
| **UI Components** | Tailwind CSS + shadcn/ui | Design system |
| **Animations** | Framer Motion | Transitions fluides |
| **Icônes** | Lucide React | Outline 2px stroke |
| **Auth & DB** | Firebase (Auth + Firestore) | Phase statique + réelle |
| **Backend API** | Django REST Framework | Endpoints IoT + métier |
| **IoT / Caméras** | Python + bibliothèques spécialisées | Connexion aux devices |
| **Fonts** | Inter + IBM Plex Mono | UI + Data |

---

## 📁 Architecture du Projet

```
camadmin-ci/
│
├── app/                              # Next.js App Router
│   ├── admin/
│   │   ├── layout.tsx                # Guard Auth + Layout Sidebar/Navbar
│   │   ├── login/page.tsx            # Page de connexion admin
│   │   ├── dashboard/page.tsx        # Tableau de bord principal
│   │   ├── cameras/
│   │   │   ├── page.tsx              # Liste de toutes les caméras
│   │   │   ├── [id]/page.tsx         # Détail d'une caméra
│   │   │   ├── analogiques/page.tsx  # Caméras analogiques
│   │   │   ├── ip/page.tsx           # Caméras IP
│   │   │   ├── 4g/page.tsx           # Caméras 4G
│   │   │   └── wifi/page.tsx         # Caméras WiFi
│   │   ├── installations/page.tsx    # Gestion des maisons / sites
│   │   ├── alertes/page.tsx          # Centre d'alertes temps réel
│   │   ├── techniciens/page.tsx      # Gestion des techniciens terrain
│   │   ├── rapports/page.tsx         # Rapports & statistiques
│   │   ├── notifications/page.tsx    # Notifications système
│   │   └── parametres/page.tsx       # Réglages du compte
│
├── components/
│   ├── layouts/
│   │   ├── Sidebar.tsx               # Nav latérale #0B1F3A
│   │   ├── Navbar.tsx                # Barre top avec recherche/notifs
│   │   └── BottomBar.tsx             # Nav mobile bottom bar
│   ├── cameras/
│   │   ├── CameraCard.tsx            # Carte caméra avec badge statut
│   │   ├── CameraTable.tsx           # Vue tableau des caméras
│   │   ├── CameraStatusBadge.tsx     # Pastille en ligne / hors ligne
│   │   ├── CameraTypeTag.tsx         # Tag IP / 4G / WiFi / Analogique
│   │   └── CameraDetailPanel.tsx     # Panneau latéral détail caméra
│   ├── dashboard/
│   │   ├── StatsCard.tsx             # Carte KPI (total, online, offline)
│   │   ├── CameraDonutChart.tsx      # Donut répartition par type
│   │   ├── AlertsTimeline.tsx        # Timeline des alertes récentes
│   │   ├── OnlineRateCard.tsx        # Taux de disponibilité
│   │   └── InstallationMap.tsx       # Carte des installations (Abidjan)
│   ├── ui/
│   │   ├── DataTable.tsx             # Table réutilisable avec zebra
│   │   ├── PageHeader.tsx            # En-tête de page avec breadcrumb
│   │   ├── Paginate.tsx              # Pagination universelle
│   │   ├── SearchInput.tsx           # Champ recherche avec debounce
│   │   ├── SideDetailsPanel.tsx      # Panneau latéral générique
│   │   ├── StatusDot.tsx             # Point de statut animé
│   │   └── EmptyState.tsx            # État vide illustré
│   └── shared/
│       ├── AlertBanner.tsx           # Bannière d'alerte critique
│       └── ConfirmModal.tsx          # Modal de confirmation action
│
├── contexts/
│   ├── AuthContext.tsx               # Session Firebase Auth
│   └── ThemeContext.tsx              # Thème light/dark (future)
│
├── hooks/
│   ├── admin/
│   │   ├── useCameras.ts             # Fetch + état caméras
│   │   ├── useAlerts.ts              # Flux alertes temps réel
│   │   ├── useInstallations.ts       # Sites / maisons
│   │   ├── useTechniciens.ts         # Équipes terrain
│   │   └── useDashboardStats.ts      # Agrégats dashboard
│   └── shared/
│       ├── useDebounce.ts
│       └── usePagination.ts
│
├── services/
│   ├── api.service.ts                # Instance Axios + intercepteurs token
│   ├── auth/
│   │   └── index.service.ts          # Login / logout / refresh
│   └── admin/
│       ├── cameras.service.ts        # CRUD caméras
│       ├── alerts.service.ts         # Gestion alertes
│       ├── installations.service.ts  # Sites & maisons
│       ├── dashboard.service.ts      # Stats agrégées
│       └── techniciens.service.ts    # Équipes terrain
│
├── types/
│   └── index.ts                      # Interfaces TypeScript centralisées
│
├── core/
│   ├── firebase.ts                   # Init Firebase (app, auth, firestore)
│   ├── constants.ts                  # Constantes globales (types caméras, statuts)
│   └── utils.ts                      # Helpers (formatDate, formatIP, etc.)
│
├── api/                              # Backend Django REST Framework
│   ├── manage.py
│   ├── requirements.txt
│   ├── camadmin/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── cameras/
│   │   ├── models.py                 # Camera, Installation, Alert
│   │   ├── serializers.py
│   │   ├── views.py                  # ViewSets REST
│   │   ├── urls.py
│   │   └── iot/
│   │       ├── scanner.py            # Scan réseau caméras IP/WiFi
│   │       ├── rtsp_checker.py       # Vérif flux RTSP
│   │       ├── 4g_monitor.py         # Monitoring signal 4G
│   │       └── analog_detector.py    # Détection caméra analogique
│   └── auth_api/
│       ├── models.py
│       └── views.py
│
├── public/
│   └── icons/                        # Icônes caméras SVG
│
├── .env.local                        # Variables Firebase + API URL
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 🎨 Charte Graphique

### Palette de Couleurs

| Usage | Nom | Hex |
|-------|-----|-----|
| Primaire | Bleu Nuit | `#0B1F3A` |
| Primaire Alt | Bleu Profond | `#1E3A8A` |
| Accent 1 | Saumon Doux | `#FF8A7A` |
| Accent 2 | Violet Brume | `#7C3AED` |
| Fond app | Gris Bleuté | `#F5F7FA` |
| Cartes | Blanc Pur | `#FFFFFF` |
| Texte principal | Anthracite | `#1F2937` |
| Texte secondaire | Gris Froid | `#64748B` |
| Caméra online | Bleu Glacier | `#0EA5E9` |
| Caméra offline | Saumon Vif | `#FF6B6B` |
| Danger/Critique | Rouge Foncé | `#DC2626` |

> **Ratio** : 60% Bleu nuit/blanc/gris · 30% Bleu profond · 10% Saumon/Violet pour les actions

### Typographie

- **UI & Titres** : [Inter](https://fonts.google.com/specimen/Inter) — Bold/SemiBold/Medium/Regular
- **Données / IDs** : [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) — pour adresses IP, IDs caméras, timestamps

### Hiérarchie

| Niveau | Style | Taille |
|--------|-------|--------|
| H1 Dashboard | Inter Bold | 32px / 40px |
| H2 Section | Inter SemiBold | 24px / 32px |
| H3 Carte | Inter Medium | 18px / 28px |
| Body | Inter Regular | 15px / 24px |
| Meta/Labels | Inter Regular | 13px / 20px |
| Données | IBM Plex Mono | 14px |

---

## 📦 Types de Caméras Supportés

```typescript
export type CameraType = 'ANALOGIQUE' | 'IP' | '4G' | 'WIFI';

export type CameraStatus = 'ONLINE' | 'OFFLINE' | 'MAINTENANCE' | 'UNKNOWN';
```

| Type | Description | Protocole | Spécificité IoT |
|------|-------------|-----------|-----------------|
| **Analogique** | Caméra classique via DVR | CVBS/HD-CVI | Détection via carte capture |
| **IP** | Caméra réseau Ethernet | RTSP / ONVIF | Scan IP + ping |
| **4G** | Caméra autonome SIM | LTE / HTTP | Signal GSM + connectivité data |
| **WiFi** | Caméra sans fil | RTSP / HTTP | Scan WiFi réseau local |

---

## 🔥 Firebase — Configuration

```typescript
// core/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

### Collections Firestore

```
cameras/           → Toutes les caméras (type, statut, localisation...)
installations/     → Maisons / sites clients
alerts/            → Journal d'alertes
technicians/       → Équipes terrain
users/             → Admins de la plateforme
```

---

## 🚀 Installation

### Prérequis

- Node.js ≥ 18.x
- Python ≥ 3.11
- pnpm ou npm
- Compte Firebase

### 1. Cloner & installer le frontend

```bash
git clone https://github.com/ton-org/camadmin-ci.git
cd camadmin-ci

# Installer les dépendances Next.js

npm install
```

### 2. Variables d'environnement

```bash
cp .env.example .env.local
```

```env
# .env.local
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...

NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 3. Lancer le frontend

```bash
npm run dev
# Accès → http://localhost:3000/admin/dashboard
```

### 4. Installer & lancer le backend Django

```bash
cd api/
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
# API → http://localhost:8000/api/
```

---

## 📦 Dépendances Frontend (Next.js)

```json
{
  "dependencies": {
    "next": "^16.0.0",
    "react": "^18.x",
    "react-dom": "^18.x",
    "typescript": "^5.x",

    "firebase": "^10.x",
    "axios": "^1.x",

    "lucide-react": "latest",
    "framer-motion": "^11.x",

    "tailwindcss": "^3.x",
    "@tailwindcss/forms": "latest",

    "recharts": "^2.x",

    "clsx": "latest",
    "date-fns": "^3.x",

    "@radix-ui/react-dialog": "latest",
    "@radix-ui/react-dropdown-menu": "latest",
    "@radix-ui/react-tooltip": "latest",

    "react-hot-toast": "latest"
  },
  "devDependencies": {
    "@types/react": "latest",
    "@types/node": "latest",
    "eslint": "latest",
    "eslint-config-next": "latest",
    "prettier": "latest"
  }
}
```

**Installation en une commande :**

```bash
pnpm add firebase axios lucide-react framer-motion recharts clsx date-fns react-hot-toast @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tooltip
pnpm add -D @types/react @types/node prettier eslint eslint-config-next
pnpm add tailwindcss @tailwindcss/forms postcss autoprefixer
```

---

## 🐍 Dépendances Backend & IoT (Python)

### `api/requirements.txt`

```txt
# ── Framework Web ─────────────────────────────────
django==4.2.*
djangorestframework==3.15.*
django-cors-headers==4.*
django-environ==0.11.*
gunicorn==21.*

# ── Authentification ──────────────────────────────
djangorestframework-simplejwt==5.*
firebase-admin==6.*                # Vérification tokens Firebase côté serveur

# ── Base de données ───────────────────────────────
psycopg2-binary==2.9.*             # PostgreSQL
# sqlite3 inclus Python (développement)

# ── IoT – Réseau & Caméras IP ─────────────────────
opencv-python-headless==4.9.*      # Capture flux vidéo RTSP
onvif-zeep==0.2.*                  # Protocole ONVIF caméras IP
impacket==0.12.*                   # Scan réseau bas niveau
scapy==2.5.*                       # Paquets réseau & discovery
python-nmap==0.7.*                 # Scan ports caméras IP

# ── IoT – Flux RTSP / Streaming ───────────────────
av==12.*                           # PyAV : décodage flux vidéo RTSP
aiortsp==0.3.*                     # Client RTSP async

# ── IoT – Caméras 4G ─────────────────────────────
pyserial==3.5.*                    # Communication port série modems
requests==2.31.*                   # HTTP pour caméras 4G avec API REST

# ── IoT – WiFi ───────────────────────────────────
pywifi==1.1.*                      # Scan réseaux WiFi
netifaces==0.11.*                  # Interfaces réseau locales

# ── Tâches Async / Planification ─────────────────
celery==5.3.*                      # File de tâches asynchrones
redis==5.*                         # Broker Celery
django-celery-beat==2.6.*          # Tâches périodiques (heartbeat caméras)

# ── WebSockets (alertes temps réel) ──────────────
channels==4.*                      # Django Channels
channels-redis==4.*                # Backend WebSocket via Redis
daphne==4.*                        # Serveur ASGI

# ── Utilitaires ──────────────────────────────────
Pillow==10.*                       # Traitement images (screenshots caméras)
python-dateutil==2.9.*
python-dotenv==1.0.*
ipaddress                          # Inclus Python 3.3+
```

### Installation Python

```bash
cd api/
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

---

## 🌍 Contexte Ivoirien — Adaptations Spécifiques

| Contrainte | Adaptation technique |
|-----------|---------------------|
| Connexion instable | Cache Firestore offline + retry Axios |
| Caméras 4G MTN/Orange CI | Support APN locaux, monitoring signal |
| Adresses non formalisées | Champ "repère" texte libre (ex: "Cocody Riviera 3, face Total") |
| Mobile-first | Bottom nav sur mobile, cards en liste |
| Techniciens terrain | Interface simplifiée, statuts en français |
| Fuseaux horaires | `Africa/Abidjan` (UTC+0) configuré par défaut |

---

## 📱 Responsive Design

| Breakpoint | Comportement |
|-----------|-------------|
| 360px (mobile) | Bottom bar nav, cards en liste full-width |
| 768px (tablette) | Sidebar collapsée, grille 2 colonnes |
| 1024px (laptop) | Sidebar déployée, grille 3 colonnes |
| 1440px (desktop) | Layout complet, panneaux latéraux |

---

## 🗺️ Roadmap

### Phase 1 — Statique (En cours)
- [x] Architecture projet & charte graphique
- [ ] Layout Sidebar + Navbar
- [ ] Dashboard avec mock data
- [ ] Liste caméras avec filtres par type
- [ ] Détail caméra — panneau latéral
- [ ] Page alertes (statique)
- [ ] Login Firebase Auth

### Phase 2 — Connexion Firebase
- [ ] CRUD caméras → Firestore
- [ ] Auth réelle (admin uniquement)
- [ ] Alertes temps réel → Firestore listeners
- [ ] Notifications push

### Phase 3 — Backend IoT (Django)
- [ ] API REST Django — caméras, installations, alertes
- [ ] Scanner réseau caméras IP / WiFi (Celery)
- [ ] Heartbeat caméras (tâche périodique)
- [ ] WebSocket — statuts temps réel
- [ ] Intégration caméras 4G MTN/Orange CI

### Phase 4 — Production
- [ ] Déploiement Vercel (frontend)
- [ ] Déploiement Railway / Render (Django)
- [ ] Monitoring & logs
- [ ] PWA (Progressive Web App)

---

## 🤝 Contribution

```bash
# Créer une branche feature
git checkout -b feature/camera-detail-panel

# Commit conventionnel
git commit -m "feat(cameras): add detail panel with RTSP status"

# Pull request → main
```

**Convention commits :** `feat` · `fix` · `chore` · `docs` · `refactor` · `style`

---

## 📄 Licence

MIT — Projet développé dans le contexte ivoirien.

---

> *"Sécuriser chaque maison, une caméra à la fois."* 🇨🇮
#   c a m e r a  
 #   c a m e r a  
 