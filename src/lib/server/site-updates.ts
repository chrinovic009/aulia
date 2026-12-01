/**
 * Mises à jour du site livrées avec le code.
 *
 * Le contenu en ligne vient de la base : quand le code corrige un texte déjà publié
 * (statut, formulation), la base garderait l'ancienne version. Chaque mise à jour listée ici
 * est appliquée UNE SEULE FOIS, au premier chargement après le déploiement :
 *  - seuls les champs dont la valeur en ligne est encore l'ancienne valeur (`from`) changent :
 *    un texte modifié entre-temps dans l'administration n'est jamais écrasé ;
 *  - la nouvelle valeur est celle du code (blocs du catalogue) ;
 *  - la version est publiée au nom du fondateur, avec une note, inscrite au journal,
 *    et reste rétablissable depuis l'historique du bloc.
 */
import type { Prisma } from '@prisma/client';
import { blockCatalog } from '../../data/blocks.ts';
import { db } from './db.ts';
import { audit } from './audit.ts';

type Lang = 'en' | 'fr';
type Path = (string | number)[];
type Change = { block: string; path: Path; from: Record<Lang, unknown> };
type Update = { id: string; label: string; changes: Change[] };

export const UPDATES: Update[] = [
  {
    id: '2026-11-18-anima-care',
    label: 'ANIMA en service (premier agent), AULIA Care en pilote',
    changes: [
      { block: 'anima', path: ['status'], from: { en: 'target', fr: 'target' } },
      {
        block: 'page:anima', path: ['meta'],
        from: {
          en: 'ANIMA, the transversal intelligence architecture envisioned by AULIA to perceive, understand, anticipate, coordinate and act across specialised systems.',
          fr: "ANIMA, l'architecture d'intelligence transversale imaginée par AULIA pour percevoir, comprendre, anticiper, coordonner et agir à travers des systèmes spécialisés.",
        },
      },
      { block: 'page:anima', path: ['state'], from: { en: 'Long-term research programme', fr: 'Programme de recherche de long terme' } },
      {
        block: 'page:anima', path: ['archNote'],
        from: { en: 'Target architecture — no module is presented as implemented.', fr: "Architecture cible — aucun module n'est présenté comme implémenté." },
      },
      {
        block: 'page:ecosystem', path: ['lead'],
        from: {
          en: 'AULIA at the centre. Specialised companies around it. ANIMA, in time, between them.',
          fr: 'AULIA au centre. Des entreprises spécialisées autour. ANIMA, à terme, entre elles.',
        },
      },
      {
        block: 'page:ecosystem', path: ['roles', 2, 'text'],
        from: { en: 'Transversal intelligence layer — target architecture', fr: "Couche d'intelligence transversale — architecture cible" },
      },
      { block: 'entity:care', path: ['status'], from: { en: 'dev', fr: 'dev' } },
      { block: 'entity:care', path: ['capabilities', 0, 'status'], from: { en: 'dev', fr: 'dev' } },
    ],
  },
  {
    id: '2026-11-20-flow',
    label: 'Nouvelle fiche AULIA Flow (en pilote dans une usine)',
    changes: [
      { block: 'entity:flow', path: ["sector"], from: { en: "Organisational & operational intelligence", fr: "Intelligence organisationnelle & opérationnelle" } },
      { block: 'entity:flow', path: ["status"], from: { en: "design", fr: "design" } },
      { block: 'entity:flow', path: ["tagline"], from: { en: "Master the flow of information, resources and operations.", fr: "Maîtriser la circulation des informations, des ressources et des opérations." } },
      { block: 'entity:flow', path: ["summary"], from: { en: "Helping organisations master their operations, resources, finances, production and information flows.", fr: "Aider les organisations à maîtriser leurs opérations, leurs ressources, leurs finances, leur production et leurs flux d'information." } },
      { block: 'entity:flow', path: ["presentation"], from: { en: ["AULIA Flow aims to improve how information, resources and operations move within organisations.","It should make it possible to understand how resources and information circulate, where they get stuck and what needs to be anticipated."], fr: ["AULIA Flow vise à améliorer la circulation des informations, des ressources et des opérations au sein des organisations.","Elle doit permettre de comprendre comment les ressources et les informations se déplacent, où elles se bloquent et ce qu'il faut anticiper."] } },
      { block: 'entity:flow', path: ["problems"], from: { en: ["Information scattered across tools, files and departments.","Stock-outs and delays discovered too late.","Limited visibility over operations and performance.","Difficult coordination between teams and sites."], fr: ["Des informations dispersées entre outils, fichiers et services.","Des ruptures de stock et des retards découverts trop tard.","Une visibilité limitée sur les opérations et les performances.","Une coordination difficile entre équipes et sites."] } },
      { block: 'entity:flow', path: ["mission"], from: { en: "To give organisations a clear, up-to-date view of their flows so they can decide earlier and coordinate better.", fr: "Donner aux organisations une vision claire et à jour de leurs flux pour décider plus tôt et coordonner mieux." } },
      { block: 'entity:flow', path: ["capabilities"], from: { en: [{"title":"Resources & procurement","text":"Tracking stock, logistics and supply.","status":"design"},{"title":"Operations & production","text":"Tracking operations and coordinating activities.","status":"design"},{"title":"Finance & performance","text":"Financial tracking and performance indicators.","status":"design"},{"title":"Operational forecasting","text":"Analysing flows and anticipating pressure points.","status":"design"}], fr: [{"title":"Ressources & approvisionnement","text":"Suivi des stocks, de la logistique et des approvisionnements.","status":"design"},{"title":"Opérations & production","text":"Suivi des opérations et coordination des activités.","status":"design"},{"title":"Finances & performance","text":"Suivi financier et indicateurs de performance.","status":"design"},{"title":"Prévisions opérationnelles","text":"Analyse des flux et anticipation des tensions.","status":"design"}] } },
      { block: 'entity:flow', path: ["architecture"], from: { en: [{"title":"A unified view","text":"Connecting operational data that today lives in separate systems."},{"title":"Visible flows","text":"Visualising processes to spot bottlenecks."},{"title":"Prepared decisions","text":"Proposing actions, always subject to validation."}], fr: [{"title":"Une vue unifiée","text":"Relier les données opérationnelles qui vivent aujourd'hui dans des systèmes séparés."},{"title":"Des flux visibles","text":"Visualiser les processus pour repérer les blocages."},{"title":"Des décisions préparées","text":"Proposer des actions, toujours soumises à validation."}] } },
      { block: 'entity:flow', path: ["ecosystem"], from: { en: "AULIA Flow carries the organisational dimension of the ecosystem.", fr: "AULIA Flow porte la dimension organisationnelle de l'écosystème." } },
    ],
  },
  {
    id: '2026-11-23-flow-anima',
    label: 'Légendes ANIMA : premier agent en service',
    changes: [
      { block: 'ui', path: ['animaLayer'], from: { en: 'ANIMA — transversal layer, target architecture', fr: 'ANIMA — couche transversale, architecture cible' } },
      {
        block: 'ui', path: ['coreCaption'],
        from: { en: 'Target architecture — conceptual representation, not operational.', fr: 'Architecture cible — représentation conceptuelle, non opérationnelle.' },
      },
    ],
  },
  {
    id: '2026-11-23-equipe-regal',
    label: 'Équipe : Kasompe Kakese Régal',
    // ajouté seulement si la 2e place de la liste est encore libre (jamais par-dessus un membre ajouté à la main)
    changes: [{ block: 'team', path: ['members', 1], from: { en: undefined, fr: undefined } }],
  },
  {
    id: '2026-11-23-sans-date-de-naissance',
    label: 'Fondateur : sans date de naissance, « développeur full-stack »',
    changes: [
      {
        block: 'team', path: ['members', 0, 'expertise'],
        from: { en: 'Software engineer · full-stack developer', fr: 'Ingénieur en génie logiciel · développeur full-stack' },
      },
      {
        block: 'team', path: ['members', 0, 'bio'],
        from: {
          en: 'Congolese, born in 2003. He founded AULIA to build, from the DRC, solutions the world can also benefit from.',
          fr: 'Congolais, né en 2003. Il a fondé AULIA pour construire, depuis la RDC, des solutions dont le monde pourra aussi bénéficier.',
        },
      },
      {
        block: 'page:about', path: ['fIntro'],
        from: {
          en: 'Software engineer, born in 2003, Congolese. He founded AULIA to build, from the DRC, solutions the world can also benefit from.',
          fr: 'Ingénieur en génie logiciel, né en 2003, congolais. Il a fondé AULIA pour construire, depuis la RDC, des solutions dont le monde pourra aussi bénéficier.',
        },
      },
    ],
  },
  {
    id: '2026-12-01-flow-care-anima',
    label: 'Flow pour toute entreprise (hors ligne, ANIMA), unités du Core de Care, agents ANIMA',
    // valeurs précédentes du code : un champ modifié entre-temps dans l'administration n'est pas remplacé
    changes: [
      {
        "block": "entity:flow",
        "path": [
          "sector"
        ],
        "from": {
          "en": "Operations management, coordination & control",
          "fr": "Gestion, coordination & pilotage des opérations"
        }
      },
      {
        "block": "entity:flow",
        "path": [
          "summary"
        ],
        "from": {
          "en": "A solution that connects and structures production, finance, logistics, inventory, sales and marketing so companies can be run on reliable data.",
          "fr": "Une solution qui connecte et structure la production, les finances, la logistique, les stocks, les ventes et le marketing pour piloter l'entreprise sur des données fiables."
        }
      },
      {
        "block": "entity:flow",
        "path": [
          "presentation"
        ],
        "from": {
          "en": [
            "AULIA Flow is a technology solution dedicated to managing, coordinating and steering business operations.",
            "It connects and structures the main functions of an organisation: production, finance, logistics, inventory, sales and marketing. Information flows between departments and leaders decide on reliable data.",
            "It is designed for SMEs, large companies, industries, and mining, trading and logistics businesses. AULIA Flow is already running in a production plant."
          ],
          "fr": [
            "AULIA Flow est une solution technologique dédiée à la gestion, à la coordination et au pilotage des opérations des entreprises.",
            "Elle connecte et structure les principales fonctions d'une organisation : production, finances, logistique, stocks, ventes et marketing. L'information circule entre les services et les dirigeants décident à partir de données fiables.",
            "Elle s'adresse aux PME, aux grandes entreprises, aux industries ainsi qu'aux entreprises minières, commerciales et logistiques. AULIA Flow fonctionne déjà dans une usine de production."
          ]
        }
      },
      {
        "block": "entity:flow",
        "path": [
          "problems"
        ],
        "from": {
          "en": [
            "Information scattered across tools, files and departments.",
            "Stock-outs and delays discovered too late.",
            "Limited visibility over production, sales and performance.",
            "Decisions made without reliable, up-to-date data."
          ],
          "fr": [
            "Des informations dispersées entre outils, fichiers et services.",
            "Des ruptures de stock et des retards découverts trop tard.",
            "Une visibilité limitée sur la production, les ventes et les performances.",
            "Des décisions prises sans données fiables et à jour."
          ]
        }
      },
      {
        "block": "entity:flow",
        "path": [
          "mission"
        ],
        "from": {
          "en": "To help organisations run better, coordinate their resources better and steer their growth better.",
          "fr": "Aider les organisations à mieux fonctionner, à mieux coordonner leurs ressources et à mieux piloter leur développement."
        }
      },
      {
        "block": "entity:flow",
        "path": [
          "capabilities"
        ],
        "from": {
          "en": [
            {
              "title": "Production",
              "text": "Tracking and coordinating production operations.",
              "status": "pilot"
            },
            {
              "title": "Inventory & logistics",
              "text": "Tracking stock, supply and deliveries.",
              "status": "pilot"
            },
            {
              "title": "Finance",
              "text": "Financial tracking and performance indicators.",
              "status": "pilot"
            },
            {
              "title": "Sales & marketing",
              "text": "Tracking sales and commercial actions.",
              "status": "pilot"
            }
          ],
          "fr": [
            {
              "title": "Production",
              "text": "Suivi et coordination des opérations de production.",
              "status": "pilot"
            },
            {
              "title": "Stocks & logistique",
              "text": "Suivi des stocks, des approvisionnements et des livraisons.",
              "status": "pilot"
            },
            {
              "title": "Finances",
              "text": "Suivi financier et indicateurs de performance.",
              "status": "pilot"
            },
            {
              "title": "Ventes & marketing",
              "text": "Suivi des ventes et des actions commerciales.",
              "status": "pilot"
            }
          ]
        }
      },
      {
        "block": "entity:flow",
        "path": [
          "architecture"
        ],
        "from": {
          "en": [
            {
              "title": "Connected functions",
              "text": "Linking production, finance, logistics, inventory, sales and marketing in one system."
            },
            {
              "title": "Information that flows",
              "text": "Sharing structured, up-to-date information between departments."
            },
            {
              "title": "Data-driven steering",
              "text": "Giving leaders reliable indicators to decide."
            }
          ],
          "fr": [
            {
              "title": "Des fonctions connectées",
              "text": "Relier production, finances, logistique, stocks, ventes et marketing dans un même système."
            },
            {
              "title": "Une information qui circule",
              "text": "Partager entre les services une information structurée et à jour."
            },
            {
              "title": "Un pilotage fondé sur les données",
              "text": "Donner aux dirigeants des indicateurs fiables pour décider."
            }
          ]
        }
      },
      {
        "block": "entity:flow",
        "path": [
          "animaLink"
        ],
        "from": {
          "en": "ANIMA could detect a stock-out risk, explain its causes and prepare a redistribution subject to validation. A target-architecture possibility.",
          "fr": "ANIMA pourrait détecter un risque de rupture, en expliquer les facteurs et préparer une redistribution soumise à validation. Possibilité d'architecture cible."
        }
      },
      {
        "block": "entity:care",
        "path": [
          "capabilities"
        ],
        "from": {
          "en": [
            {
              "title": "AULIA Care Core",
              "text": "The operational foundation: patients, medical records, consultations, admissions, users, departments and administration. Priorities: reliability, security, traceability, data consistency.",
              "status": "pilot"
            },
            {
              "title": "Diagnostic Agent",
              "text": "A clinical assistance layer: extracting and structuring information, summaries, risk-factor detection, and justified lines of investigation submitted to the professional.",
              "status": "design"
            },
            {
              "title": "Connected Care",
              "text": "Secure interoperability: continuity of records between authorised facilities, controlled sharing, integration of compatible systems and equipment.",
              "status": "design"
            }
          ],
          "fr": [
            {
              "title": "AULIA Care Core",
              "text": "Le socle opérationnel : patients, dossiers médicaux, consultations, hospitalisations, utilisateurs, services et administration. Priorités : fiabilité, sécurité, traçabilité, cohérence des données.",
              "status": "pilot"
            },
            {
              "title": "Diagnostic Agent",
              "text": "Une couche d'assistance clinique : extraction et structuration d'informations, synthèses, repérage de facteurs de risque, pistes d'investigation justifiées et soumises au professionnel.",
              "status": "design"
            },
            {
              "title": "Connected Care",
              "text": "Interopérabilité sécurisée : continuité des dossiers entre établissements autorisés, partage contrôlé, intégration de systèmes et équipements compatibles.",
              "status": "design"
            }
          ]
        }
      },
      {
        "block": "entity:care",
        "path": [
          "architecture"
        ],
        "from": {
          "en": [
            {
              "title": "The Core works on its own",
              "text": "A facility can run an operational infrastructure without having to use artificial intelligence. Intelligence enriches the foundation; connectivity extends it."
            },
            {
              "title": "Data sovereignty",
              "text": "Deployment within the facility’s own infrastructure where appropriate, role-based access control, logging of sensitive operations, backup and recovery."
            },
            {
              "title": "Prove before scaling",
              "text": "Consolidate the Core, earn trust in the field, then develop clinical intelligence with proper validation, and finally extend connectivity."
            }
          ],
          "fr": [
            {
              "title": "Le Core fonctionne seul",
              "text": "Un établissement peut disposer d'une infrastructure opérationnelle sans être obligé d'utiliser l'intelligence artificielle. L'intelligence enrichit le socle ; la connectivité étend ses possibilités."
            },
            {
              "title": "Souveraineté des données",
              "text": "Déploiement dans l'infrastructure de l'établissement lorsque c'est approprié, contrôle des accès selon les responsabilités, journalisation des opérations sensibles, sauvegarde et restauration."
            },
            {
              "title": "Prouver avant de grandir",
              "text": "Consolider le Core, gagner la confiance du terrain, puis développer l'intelligence clinique avec validation, et enfin étendre la connectivité."
            }
          ]
        }
      },
      {
        "block": "entity:care",
        "path": [
          "animaLink"
        ],
        "from": {
          "en": "In time, ANIMA could help structure observations dictated by a professional — including in Swahili — and highlight the points to be validated. This integration belongs to the target architecture.",
          "fr": "À terme, ANIMA pourrait aider à structurer des observations dictées par un professionnel — y compris en swahili — et à faire ressortir les éléments à valider. Cette intégration relève de l'architecture cible."
        }
      },
      {
        "block": "page:home",
        "path": [
          "careText"
        ],
        "from": {
          "en": "Our health company comes first. Its Core layer — patients, records, consultations, admissions, administration — is ready to run in a clinic and is in pilot phase. Diagnostic assistance and connected care come next.",
          "fr": "Notre société de santé passe en premier. Sa couche Core — patients, dossiers, consultations, admissions, administration — est prête à fonctionner dans une clinique et en phase pilote. L’assistance au diagnostic et la continuité des soins suivront."
        }
      },
      {
        "block": "page:home",
        "path": [
          "careList"
        ],
        "from": {
          "en": [
            "Core — patients, records, consultations, admissions",
            "Diagnostic Agent — clinical assistance (in development)",
            "Connected Care — secure interoperability (next)"
          ],
          "fr": [
            "Core — patients, dossiers, consultations, admissions",
            "Diagnostic Agent — assistance clinique (en développement)",
            "Connected Care — interopérabilité sécurisée (ensuite)"
          ]
        }
      },
      {
        "block": "page:anima",
        "path": [
          "meta"
        ],
        "from": {
          "en": "ANIMA, the transversal intelligence architecture of AULIA. Its first agent is already in service on this site; the full architecture is being built step by step.",
          "fr": "ANIMA, l'architecture d'intelligence transversale d'AULIA. Son premier agent est déjà en service sur ce site ; l'architecture complète se construit étape par étape."
        }
      },
      {
        "block": "page:anima",
        "path": [
          "state"
        ],
        "from": {
          "en": "First agent in service · full architecture in development",
          "fr": "Premier agent en service · architecture complète en développement"
        }
      },
      {
        "block": "page:anima",
        "path": [
          "archNote"
        ],
        "from": {
          "en": "Already in service through its first agent: conversation (text and voice), memory, appointment booking and governance. Multimodal perception, anticipation and coordination between subsidiaries are in development.",
          "fr": "Déjà en service à travers son premier agent : conversation (écrit et voix), mémoire, prise de rendez-vous et gouvernance. La perception multimodale, l'anticipation et la coordination entre filiales sont en développement."
        }
      },
      {
        "block": "page:ecosystem",
        "path": [
          "lead"
        ],
        "from": {
          "en": "AULIA at the centre. Specialised companies around it. ANIMA between them — its first agent is already in service.",
          "fr": "AULIA au centre. Des entreprises spécialisées autour. ANIMA entre elles — son premier agent est déjà en service."
        }
      },
      {
        "block": "page:ecosystem",
        "path": [
          "roles"
        ],
        "from": {
          "en": [
            {
              "icon": "building",
              "title": "AULIA",
              "text": "Parent company: vision, doctrine, governance, IP"
            },
            {
              "icon": "layers",
              "title": "Subsidiaries",
              "text": "Autonomous companies, each mastering its field"
            },
            {
              "icon": "network",
              "title": "ANIMA",
              "text": "Transversal intelligence layer — first agent in service"
            }
          ],
          "fr": [
            {
              "icon": "building",
              "title": "AULIA",
              "text": "Société mère : vision, doctrine, gouvernance, PI"
            },
            {
              "icon": "layers",
              "title": "Filiales",
              "text": "Des entreprises autonomes, chacune maître de son domaine"
            },
            {
              "icon": "network",
              "title": "ANIMA",
              "text": "Couche d'intelligence transversale — premier agent en service"
            }
          ]
        }
      },
      {
        "block": "page:entity",
        "path": [
          "animaTag"
        ],
        "from": {
          "en": "With ANIMA · target architecture",
          "fr": "Avec ANIMA · architecture cible"
        }
      },
      {
        "block": "page:about",
        "path": [
          "now"
        ],
        "from": {
          "en": [
            {
              "icon": "medical",
              "title": "AULIA Care",
              "text": "Core layer ready to run in a clinic, in pilot phase. Demo available."
            },
            {
              "icon": "network",
              "title": "ANIMA",
              "text": "First agent in service on this site: it answers by text and voice and books presentations."
            },
            {
              "icon": "link",
              "title": "Partners",
              "text": "ConnectMe, Mwinue Asimame, G20 — Journée Volley Ball."
            },
            {
              "icon": "steps",
              "title": "AULIA Flow",
              "text": "Already running in a production plant. Vigil and VR follow."
            }
          ],
          "fr": [
            {
              "icon": "medical",
              "title": "AULIA Care",
              "text": "Couche Core prête à fonctionner dans une clinique, en phase pilote. Démonstration disponible."
            },
            {
              "icon": "network",
              "title": "ANIMA",
              "text": "Premier agent en service sur ce site : il répond à l’écrit et à la voix et fixe les présentations."
            },
            {
              "icon": "link",
              "title": "Partenaires",
              "text": "ConnectMe, Mwinue Asimame, G20 — Journée Volley Ball."
            },
            {
              "icon": "steps",
              "title": "AULIA Flow",
              "text": "Fonctionne déjà dans une usine de production. Vigil et VR suivent."
            }
          ]
        }
      },
      {
        "block": "ui",
        "path": [
          "animaLayer"
        ],
        "from": {
          "en": "ANIMA — transversal layer, first agent in service",
          "fr": "ANIMA — couche transversale, premier agent en service"
        }
      },
      {
        "block": "ui",
        "path": [
          "coreCaption"
        ],
        "from": {
          "en": "First agent in service; the connections between subsidiaries are the target architecture.",
          "fr": "Premier agent en service ; les connexions entre filiales relèvent de l’architecture cible."
        }
      }
    ] as Change[],
  },
];

