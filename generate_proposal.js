import { jsPDF } from "jspdf";
import fs from "fs";

// Create PDF document (A4 size: 210mm x 297mm)
const doc = new jsPDF({
  orientation: "portrait",
  unit: "mm",
  format: "a4"
});

// Color Scheme (Primary: Navy #0A192F, Secondary: Gold #D4AF37, Text: Charcoal #333333, Background: Light grey #F8F9FA)
const navy = [10, 25, 47];
const gold = [212, 175, 55];
const grey = [240, 240, 240];
const darkGrey = [51, 51, 51];
const lightGold = [249, 246, 230];

// Helper to draw a beautiful header & footer on pages
const drawPageBorderAndFooter = (pageNum, totalPages) => {
  // Page Border line in light gold
  doc.setDrawColor(gold[0], gold[1], gold[2]);
  doc.setLineWidth(0.5);
  doc.rect(8, 8, 194, 281);
  
  // Footer text
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setFillColor(51, 51, 51);
  doc.text("Proposition Commerciale - Plateforme Web École Iliade", 12, 284);
  doc.text(`Page ${pageNum} sur ${totalPages}`, 180, 284);
};

// ==========================================
// PAGE 1: COVER PAGE
// ==========================================

// Background Navy blocks
doc.setFillColor(navy[0], navy[1], navy[2]);
doc.rect(8, 8, 194, 160, "F");

// Gold decorative horizontal line
doc.setFillColor(gold[0], gold[1], gold[2]);
doc.rect(8, 168, 194, 3, "F");

// Cover text
doc.setTextColor(255, 255, 255);
doc.setFont("times", "bold");
doc.setFontSize(28);
doc.text("ÉCOLE ILIADE BÉJAÏA", 20, 50);

doc.setFont("helvetica", "normal");
doc.setFontSize(14);
doc.setTextColor(gold[0], gold[1], gold[2]);
doc.text("Arts Culinaires & Accueil Hôtelier de Prestige", 20, 60);

doc.setFont("helvetica", "bold");
doc.setFontSize(22);
doc.setTextColor(255, 255, 255);
doc.text("PROPOSITION COMMERCIALE", 20, 95);
doc.text("ET ANALYSE DE VALEUR DU SITE WEB", 20, 107);

doc.setDrawColor(255, 255, 255);
doc.setLineWidth(1);
doc.line(20, 117, 100, 117);

doc.setFont("helvetica", "italic");
doc.setFontSize(11);
doc.setTextColor(230, 230, 230);
doc.text("Un portail web bilingue de prestige doté d'une administration", 20, 127);
doc.text("et d'une base de données Supabase interactive clés en main.", 20, 133);

// Cover Footer Details (Lower White Block)
doc.setTextColor(darkGrey[0], darkGrey[1], darkGrey[2]);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("PRÉPARÉ POUR :", 20, 190);

doc.setFont("helvetica", "normal");
doc.setFontSize(13);
doc.text("L'Administration Générale de l'École Iliade", 20, 197);

doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("PRÉPARÉ PAR :", 20, 220);

doc.setFont("helvetica", "normal");
doc.text("Département Ingénierie & Développement Web", 20, 227);

doc.setFont("helvetica", "bold");
doc.text("DATE DE LIVRAISON :", 20, 250);
doc.setFont("helvetica", "normal");
doc.text("Juin 2026", 20, 257);

// Page 1 Border and Footer
drawPageBorderAndFooter(1, 4);

// ==========================================
// PAGE 2: VALUATION STORY & KEY METRICS
// ==========================================
doc.addPage();

