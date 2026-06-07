import { jsPDF } from "jspdf";
import fs from "fs";

// Create PDF document (A4 size: 210mm x 297mm)
const doc = new jsPDF({
  orientation: "portrait",
  unit: "mm",
  format: "a4"
});

// TrendWaves Color Palette (Teal & Purple Theme)
const trendTeal = [14, 116, 144];      // Teal #0e7490
const trendPurple = [109, 40, 217];    // Purple #6d28d9
const trendGold = [212, 175, 55];      // Gold #D4AF37
const charcoal = [51, 51, 51];         // Charcoal #333333
const lightTeal = [236, 254, 255];     // Light Teal #ecfeff
const lightPurple = [250, 245, 255];   // Light Purple #faf5ff
const white = [255, 255, 255];

// Helper to draw border, header and footer on pages
const drawPageLayout = (pageNum, totalPages) => {
  // Page Border line in TrendWaves Teal
  doc.setDrawColor(trendTeal[0], trendTeal[1], trendTeal[2]);
  doc.setLineWidth(0.4);
  doc.rect(8, 8, 194, 281);
  
  // Header strip (Teal and Purple line)
  doc.setFillColor(trendTeal[0], trendTeal[1], trendTeal[2]);
  doc.rect(8, 8, 97, 1.5, "F");
  doc.setFillColor(trendPurple[0], trendPurple[1], trendPurple[2]);
  doc.rect(105, 8, 97, 1.5, "F");

  // Footer text
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139); // Slate-500
  doc.text("TrendWaves - Solutions Numériques Premium", 12, 285);
  doc.text("Guide de Livraison École Iliade Béjaïa", 85, 285);
  doc.text(`Page ${pageNum} sur ${totalPages}`, 180, 285);
};

// ==========================================
// PAGE 1: COVER PAGE
// ==========================================

// Background Blocks - Split Layout
doc.setFillColor(trendTeal[0], trendTeal[1], trendTeal[2]);
doc.rect(8, 8, 194, 150, "F");

// Diagonal design element or accent line in gold
doc.setFillColor(trendGold[0], trendGold[1], trendGold[2]);
doc.rect(8, 158, 194, 3, "F");

// Brand Header
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(14);
doc.text("TRENDWAVES AGENCE DIGITALE", 20, 25);

// Accent Purple dot/symbol
doc.setFillColor(trendPurple[0], trendPurple[1], trendPurple[2]);
doc.circle(96, 23, 2, "F");

// Title Text
doc.setFont("times", "bold");
doc.setFontSize(26);
doc.text("GUIDE D'UTILISATION", 20, 55);
doc.text("& D'ADMINISTRATION", 20, 67);

doc.setFont("helvetica", "normal");
doc.setFontSize(14);
doc.setTextColor(trendGold[0], trendGold[1], trendGold[2]);
doc.text("Portail Web Premium — École Iliade Béjaïa", 20, 77);

doc.setDrawColor(255, 255, 255);
doc.setLineWidth(0.8);
doc.line(20, 85, 120, 85);

doc.setFont("helvetica", "italic");
doc.setFontSize(10.5);
doc.setTextColor(240, 240, 240);
doc.text("Manuel d'exploitation du back-office, de l'éditeur CMS,", 20, 95);
doc.text("des services d'admissions PDF et du registre de paiement.", 20, 101);

// Technical details block
doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "bold");
doc.setFontSize(10.5);
doc.text("DÉLIVRÉ À :", 20, 180);

doc.setFont("helvetica", "normal");
doc.setFontSize(12);
doc.text("L'Administration Générale de l'École Iliade", 20, 187);
doc.setFontSize(10);
doc.setTextColor(100, 116, 139);
doc.text("Edimco, Béjaïa, Algérie", 20, 193);

doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "bold");
doc.text("DÉVELOPPÉ & LIVRÉ PAR :", 20, 212);

doc.setFont("helvetica", "normal");
doc.setFontSize(12);
doc.setTextColor(trendTeal[0], trendTeal[1], trendTeal[2]);
doc.text("TrendWaves Solutions", 20, 219);
doc.setFontSize(10);
doc.setTextColor(100, 116, 139);
doc.text("Ingénierie Web & Expériences Numériques", 20, 225);

doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "bold");
doc.text("VERSION ET DATE :", 20, 245);
doc.setFont("helvetica", "normal");
doc.setFontSize(11);
doc.text("v1.0 - Stable / Juin 2026", 20, 252);

// Page 1 Footer
drawPageLayout(1, 6);


// ==========================================
// PAGE 2: PRESENTATION & VISITOR INTERFACE
// ==========================================
doc.addPage();

// Header Banner
doc.setFillColor(trendTeal[0], trendTeal[1], trendTeal[2]);
doc.rect(12, 12, 186, 12, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(12);
doc.text("1. PRÉSENTATION GÉNÉRALE ET INTERFACE VISITEUR", 16, 20);

doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("1.1 Philosophie du Projet", 14, 34);

doc.setFont("helvetica", "normal");
doc.setFontSize(10);
const introText = "La solution livrée par TrendWaves pour l'École Iliade est une application web sur mesure (React + TypeScript) bilingue (Français/Arabe). Contrairement aux architectures génériques, ce portail allie des animations d'une grande fluidité avec une base de données cloud temps réel (Supabase) et un système autonome de résilience locale.";
const introLines = doc.splitTextToSize(introText, 182);
doc.text(introLines, 14, 40);

doc.setFont("helvetica", "bold");
doc.text("1.2 L'Interface Visiteur & Navigation", 14, 60);

doc.setFont("helvetica", "normal");
const navText = "Le parcours utilisateur a été soigné pour valoriser l'image de marque de l'établissement et maximiser les conversions d'inscription :";
doc.text(navText, 14, 66);

// Visitors Features List
const visFeatures = [
  {
    t: "Entête Dynamique (Navbar)",
    d: "S'adapte de façon fluide au défilement (effet de flou transparent) et intègre un bouton de changement de langue instantané qui inverse toute la mise en page (LTR/RTL)."
  },
  {
    t: "Bannière & Accueil (Home)",
    d: "Diaporama illustratif de haute qualité des laboratoires culinaires, statistiques d'excellence de l'école (98% de placement) et section de témoignages clients avec notation."
  },
  {
    t: "Présentation (About)",
    d: "Historique de l'école, équipe pédagogique d'élite (ex: Chef Amri) et règlements intérieurs intégrés."
  },
  {
    t: "Catalogue de Formations",
    d: "Filtres par spécialité (Cuisine, Pâtisserie, Hôtellerie, Ateliers) et fiche descriptive complète (modules, objectifs, débouchés, prix normal et prix promo)."
  }
];

visFeatures.forEach((vf, idx) => {
  const y = 74 + idx * 26;
  
  // Card
  doc.setFillColor(lightTeal[0], lightTeal[1], lightTeal[2]);
  doc.rect(14, y, 182, 22, "F");
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(trendTeal[0], trendTeal[1], trendTeal[2]);
  doc.text(vf.t, 18, y + 6);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  const lines = doc.splitTextToSize(vf.d, 174);
  doc.text(lines, 18, y + 12);
});

// Callout
doc.setFillColor(trendPurple[0], trendPurple[1], trendPurple[2]);
doc.rect(14, 184, 182, 38, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(10);
doc.text("L'AVANTAGE PRATIQUE TRENDWAVES :", 18, 193);
doc.setFont("helvetica", "normal");
doc.setFontSize(9);
const advT = "Chaque vue intègre un assistant WhatsApp flottant en bas à droite de l'écran, configuré pour rediriger le client vers l'accueil de l'école. Sur la fiche formation, l'URL WhatsApp intègre automatiquement le nom de la formation demandée pour faciliter l'échange commercial.";
const advTLines = doc.splitTextToSize(advT, 174);
doc.text(advTLines, 18, 200);

// Page 2 Footer
drawPageLayout(2, 6);


// ==========================================
// PAGE 3: CANDIDATE PORTAL & ADMISSIONS
// ==========================================
doc.addPage();

// Header Banner
doc.setFillColor(trendTeal[0], trendTeal[1], trendTeal[2]);
doc.rect(12, 12, 186, 12, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(12);
doc.text("2. PORTAIL DES CANDIDATS ET INSCRIPTION DYNAMIQUE", 16, 20);

doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("2.1 Le Formulaire d'Admission en Ligne", 14, 34);

doc.setFont("helvetica", "normal");
doc.setFontSize(10);
const admText = "Le module d'admission (AdmissionView) est un formulaire interactif guidant le candidat à travers un parcours simplifié en 4 étapes pour soumettre sa demande d'inscription et obtenir son plan de paiement de manière autonome.";
const admLines = doc.splitTextToSize(admText, 182);
doc.text(admLines, 14, 40);

// Steps graphic layout
const steps = [
  { n: "1", t: "Spécialité", d: "Choix du cursus." },
  { n: "2", t: "Identité", d: "Nom, téléphone, email." },
  { n: "3", t: "Échéancier", d: "Mensualités & Remises." },
  { n: "4", t: "Validation", d: "Reçu PDF officiel." }
];

steps.forEach((s, idx) => {
  const x = 14 + idx * 46;
  
  doc.setFillColor(lightPurple[0], lightPurple[1], lightPurple[2]);
  doc.rect(x, 54, 42, 34, "F");
  
  doc.setFillColor(trendPurple[0], trendPurple[1], trendPurple[2]);
  doc.rect(x, 54, 42, 1.5, "F");
  
  // step number
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(trendPurple[0], trendPurple[1], trendPurple[2]);
  doc.text(s.n, x + 6, 64);
  
  // step title
  doc.setFontSize(9.5);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  doc.text(s.t, x + 6, 72);
  
  // step desc
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  const sLines = doc.splitTextToSize(s.d, 32);
  doc.text(sLines, x + 6, 78);
});

doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("2.2 Calculateur de Paiement et Tranches", 14, 102);

doc.setFont("helvetica", "normal");
doc.setFontSize(10);
const calcText = "Le système intègre un calculateur financier qui : \n- Récupère le tarif de la formation et soustrait d'éventuelles réductions.\n- Prélève des frais d'inscription administratifs fixes (2 000 DA).\n- Répartit le solde restant sous forme de paiement échelonné sur 3 échéances (tranches) égales, affichées clairement au candidat pour plus de transparence.";
const calcLines = doc.splitTextToSize(calcText, 182);
doc.text(calcLines, 14, 108);

doc.setFont("helvetica", "bold");
doc.text("2.3 Le Reçu d'Inscription PDF Automatique", 14, 144);

doc.setFont("helvetica", "normal");
const pdfText = "Pour officialiser la démarche, la bibliothèque jsPDF génère en tâche de fond une fiche d'admission PDF esthétique contenant : l'en-tête de l'école Iliade, les informations personnelles du candidat, la spécialité choisie, les modalités de paiement échelonné, un QR code de vérification unique et le cachet numérique de l'établissement. L'étudiant peut télécharger cette fiche d'un clic pour la présenter à l'accueil lors du versement physique.";
const pdfLines = doc.splitTextToSize(pdfText, 182);
doc.text(pdfLines, 14, 150);

doc.setFont("helvetica", "bold");
doc.text("2.4 Canal de Contact et Carte Google Maps Interactive", 14, 192);

doc.setFont("helvetica", "normal");
const mapsText = "Sur la page Contact, les visiteurs peuvent soumettre des messages, consulter les horaires administratifs, et utiliser une carte Google Maps interactive intégrée (Iframe). Contrairement aux cartes statiques, cette intégration permet de lancer des calculs d'itinéraires GPS directement vers la résidence NUMIDIA, EDIMCO à Béjaïa.";
const mapsLines = doc.splitTextToSize(mapsText, 182);
doc.text(mapsLines, 14, 198);

// Page 3 Footer
drawPageLayout(3, 6);


// ==========================================
// PAGE 4: ADMIN PORTAL & DASHBOARD
// ==========================================
doc.addPage();

// Header Banner
doc.setFillColor(trendTeal[0], trendTeal[1], trendTeal[2]);
doc.rect(12, 12, 186, 12, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(12);
doc.text("3. PORTAIL D'ADMINISTRATION GÉNÉRALE (ADMINVIEW)", 16, 20);

doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("3.1 Accès Sécurisé et Gestion des Rôles", 14, 34);

doc.setFont("helvetica", "normal");
doc.setFontSize(10);
const secureText = "L'accès au panneau de contrôle se fait par la saisie de '/admin' ou '#admin' dans l'URL. Le système propose deux types d'utilisateurs distincts :";
const secureLines = doc.splitTextToSize(secureText, 182);
doc.text(secureLines, 14, 40);

// Role boxes
const roles = [
  { title: "Super Administrateur (Admin)", desc: "Accès total. Contrôle de la comptabilité générale, validation financière des dossiers, édition ou suppression des dossiers étudiants, modification du catalogue CMS et consultation des journaux d'audit de sécurité." },
  { title: "Sous-Administrateur (Agent d'accueil)", desc: "Accès fonctionnel. Consultation du registre des inscriptions, enregistrement manuel de nouveaux dossiers physiques (Walk-in), et validation des pièces justificatives fournies." }
];

roles.forEach((r, idx) => {
  const y = 50 + idx * 24;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(trendPurple[0], trendPurple[1], trendPurple[2]);
  doc.setLineWidth(0.3);
  doc.rect(14, y, 182, 20, "F");
  doc.rect(14, y, 182, 20);
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(trendPurple[0], trendPurple[1], trendPurple[2]);
  doc.text(r.title, 18, y + 5);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  const rLines = doc.splitTextToSize(r.desc, 174);
  doc.text(rLines, 18, y + 10);
});

doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("3.2 Tableau de Bord Analytique (Dashboard)", 14, 102);

doc.setFont("helvetica", "normal");
doc.setFontSize(10);
const dashText = "Le tableau de bord compile des statistiques clés de l'école en temps réel : nombre total d'inscriptions, volume financier collecté, restes à recouvrer par l'administration, répartition par formation, et graphique d'entonnoir d'inscriptions.";
const dashLines = doc.splitTextToSize(dashText, 182);
doc.text(dashLines, 14, 108);

doc.setFont("helvetica", "bold");
doc.text("3.3 Registre Éducatif & Gestion Financière", 14, 132);

doc.setFont("helvetica", "normal");
const regText = "Le registre administratif répertorie tous les étudiants et permet plusieurs actions : \n- Recherche & Filtrage : Recherche instantanée par nom ou téléphone et filtre par formation.\n- Check-list Documentaire : Coche de validation pour les pièces reçues (extrait de naissance, certificat de scolarité, pièce d'identité, certificat médical, photos).\n- Suivi Comptable : Ajout de nouveaux versements financiers (Espèces, CCP, Virement) à la fiche élève, avec recalcul automatique du reste à payer.\n- Factures & Reçus de Versements : Exportation instantanée d'un reçu de versement A4 au format PDF pour l'étudiant.\n- Rappel de Paiement WhatsApp : Envoi instantané d'un message pré-rédigé rappelant le solde dû sur le WhatsApp du candidat en un clic.";
const regLines = doc.splitTextToSize(regText, 182);
doc.text(regLines, 14, 138);

doc.setFont("helvetica", "bold");
doc.text("3.4 Export Global du Registre en PDF", 14, 214);

doc.setFont("helvetica", "normal");
const exportText = "L'administrateur peut télécharger d'un clic un document PDF contenant le tableau complet de tous les étudiants enregistrés dans la filière ou la recherche sélectionnée, facilitant les contrôles internes ou la tenue de registres physiques.";
const exportLines = doc.splitTextToSize(exportText, 182);
doc.text(exportLines, 14, 220);

// Page 4 Footer
drawPageLayout(4, 6);


// ==========================================
// PAGE 5: CMS WORKSPACE & RESILIENCY
// ==========================================
doc.addPage();

// Header Banner
doc.setFillColor(trendTeal[0], trendTeal[1], trendTeal[2]);
doc.rect(12, 12, 186, 12, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(12);
doc.text("4. PORTAIL CMS ET GESTION DE CONTENU (ADMINCMSVIEW)", 16, 20);

doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("4.1 Le Panneau CMS de Personnalisation de l'École", 14, 34);

doc.setFont("helvetica", "normal");
doc.setFontSize(10);
const cmsText = "L'espace CMS (AdminCMSView) permet à l'équipe de l'école Iliade de modifier l'intégralité du site sans éditer le code source. Il s'organise autour des outils d'édition bilingues suivants :";
const cmsLines = doc.splitTextToSize(cmsText, 182);
doc.text(cmsLines, 14, 40);

const cmsTools = [
  { name: "Éditeur de Formations", desc: "Créer, éditer, ordonner (par flèches haut/bas) et supprimer des formations publiques. Gérer les modules d'études, prérequis, prix barrés promotionnels et vidéos associées." },
  { name: "Blocs Statiques et Pages", desc: "Modifier les slogans d'en-tête, les textes d'introduction de l'école, et les messages d'admission sur la vitrine." },
  { name: "Gestion de l'Équipe & Avis", desc: "Mettre à jour le trombinoscope des formateurs et modérer les témoignages d'élèves approuvés pour l'affichage." },
  { name: "Médiathèque & Optimisation SEO", desc: "Héberger de nouvelles photos de cours et configurer les meta-descriptions et titres de référencement de chaque page." }
];

cmsTools.forEach((ct, idx) => {
  const y = 50 + idx * 23;
  doc.setFillColor(lightTeal[0], lightTeal[1], lightTeal[2]);
  doc.rect(14, y, 182, 19, "F");
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(trendTeal[0], trendTeal[1], trendTeal[2]);
  doc.text(ct.name, 18, y + 5);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  const ctLines = doc.splitTextToSize(ct.desc, 174);
  doc.text(ctLines, 18, y + 10);
});

doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("4.2 Journal d'Audit & Sécurité de Restauration (Rollback)", 14, 150);

doc.setFont("helvetica", "normal");
doc.setFontSize(10);
const auditText = "Pour prévenir les erreurs humaines, le CMS enregistre chaque modification d'une formation ou d'une page dans un journal de sécurité (cms_audit_logs). L'administrateur peut visualiser l'historique complet et cliquer sur un bouton de restauration (Rollback) pour réactiver instantanément la version précédente d'un texte ou d'un tarif erroné.";
const auditLines = doc.splitTextToSize(auditText, 182);
doc.text(auditLines, 14, 156);

doc.setFont("helvetica", "bold");
doc.text("4.3 Architecture Résiliente et Caching Local", 14, 190);

doc.setFont("helvetica", "normal");
const resText = "Le système est doté d'une double couche de persistance : \n1. Base de données Cloud Supabase : Assure la synchronisation centralisée de tous les cursus et les inscriptions collectées.\n2. Stockage de Secours (LocalStorage) : Si la connexion internet est interrompue ou si Supabase n'est pas configuré, l'application bascule automatiquement sur les données mises en cache dans le navigateur de l'utilisateur. Le site web reste accessible et opérationnel à 100% sans interruption de service.\n3. Validateur de Médias : Un algorithme parcourt les fiches formations. Si un chemin d'image local s'avère brisé, il est remplacé automatiquement par une illustration cloud pour garantir un affichage parfait.";
const resLines = doc.splitTextToSize(resText, 182);
doc.text(resLines, 14, 196);

// Page 5 Footer
drawPageLayout(5, 6);


// ==========================================
// PAGE 6: RECAP OF ALL FUNCTIONS DEVELOPED
// ==========================================
doc.addPage();

// Header Banner
doc.setFillColor(trendTeal[0], trendTeal[1], trendTeal[2]);
doc.rect(12, 12, 186, 12, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(12);
doc.text("5. RÉCAPITULATIF DE TOUTES LES FONCTIONNALITÉS MISES EN ŒUVRE", 16, 20);

doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.setFont("helvetica", "normal");
doc.setFontSize(9);

// Split functions in categories
const categories = [
  {
    cat: "Interface & Navigation",
    fns: [
      "handleNavigate() : Navigation interne fluide avec défilement de compensation (scroll top).",
      "toggleLanguage() : Traduction complète et inversion des grilles (LTR/RTL)."
    ]
  },
  {
    cat: "Espace Candidats",
    fns: [
      "calculatePricing() : Module de devis échelonné, gestion des frais d'inscription administratifs fixes.",
      "generatePDFReceipt() : Création du reçu de pré-inscription PDF officiel avec QR Code et cachet de l'école.",
      "sendWhatsAppReceipt() : Redirection pré-remplie des informations vers le WhatsApp de l'école."
    ]
  },
  {
    cat: "Portail d'Administration",
    fns: [
      "handleLogin() : Authentification sécurisée sur Supabase ou mode hors-ligne.",
      "handleAddWalkIn() : Inscription manuelle d'un étudiant d'accueil avec son échéancier financier.",
      "toggleDocument() : Validation checklist des justificatifs et mise à jour de la base de données.",
      "handleAddPayment() : Enregistrement de tranches de paiement (espèces, ccp, virement) et édition de reçus.",
      "sendWhatsAppReminder() : Système de rappel automatique de solde par message WhatsApp pré-rédigé.",
      "exportRosterToPDF() : Génération tabulaire PDF globale de tous les élèves enregistrés."
    ]
  },
  {
    cat: "CMS & Back-Office",
    fns: [
      "handleSaveFormation() : Enregistrement, synchronisation et modification des cours et modules d'études.",
      "moveFormation() : Ordonnancement par glisser-déplacer d'affichage des formations.",
      "handleMediaUpload() : Téléchargement progressif simulé avec barre d'état et poids des fichiers.",
      "handleRollback() : Annulation et restauration instantanée d'un état à partir du journal d'audit."
    ]
  },
  {
    cat: "Stabilité & Déploiement",
    fns: [
      "getSupabase() : Gestionnaire de connexion résiliente avec fallback sur cache LocalStorage.",
      "Image Sanitizer : Remplacement dynamique des chemins locaux par des illustrations cloud.",
      "Bundled Configs : Intégration de CNAME, robots.txt et sitemap.xml configurés pour ecoleiliade.com."
    ]
  }
];

let curY = 32;
categories.forEach((c) => {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(trendPurple[0], trendPurple[1], trendPurple[2]);
  doc.text(c.cat, 14, curY);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
  
  let tempY = curY + 4;
  c.fns.forEach((f) => {
    const lines = doc.splitTextToSize("• " + f, 180);
    doc.text(lines, 14, tempY);
    tempY += (lines.length * 4);
  });
  
  curY = tempY + 2;
});

// Final signature
doc.setFillColor(lightPurple[0], lightPurple[1], lightPurple[2]);
doc.rect(14, 222, 182, 38, "F");
doc.setDrawColor(trendPurple[0], trendPurple[1], trendPurple[2]);
doc.setLineWidth(0.3);
doc.rect(14, 222, 182, 38);

doc.setFont("helvetica", "bold");
doc.setFontSize(9);
doc.setTextColor(trendPurple[0], trendPurple[1], trendPurple[2]);
doc.text("LIVRÉ PAR L'AGENCE TRENDWAVES DIGITALE", 18, 230);
doc.setFont("helvetica", "normal");
doc.setFontSize(8);
doc.setTextColor(charcoal[0], charcoal[1], charcoal[2]);
doc.text("Ce manuel d'utilisation atteste de la conformité fonctionnelle et de la stabilité de la solution livrée.", 18, 236);
doc.text("Pour toute assistance complémentaire ou contrat annuel de maintenance, contactez support@trendwaves.com.", 18, 241);
doc.text("Fait à Béjaïa, Juin 2026. L'équipe technique TrendWaves.", 18, 246);

// Page 6 Footer
drawPageLayout(6, 6);

// ==========================================
// SAVE AND FINISH
// ==========================================
const pdfBuffer = doc.output("arraybuffer");
fs.writeFileSync("Guide_Utilisation_Administration_TrendWaves.pdf", Buffer.from(pdfBuffer));
console.log("PDF generated successfully: Guide_Utilisation_Administration_TrendWaves.pdf");