/**
 * Reprise : les listes d'objets (capacités, principes, tuiles…) n'avaient pas été mises à jour,
 * à cause de l'ordre des clés (corrigé ci-dessus). On rejoue ces changements une fois.
 */
const isObjList = (v: unknown) => Array.isArray(v) && v.some((x) => x && typeof x === 'object');
UPDATES.push({
  id: '2026-12-01-reprise-listes',
  label: 'Reprise des listes (capacités, principes) : Flow, Care, écosystème, À propos',
  changes: UPDATES.filter((u) => ['2026-11-20-flow', '2026-12-01-flow-care-anima'].includes(u.id))
    .flatMap((u) => u.changes)
    .filter((c) => isObjList(c.from.fr) || isObjList(c.from.en)),
});

const getAt = (o: unknown, path: Path): unknown =>
  path.reduce<unknown>((cur, k) => (cur && typeof cur === 'object' ? (cur as Record<string | number, unknown>)[k] : undefined), o);

function setAt(o: unknown, path: Path, value: unknown) {
  let cur = o as Record<string | number, unknown>;
  for (const k of path.slice(0, -1)) cur = cur[k] as Record<string | number, unknown>;
  cur[path[path.length - 1]] = value;
}

// comparaison indépendante de l'ordre des clés : PostgreSQL (jsonb) réordonne les champs des objets
const canon = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(canon) : v && typeof v === 'object'
    ? Object.fromEntries(Object.keys(v as object).sort().map((k) => [k, canon((v as Record<string, unknown>)[k])]))
    : v;
