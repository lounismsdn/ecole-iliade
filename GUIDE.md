# Guide d'Utilisation et d'Administration — École ILIADE

Bienvenue dans le guide officiel destiné aux administrateurs et aux clients de l'**École ILIADE** (Arts Culinaires & Hôtellerie). Ce document présente le fonctionnement détaillé du site web, les modalités de gestion de la plateforme, et dresse un récapitulatif complet de toutes les fonctionnalités qui ont été programmées.

---

## Sommaire
1. [Présentation Générale](#1-présentation-générale)
2. [Interface Visiteur & Navigation](#2-interface-visiteur--navigation)
3. [Espace Candidats : Inscriptions & Devis](#3-espace-candidats--inscriptions--devis)
4. [Portail d'Administration et Suivi Étudiants (AdminView)](#4-portail-dadministration-et-suivi-étudiants-adminview)
5. [Gestion de Contenu & CMS (AdminCMSView)](#5-gestion-de-contenu--cms-admincmsview)
6. [Architecture Technique & Résilience](#6-architecture-technique--résilience)
7. [Récapitulatif de Toutes les Fonctions Développées](#7-récapitulatif-de-toutes-les-fonctions-développées)

---

## 1. Présentation Générale
Le site de l'**École ILIADE** (`ecoleiliade.com`) est une Single Page Application (SPA) haut de gamme, entièrement bilingue (**Français / Arabe**). L'application s'adapte en temps réel sur mobile, tablette et ordinateur. Elle est conçue pour présenter l'offre de formation, calculer automatiquement les frais de scolarité, inscrire les élèves en ligne et permettre aux gestionnaires de piloter l'école grâce à un tableau de bord puissant et un CMS (gestionnaire de contenu) intégré.

---

## 2. Interface Visiteur & Navigation

### 2.1 Entête Dynamique & Navigation (Navbar)
* **Changement de Style Intelligent** : Au début de la page, la barre de navigation est transparente sur un fond ivoire délicat. Dès que l'utilisateur fait défiler la page, elle se transforme en un bandeau bleu nuit compact avec un effet de flou artistique en arrière-plan (glassmorphism) pour assurer une lisibilité parfaite.
* **Sélecteur de Langue Instantané** : Un simple clic sur l'icône de globe terrestre traduit l'intégralité du site. La mise en page s'adapte automatiquement (les textes s'écrivent de droite à gauche en Arabe - RTL, et de gauche à droite en Français - LTR).
* **Bouton CTA Admission** : Un bouton d'accès rapide incite les visiteurs à s'inscrire, changeant de couleur au défilement de la page.

### 2.2 Sections de la Page d'Accueil (HomeView)
* **Bannière Principale** : Un diaporama d'images d'illustration sélectionnées présentant les équipements de cuisine et de pâtisserie professionnels.
* **Statistiques Clés** : Un bandeau d'honneur affichant le nombre de diplômés, le taux d'intégration sur le marché du travail, l'expertise des formateurs et les années de service.
* **Bannière d'Agrément Officiel** : Rappelle de manière visible l'agrément officiel délivré par le Ministère de la Formation Professionnelle (Agrément N° 213).
* **Grille des Formations Recommandées** : Affiche les cours vedettes avec leur catégorie et un bouton de redirection.
* **Témoignages Clients** : Zone réservée aux avis d'anciens élèves avec système d'évaluation à 5 étoiles.

### 2.3 Page "À Propos" (AboutView)
* Section consacrée à la genèse de l'école, sa vision pédagogique et ses valeurs de rigueur.
* Inclusion des chartes de bonne conduite, des règles d'hygiène et de sécurité applicables dans les ateliers de l'école.

### 2.4 Catalogue des Formations & Détails (FormationsView)
* **Filtres Interactifs** : Permet de filtrer en un clic les formations par catégorie (Formations diplômantes, Ateliers à thèmes, Hôtellerie, etc.).
* **Fiche Technique Détaillée** : Chaque formation possède sa fiche complète décrivant :
  * La durée officielle du cursus et la certification obtenue.
  * Les objectifs d'apprentissage et les opportunités d'emploi après diplomation.
  * Les prérequis scolaires ou professionnels.
  * Le programme détaillé sous forme de modules d'enseignement.
  * Les tarifs de formation (avec prix promotionnels en rouge si applicables).
  * Des boutons directs de contact et d'inscription liés à cette formation spécifique.

---

## 3. Espace Candidats : Inscriptions & Devis

### 3.1 Formulaire d'Inscription Intelligent (AdmissionView)
Il guide le futur élève à travers un processus simple en 4 étapes :
1. **Choix de la formation** : L'élève sélectionne sa spécialité, ce qui affiche automatiquement la durée et les tarifs de référence.
2. **Identité de l'élève** : Saisie du nom complet, du téléphone, de l'email, de la date de naissance et du niveau académique actuel.
3. **Planification Financière (Devis)** : 
   * Affiche le coût total de la formation.
   * Calcule le versement initial obligatoire de 2000 DA (Frais d'inscription).
   * Propose un plan de paiement échelonné par tranches (Tranche 1, Tranche 2, Tranche 3).
4. **Reçu Officiel & WhatsApp** :
   * Le candidat peut exporter son reçu d'inscription officiel au format **PDF** en un clic. Ce reçu comporte le logo de l'école, un QR code de sécurité, le cachet virtuel de l'établissement et le tableau des paiements.
   * Un bouton permet au candidat d'envoyer instantanément son dossier de pré-inscription pré-rempli à l'administration par **WhatsApp**.

### 3.2 Formulaire de Contact & Localisation (ContactView)
* Permet d'envoyer un message écrit direct à l'administration de l'école.
* Affiche les téléphones d'accueil de l'école, l'adresse de la résidence NUMIDIA à Edimco (Béjaïa) et les horaires d'ouverture.
* **Intégration Google Maps** : Une carte interactive Google Maps est intégrée directement dans la page pour permettre aux utilisateurs de lancer un itinéraire GPS vers l'école d'un seul geste.

---

## 4. Portail d'Administration et Suivi Étudiants (AdminView)

Ce portail sécurisé regroupe tous les outils nécessaires au suivi des élèves inscrits et à la gestion comptable de l'établissement.

### 4.1 Sécurité & Authentification
* L'accès se fait en saisissant `/admin` ou `#admin` à la fin de l'adresse du site.
* Prise en charge de la double authentification par rôles (Administrateur principal pour la gestion totale et comptable, et Sous-Administrateur / Agent d'accueil pour la réception et le contrôle de documents).

### 4.2 Tableau de Bord Comptable et Statistique (Dashboard)
Fournit une vision globale sur la santé de l'établissement :
* **Indicateurs Clés** : Nombre de candidatures actives, taux de conversion des formulaires en ligne, revenus attendus, fonds déjà encaissés et restes à recouvrer.
* **Répartition des Effectifs** : Graphiques illustrant la répartition des étudiants par formation et par sexe.
* **Entonnoir d'Inscription** : Analyse visuelle du nombre de visites converties en inscriptions réussies.

### 4.3 Registre Général des Étudiants (Roster)
* **Recherche & Filtres Avancés** : Recherche instantanée d'un élève par son nom ou son numéro de téléphone, et filtrage par formation.
* **Contrôle du Dossier d'Inscription** : Liste de contrôle permettant de valider la réception des pièces administratives requises :
  * [x] Extrait d'acte de naissance
  * [x] Certificat de scolarité
  * [x] Copie de la carte d'identité (CNI)
  * [x] Certificat médical d'aptitude
  * [x] Photos d'identité physiques
* **Gestion Financière Individuelle** :
  * Suivi du montant total de la formation de l'élève, des remises appliquées et du montant payé.
  * **Enregistrement de Paiements** : Permet de saisir les nouveaux versements (espèces, CCP ou virement bancaire) avec libellé et date personnalisée.
  * **Exportation de Facture / Reçu PDF** : Génère à la volée une facture ou un reçu officiel au format PDF pour l'étudiant avec l'historique complet de ses versements.
  * **Relance de Paiement WhatsApp** : Un bouton permet d'envoyer en un clic un message WhatsApp pré-rédigé à l'élève pour lui rappeler le montant de sa tranche restante.
* **Exportation du Registre** : L'administrateur peut exporter le tableau de tous les étudiants enregistrés dans un document PDF global (avec colonnes structurées et statistiques de synthèse).

### 4.4 Gestion des Capacité de Classes (Seating Capacity)
* Permet de définir le nombre maximum de places disponibles par classe.
* Calcule automatiquement et en temps réel le nombre de places restantes dans chaque cursus à mesure que les candidatures sont approuvées.

---

## 5. Gestion de Contenu & CMS (AdminCMSView)

Le CMS (système de gestion de contenu) permet aux administrateurs de modifier tous les textes, images et offres de formation du site web sans connaissances en programmation.

### 5.1 Éditeur de Formations & de Programmes
* **Création, Modification et Suppression** : Permet de gérer la liste des formations.
* **Saisie Bilingue** : Pour chaque formation, le CMS impose la rédaction des informations en français et en arabe afin de préserver l'intégrité de la traduction sur le site.
* **Gestionnaire de Modules** : Permet d'ajouter ou de retirer des modules du programme pour chaque spécialité.
* **Mode Brouillon / Publié** : Permet de masquer temporairement une formation aux yeux du grand public le temps de finaliser son écriture.
* **Ordre d'Affichage** : Des flèches permettent de monter ou de descendre les formations pour réorganiser leur ordre d'apparition sur la page publique.

### 5.2 Tarifs & Promotions
* Permet de définir le prix de base d'une formation et d'y appliquer un prix promotionnel temporaire (qui apparaîtra automatiquement sous forme de prix barré sur le site).

### 5.3 Gestion des Campus & Succursales
* Permet de configurer les succursales physiques de l'école (nom, adresse, Wilaya, email, coordonnées GPS, photos d'illustration et formations associées).

### 5.4 Éditeur de Pages CMS (Static Blocks)
* Permet de modifier à la volée les slogans d'accueil du site, les paragraphes de présentation générale et les phrases d'accroche pour les admissions (en versions française et arabe).

### 5.5 Gestionnaire de l'Équipe (Staff Manager)
* Permet de gérer le trombinoscope des enseignants (nom, fonction, biographie professionnelle, lien LinkedIn et adresse email de contact).

### 5.6 Modérateur de Témoignages
* Permet d'ajouter des témoignages d'élèves, de leur attribuer une note sur 5 étoiles et d'activer/désactiver leur publication sur la page d'accueil.

### 5.7 Bibliothèque Média & Upload
* Permet d'héberger les photos nécessaires pour illustrer les formations, les bannières ou les enseignants.
* Affiche une barre de progression en temps réel lors du téléchargement d'un fichier et affiche le poids des fichiers pour optimiser les performances d'affichage du site.

### 5.8 Configuration SEO (Search Engine Optimization)
* Permet de modifier le titre des pages (balise `<title>`) et la description affichée sur Google (balise `<meta description>`) pour optimiser le référencement naturel du site `ecoleiliade.com`.

### 5.9 Gestionnaire de Vidéos de Cours
* Permet d'intégrer des vidéos promotionnelles (hébergées sur YouTube, Vimeo, ou des serveurs externes) associées à chaque formation, avec définition de la durée et de l'ordre de lecture.

### 5.10 Journal d'Audit & Restauration (Logs & Rollback)
* Enregistre chaque action effectuée par les administrateurs (modification d'une formation, mise à jour de tarifs, changement de slogan).
* **Bouton Rollback** : Permet en cas d'erreur de cliquer sur "Restaurer" pour annuler la modification et remettre instantanément l'ancienne version des textes ou des tarifs en ligne.

---

## 6. Architecture Technique & Résilience

* **Base de Données Cloud Supabase** : Lorsque la connexion Supabase est active, toutes les données (inscriptions, cours, photos, logs) sont enregistrées en temps réel dans une base sécurisée hébergée sur le cloud.
* **Sauvegarde de Secours (LocalStorage Fallback)** : Si la base cloud Supabase est temporairement injouignable ou en cas de perte de connexion internet, le site bascule instantanément sur un système de secours local. Il charge les formations par défaut contenues dans son code et utilise le stockage local (`LocalStorage`) du navigateur pour conserver les modifications. L'affichage reste fluide et le site ne tombe jamais en panne.
* **Sécurisation des Images** : Le code intègre un validateur d'images. Si une photo stockée localement est introuvable ou cassée, le système la remplace par une photo professionnelle cloud correspondante pour préserver l'esthétique soignée de la plateforme.
* **Configuration du Domaine ecoleiliade.com** : Le site intègre un fichier `CNAME` de routage, un fichier `robots.txt` et un plan de site `sitemap.xml` généré pour assurer un référencement optimal sur le nom de domaine officiel.

---

## 7. Récapitulatif de Toutes les Fonctions Développées

Voici la liste exhaustive de toutes les fonctions techniques développées et intégrées au code source de l'application :

### 1. Module de Navigation et Traduction (Navbar & Global Router)
* `handleNavigate(screenId)` : Permet de naviguer de manière fluide vers les différents portails (`home`, `about`, `formations`, `admission`, `news`, `contact`, `admin`) et de réinitialiser la position de défilement vers le haut (`window.scrollTo`).
* `toggleLanguage()` : Alterne la langue de l'interface entre le Français (`fr`) et l'Arabe (`ar`). Gère la modification du sens d'écriture de la page (attribut `dir="rtl"` ou `dir="ltr"`).
* `useEffect(handleUrlRouting)` : Analyse l'URL courante au chargement pour identifier si l'utilisateur demande l'accès au portail administratif via l'adresse `/admin`, le hachage `#admin` ou le paramètre `?page=admin`.

### 2. Gestion de l'Admission & Calculateur Financier
* `AdmissionView` : Composant complet de formulaire d'inscription dynamique par étapes.
* `AdmissionView.calculatePricing(courseId)` : Calcule en temps réel le total des frais d'études en appliquant les tarifs promotionnels, sépare les frais d'inscription incompressibles de 2000 DA et divise le reste en 3 mensualités (tranches) pour le paiement échelonné.
* `AdmissionView.generatePDFReceipt(studentData)` : Génère à la volée un fichier PDF professionnel au format A4 à l'aide de la bibliothèque `jspdf`. Dessine les cadres de l'école, insère un QR Code unique de sécurité et applique un cachet virtuel d'authentification.
* `AdmissionView.sendWhatsAppReceipt(studentData)` : Formate et encode les données d'inscription au format URL WhatsApp (`https://wa.me/...`) pour envoyer une notification de candidature automatique à l'administration de l'école.

### 3. Portail d'Administration et Comptabilité (AdminView)
* `AdminView.handleLogin(username, password)` : Gère la vérification des identifiants administratifs. Se connecte de façon sécurisée à Supabase Auth ou applique des identifiants de secours hors-ligne (`admin` / `iliade2025` et `sub_admin` / `iliade2025`).
* `AdminView.handleAddWalkIn()` : Permet à l'administration d'inscrire manuellement un élève se présentant physiquement à l'école, avec définition d'un échéancier financier personnalisé et enregistrement du premier versement.
* `AdminView.toggleDocument(studentId, docKey)` : Permet de cocher/décocher la réception des pièces justificatives du dossier (acte de naissance, carte d'identité, certificat de scolarité, certificat médical) et synchronise ce statut dans la base de données.
* `AdminView.handleUpdateStatus(studentId, status)` : Modifie le statut de candidature de l'étudiant (En attente, Confirmé, Annulé, Liste d'attente).
* `AdminView.handleAddPayment(studentId)` : Permet à l'administrateur d'ajouter un nouveau versement financier pour un étudiant, de sélectionner le mode de paiement (Espèces, CCP, Virement) et d'ajouter une description.
* `AdminView.sendWhatsAppReminder(student)` : Extrait le numéro de téléphone de l'étudiant, le convertit au format international (`213...`), calcule le montant dû restant et génère un lien WhatsApp direct contenant un texte personnalisé de rappel de paiement.
* `AdminView.exportRosterToPDF()` : Génère un fichier PDF officiel répertoriant tous les étudiants inscrits selon les filtres de recherche en cours avec mise en page tabulaire (`jspdf-autotable`).
* `AdminView.getSeatsRemaining(courseId)` : Calcule instantanément le nombre de places vacantes dans chaque classe en soustrayant le nombre d'élèves validés de la capacité maximale autorisée.

### 4. Édition de Contenu et Outils CMS (AdminCMSView)
* `AdminCMSView.handleSaveFormation()` : Valide les informations bilingues saisies et effectue une requête d'insertion ou de mise à jour (`upsert`) dans la table `cms_formations` de Supabase, puis synchronise les modules de cours correspondants dans `cms_programme_modules`.
* `AdminCMSView.handleDeleteFormation(formationId)` : Supprime définitivement une formation du catalogue de l'école.
* `AdminCMSView.moveFormation(index, direction)` : Réorganise l'ordre d'affichage des formations sur la vitrine publique du site en modifiant l'index d'affichage.
* `AdminCMSView.handleMediaUpload(e)` : Simule le chargement de fichiers images locaux dans la médiathèque de l'école en affichant une progression de téléchargement progressive avant d'enregistrer l'élément.
* `AdminCMSView.logAction(actionType, targetTable, recordId, prevValue, newValue)` : Enregistre l'historique complet des actions administratives dans le journal d'audit et le synchronise sur Supabase dans la table `cms_audit_logs`.
* `AdminCMSView.handleRollback(log)` : Analyse le journal d'audit pour extraire l'ancienne valeur d'une formation ou d'un bloc de texte et rétablit instantanément l'état précédent en base de données.

### 5. Résilience de Base de Données (Database Fallback)
* `getSupabase()` : Module d'initialisation de la connexion Supabase. Détecte la présence des clés d'API dans l'environnement (`VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`). Si elles sont absentes ou incorrectes, il configure le site en mode local sécurisé de démonstration, évitant tout plantage de l'application.
* `App.tsx` (Migrate Local Images) : Fonction d'analyse qui parcourt le catalogue de formations stocké. Si elle détecte un chemin d'image local invalide (comme un lien de fichier sur disque dur), elle le remplace automatiquement par des URL web fonctionnelles pour préserver la qualité visuelle du site.