// Heading
doc.setFillColor(navy[0], navy[1], navy[2]);
doc.rect(12, 12, 186, 12, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(13);
doc.text("1. PRÉSENTATION & ANALYSE DE VALEUR", 16, 20);

// Story Text
doc.setTextColor(darkGrey[0], darkGrey[1], darkGrey[2]);
doc.setFont("helvetica", "normal");
doc.setFontSize(10.5);

const paragraph1 = "Ce projet représente une solution sur mesure conçue pour propulser l'École Iliade de Béjaïa au premier rang numérique dans le secteur de la formation hôtelière et culinaire en Algérie. Contrairement aux modèles WordPress ou Wix génériques à faible performance, cette plateforme a été codée de manière artisanale en React + TypeScript pour garantir une vitesse de chargement instantanée, une sécurité maximale, et une flexibilité totale face aux évolutions du marché.";

const paragraph2 = "Le site se distingue par son architecture bilingue fluide (Français/Arabe) qui renverse dynamiquement les composants de gauche à droite (RTL/LTR) de manière native, préservant une esthétique premium de haut standing. L'inclusion d'une administration complète (CMS) permet à l'équipe administrative de piloter le catalogue de formations et d'inscrire de nouveaux élèves sans aucune compétence technique préalable.";

// Draw paragraphs
const p1Lines = doc.splitTextToSize(paragraph1, 184);
doc.text(p1Lines, 14, 34);

const p2Lines = doc.splitTextToSize(paragraph2, 184);
doc.text(p2Lines, 14, 72);

// Divider
doc.setDrawColor(gold[0], gold[1], gold[2]);
doc.setLineWidth(0.5);
doc.line(14, 112, 196, 112);

// Metrics Heading
doc.setFont("helvetica", "bold");
doc.setFontSize(12);
doc.setTextColor(navy[0], navy[1], navy[2]);
doc.text("CHIFFRES ET STATISTIQUES INTÉGRÉES SUR LA PLATEFORME", 14, 122);

// Metrics boxes
const metrics = [
  { val: "98%", label: "Taux de Placement", desc: "Intégration directe des lauréats" },
  { val: "15+", label: "Chefs & Enseignants", desc: "Formateurs experts issus du luxe" },
  { val: "2500+", label: "Élèves Diplômés", desc: "Une communauté forte et active" },
  { val: "3", label: "Laboratoires Pro", desc: "Cuisines et ateliers de simulation" }
];

metrics.forEach((m, idx) => {
  const x = 14 + (idx % 2) * 92;
  const y = 130 + Math.floor(idx / 2) * 35;
  
  // Box background
  doc.setFillColor(lightGold[0], lightGold[1], lightGold[2]);
  doc.rect(x, y, 88, 30, "F");
  
  doc.setFont("times", "bold");
  doc.setFontSize(18);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text(m.val, x + 6, y + 8);
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(gold[0], gold[1], gold[2]);
  doc.text(m.label, x + 6, y + 16);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(darkGrey[0], darkGrey[1], darkGrey[2]);
  doc.text(m.desc, x + 6, y + 24);
});

// Summary block
doc.setFillColor(navy[0], navy[1], navy[2]);
doc.rect(14, 210, 182, 54, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("L'AVANTAGE CONCURRENTIEL DE LA PLATEFORME :", 20, 220);

doc.setFont("helvetica", "normal");
doc.setFontSize(9.5);
doc.setTextColor(230, 230, 230);
const advText = "La présence d'un panneau d'administration sécurisé par double rôle (Admin & Secrétariat), de fiches d'admissions imprimables au format PDF pour les paiements, de cartes de localisation Google Maps interactives intégrées, et d'un outil de communication instantanée WhatsApp fait de ce portail un véritable outil opérationnel plutôt qu'une simple vitrine passive.";
const advLines = doc.splitTextToSize(advText, 170);
doc.text(advLines, 20, 228);

// Footer
drawPageBorderAndFooter(2, 4);

// ==========================================
// PAGE 3: TECHNICAL CARDS & FEATURES
// ==========================================
doc.addPage();

// Heading
doc.setFillColor(navy[0], navy[1], navy[2]);
doc.rect(12, 12, 186, 12, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(13);
doc.text("2. ARCHITECTURE TECHNIQUE ET FONCTIONNALITÉS", 16, 20);

const features = [
  {
    title: "A. Interface Bilingue (RTL & LTR Native)",
    desc: "Inversion complète de la structure pour la version arabe. Aucune distorsion visuelle, un confort de lecture optimal pour tous les profils d'utilisateurs."
  },
  {
    title: "B. Back-Office Administrateur Sécurisé (CMS)",
    desc: "Permet de piloter dynamiquement les formations, de réajuster les modules, les prix et les durées, et d'exporter le fichier des admissions."
  },
  {
    title: "C. Rôles et Droits d'Accès Filtrés",
    desc: "Deux niveaux d'accès configurés (Super Administrateur & Secrétariat d'Accueil) pour protéger les bilans comptables et les archives élèves des manipulations par erreur."
  },
  {
    title: "D. Outils Opérationnels et Système de Reçu PDF",
    desc: "Génération automatique d'un reçu d'admission officiel formaté pour l'impression physique. Bouton WhatsApp flottant connecté pour un support client direct."
  },
  {
    title: "E. Cartographie Interactive Google Maps",
    desc: "Remplacement de la carte statique par une carte interactive ciblant la Résidence Numidia, Edimco à Béjaïa avec un pin à l'enseigne exacte de l'école."
  },
  {
    title: "F. Base de Données Sécurisée Supabase & RLS",
    desc: "Sauvegarde sécurisée des inscriptions avec double couche de protection : Row-Level Security (RLS) et synchronisation miroir via LocalStorage local."
  }
];

features.forEach((f, idx) => {
  const y = 32 + idx * 38;
  
  // Card border and bg
  doc.setFillColor(252, 252, 252);
  doc.setDrawColor(gold[0], gold[1], gold[2]);
  doc.setLineWidth(0.3);
  doc.rect(14, y, 182, 32, "F");
  doc.rect(14, y, 182, 32);
  
  // Decorative vertical left bar in navy/gold
  doc.setFillColor(idx % 2 === 0 ? navy[0] : gold[0], idx % 2 === 0 ? navy[1] : gold[1], idx % 2 === 0 ? navy[2] : gold[2]);
  doc.rect(14, y, 2.5, 32, "F");
  
  // Content
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text(f.title, 20, y + 9);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(darkGrey[0], darkGrey[1], darkGrey[2]);
  const descLines = doc.splitTextToSize(f.desc, 172);
  doc.text(descLines, 20, y + 17);
});

// Footer
drawPageBorderAndFooter(3, 4);

// ==========================================
// PAGE 4: COMMERCIAL PRICING & TCO
// ==========================================
doc.addPage();

// Heading
doc.setFillColor(navy[0], navy[1], navy[2]);
doc.rect(12, 12, 186, 12, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(13);
doc.text("3. ÉVALUATION BUDGÉTAIRE ET DEVIS", 16, 20);

// Introductory sentence
doc.setTextColor(darkGrey[0], darkGrey[1], darkGrey[2]);
doc.setFont("helvetica", "normal");
doc.setFontSize(10.5);
const p4intro = "Nous proposons un modèle tarifaire clair, basé sur l'acquisition définitive de la solution logicielle avec ou sans accompagnement annuel. Ce modèle garantit une autonomie complète sans redevances mensuelles.";
const p4lines = doc.splitTextToSize(p4intro, 184);
doc.text(p4lines, 14, 32);

// Pricing Table headers
const tableY = 48;
doc.setFillColor(navy[0], navy[1], navy[2]);
doc.rect(14, tableY, 182, 10, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(10);
doc.text("Description du Service", 18, tableY + 7);
doc.text("Tarif (EUR)", 140, tableY + 7);
doc.text("Tarif (DZD Equiv.)", 168, tableY + 7);

// Table Rows
const rows = [
  { 
    title: "1. Licence Source Clés en Main", 
    desc: "Acquisition complète du code source React/TS, scripts Supabase et structures d'animations.", 
    priceEur: "3 000 EUR", 
    priceDzd: "600 000 DZD" 
  },
  { 
    title: "2. Déploiement et Configuration", 
    desc: "Liaison avec la base de données de l'école, configuration de l'hébergement Vercel et du nom de domaine.", 
    priceEur: "500 EUR", 
    priceDzd: "100 000 DZD" 
  },
  { 
    title: "3. Maintenance & Support technique (1 an)", 
    desc: "Mises à jour de sécurité, sauvegardes mensuelles et assistance technique sous 24h.", 
    priceEur: "400 EUR", 
    priceDzd: "80 000 DZD" 
  },
  { 
    title: "4. Forfait Référencement & SEO local", 
    desc: "Optimisation de la fiche Google Maps d'Iliade Béjaïa et indexation Google pour la visibilité locale.", 
    priceEur: "300 EUR", 
    priceDzd: "60 000 DZD" 
  }
];

let currentY = tableY + 10;
rows.forEach((r, idx) => {
  // Row bg alternative colors
  doc.setFillColor(idx % 2 === 0 ? 255 : 248, idx % 2 === 0 ? 255 : 246, idx % 2 === 0 ? 255 : 230);
  doc.rect(14, currentY, 182, 22, "F");
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text(r.title, 18, currentY + 6);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(darkGrey[0], darkGrey[1], darkGrey[2]);
  const rowDescLines = doc.splitTextToSize(r.desc, 115);
  doc.text(rowDescLines, 18, currentY + 13);
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text(r.priceEur, 140, currentY + 10);
  doc.text(r.priceDzd, 168, currentY + 10);
  
  // Row line separator
  doc.setDrawColor(gold[0], gold[1], gold[2]);
  doc.setLineWidth(0.3);
  doc.line(14, currentY + 22, 196, currentY + 22);
  
  currentY += 22;
});

// Total Row
doc.setFillColor(navy[0], navy[1], navy[2]);
doc.rect(14, currentY, 182, 12, "F");
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("TOTAL GLOBAL (OPTION SOLUTION COMPLÈTE)", 18, currentY + 8);
doc.setTextColor(gold[0], gold[1], gold[2]);
doc.text("4 200 EUR", 140, currentY + 8);
doc.text("840 000 DZD", 168, currentY + 8);

// Terms and delivery
doc.setTextColor(darkGrey[0], darkGrey[1], darkGrey[2]);
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text("MODALITÉS DE LIVRAISON & GARANTIE :", 14, currentY + 24);

doc.setFont("helvetica", "normal");
doc.setFontSize(9.5);
const termsText = "- Transfert complet des droits de propriété intellectuelle du code à la livraison.\n- Garantie pièces et main d'œuvre de 12 mois couvrant tout dysfonctionnement technique.\n- Formation administrative d'une demi-journée fournie au secrétariat de l'école.\n- Modalités de règlement : 40% à la commande, 40% après validation et 20% au déploiement final.";
const termsLines = doc.splitTextToSize(termsText, 182);
doc.text(termsLines, 14, currentY + 31);

// Footer
drawPageBorderAndFooter(4, 4);

// ==========================================
// SAVE AND FINISH
// ==========================================
const pdfBuffer = doc.output("arraybuffer");
fs.writeFileSync("Offre_Commerciale_Ecole_Iliade.pdf", Buffer.from(pdfBuffer));
console.log("PDF generated successfully: Offre_Commerciale_Ecole_Iliade.pdf");