const same = (a: unknown, b: unknown) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));

/** Calcule la nouvelle version d'un bloc (ou null si rien ne change). Exporté pour les tests. */
export function patchBlock(data: unknown, changes: Change[], codeData: unknown, locale: Lang): unknown | null {
  const next = JSON.parse(JSON.stringify(data));
  let changed = false;
  for (const c of changes) {
    const current = getAt(next, c.path);
    const target = getAt(codeData, c.path);
    if (target === undefined || !same(current, c.from[locale]) || same(current, target)) continue;
    setAt(next, c.path, JSON.parse(JSON.stringify(target)));
    changed = true;
  }
  return changed ? next : null;
}

async function applyOne(u: Update) {
  const catalog = blockCatalog();
  await db!.$transaction(async (tx) => {
    // réservation : si une autre instance l'a déjà appliquée, la création échoue et tout est annulé
    await tx.animaSetting.create({ data: { key: `site:update:${u.id}`, value: { label: u.label, at: new Date().toISOString() } } });
    const founder = await tx.membership.findFirst({ where: { roleCode: 'founder', status: 'ACTIVE' }, select: { userId: true } });
    if (!founder) throw new Error('aucun fondateur');
    const byBlock = new Map<string, Change[]>();
    for (const c of u.changes) byBlock.set(c.block, [...(byBlock.get(c.block) ?? []), c]);

    for (const [key, changes] of byBlock) {
      const def = catalog.find((b) => b.key === key);
      const block = await tx.contentBlock.findUnique({ where: { key } });
      if (!def || !block) continue;
      for (const locale of ['en', 'fr'] as const) {
        const live = await tx.contentLive.findUnique({ where: { blockId_locale: { blockId: block.id, locale } } });
        if (!live) continue; // pas de version en ligne : le site affiche déjà le texte du code
        const next = patchBlock(live.data, changes, def.data[locale], locale);
        if (!next) continue;
        const now = new Date();
        const note = `Mise à jour livrée avec le code : ${u.label}`;
        await tx.contentVersion.updateMany({ where: { blockId: block.id, locale, status: 'PUBLISHED' }, data: { status: 'ARCHIVED' } });
        const v = await tx.contentVersion.create({
          data: {
            blockId: block.id, orgId: block.orgId, locale, data: next as Prisma.InputJsonValue, note, status: 'PUBLISHED',
            authorId: founder.userId, reviewerId: founder.userId, reviewComment: 'Mise à jour livrée avec le code',
            baseVersionId: live.versionId, submittedAt: now, reviewedAt: now, publishedAt: now,
          },
        });
        await tx.contentLive.update({
          where: { blockId_locale: { blockId: block.id, locale } },
          data: { versionId: v.id, data: next as Prisma.InputJsonValue, publishedById: founder.userId, publishedAt: now },
        });
        await audit(tx, founder.userId, {
          orgId: block.orgId, action: 'content.publish', entity: 'content_version', entityId: v.id,
          summary: `${note} — « ${block.label} » (${locale})`, before: live.data, after: next,
        });
      }
    }
  });
}

/**
 * Blocs ajoutés au site après la création du compte fondateur (ex. « L'équipe », « À propos ») :
 * ils sont créés dans la base, publiés tels que dans le code, pour devenir modifiables dans
 * l'administration. Un bloc déjà présent n'est jamais touché.
 */
async function importNewBlocks(): Promise<boolean> {
  const catalog = blockCatalog();
  const existing = new Set((await db!.contentBlock.findMany({ select: { key: true } })).map((b) => b.key));
  const missing = catalog.filter((d) => !existing.has(d.key));
  if (!missing.length) return false;
  await db!.$transaction(async (tx) => {
    const founder = await tx.membership.findFirst({ where: { roleCode: 'founder', status: 'ACTIVE' }, select: { userId: true } });
    if (!founder) return; // compte fondateur pas encore créé : l'import initial s'en chargera
    const orgs = await tx.organization.findMany({ select: { id: true, slug: true } });
    const orgId = (slug: string) => orgs.find((o) => o.slug === slug)?.id ?? orgs.find((o) => o.slug === 'aulia')!.id;
    for (const def of missing) {
      if (await tx.contentBlock.findUnique({ where: { key: def.key } })) continue;
      const block = await tx.contentBlock.create({ data: { key: def.key, label: def.label, orgId: orgId(def.org), pages: def.pages, sort: def.sort } });
      for (const locale of ['en', 'fr'] as const) {
        const data = def.data[locale] as Prisma.InputJsonValue;
        const now = new Date();
        const v = await tx.contentVersion.create({
          data: {
            blockId: block.id, orgId: block.orgId, locale, data, status: 'PUBLISHED', note: 'Nouveau bloc ajouté au site',
            authorId: founder.userId, reviewerId: founder.userId, submittedAt: now, reviewedAt: now, publishedAt: now,
          },
        });
        await tx.contentLive.create({ data: { blockId: block.id, locale, orgId: block.orgId, versionId: v.id, data, publishedById: founder.userId } });
      }
      await audit(tx, founder.userId, { orgId: block.orgId, action: 'content.publish', entity: 'content_block', entityId: block.id, summary: `Nouveau bloc ajouté au site : « ${def.label} »` });
    }
  });
  console.info(`[AULIA] nouveaux blocs de contenu : ${missing.map((d) => d.key).join(', ')}`);
  return true;
}

let done: Promise<boolean> | null = null;
let retryAt = 0;

/** Applique les mises à jour en attente (une fois par instance ; sans effet si déjà faites). */
export function applySiteUpdates(): Promise<boolean> {
  if (!db || (!done && Date.now() < retryAt)) return Promise.resolve(false);
  done ??= (async () => {
    let applied = false;
    try {
      try {
        applied = (await importNewBlocks()) || applied;
      } catch (err) {
        // deux instances en même temps : la seconde échoue sur la clé unique, sans conséquence
        if ((err as { code?: string })?.code !== 'P2002') console.error('[AULIA] import des nouveaux blocs', err);
      }
      const keys = UPDATES.map((u) => `site:update:${u.id}`);
      const already = new Set((await db!.animaSetting.findMany({ where: { key: { in: keys } }, select: { key: true } })).map((r) => r.key));
      for (const u of UPDATES) {
        if (already.has(`site:update:${u.id}`)) continue;
        try {
          await applyOne(u);
          applied = true;
          console.info(`[AULIA] mise à jour du contenu appliquée : ${u.label}`);
        } catch (err) {
          // déjà appliquée par une autre instance (clé en double) : rien à faire
          if ((err as { code?: string })?.code !== 'P2002') console.error(`[AULIA] mise à jour « ${u.label} » non appliquée`, err);
        }
      }
    } catch (err) {
      console.error('[AULIA] mises à jour du contenu indisponibles', err);
      done = null; // nouvel essai dans 5 minutes
      retryAt = Date.now() + 5 * 60_000;
    }
    return applied;
  })();
  return done;
}
