# Entre les lignes — ما بين السطور

Rubrique bilingue des textes écrits en arabe : 13 poèmes publiés. Développée sur `feature/entre-les-lignes`, fusionnée dans main.

## Où sont les choses

| Quoi | Fichier |
|---|---|
| Textes, corrections, traductions, réglages | `src/data/poemes.ts` (seule source) |
| Sommaire | `src/pages/entre-les-lignes/index.astro` |
| Page de lecture (les six mises en scène) | `src/pages/entre-les-lignes/[slug].astro` |
| Modes de lecture, immersif, déclencheurs | `src/scripts/entre-les-lignes.ts` |
| Styles communs (papier, polices, pli) | `src/styles/entre-les-lignes.css` |
| Feuille pliée de l'accueil | `src/components/monde/Feuille.astro` (+ feuille au sol dans `Pupitre.astro`) |
| Brouillons (4 textes) | `docs/entre-les-lignes/brouillons.md`, **local, ignoré par git** |

Polices : Amiri (arabe courant), Aref Ruqaa (titre seulement), EB Garamond (français), IBM Plex Mono (repères). Aucun interlettrage sur l'arabe ; les mots arabes ne sont jamais découpés. Aucune animation liée au défilement : chaque mise en scène est une composition fixe (marges, cadres, couleurs).

## Passages à valider

Les traductions françaises sont des propositions : elles ne sont attribuées à personne sur le site.
« → » = correction appliquée dans la version corrigée ; l'original reste lisible en bas de chaque page (« Le texte tel qu'il a été tapé »).

### 01 · لن أملّ — Je ne me lasserai pas
- كم أؤمن → **كما** أؤمن ; لا عرف → **لا أعرف**.
- « كيف الحب » : sens incertain (كيف أحب ?), laissé tel quel, traduit prudemment.
- Strophe sur Israël, Jérusalem et le Dôme du Rocher : conservée, à confirmer.
- Retirés à la demande de l'autrice (texte original compris) : la strophe « سأكافح حتى أُقبّل شفاهك… وأستوطن فيه » et la strophe « سهران.. سهرت الليالي… وأهملت دراستي.. ».
- « قيس » : Qays (Majnûn Laylâ) ou allusion à « التطبيع خيانة عظمى » ? Traduit par Qays seul ; rien n'est affirmé publiquement.
- « تركك شرك » (te quitter serait du shirk) : image religieuse forte, conservée.

### 02 · أنظر من بعيد — J'observe de loin
- وعاشقين → **وعاشقان** (grammaire, facultatif).

### 03 · السيناريست — Le scénariste
- فلما → **فلِمَ** ; فلم → **فيلم** ; لا تخشى → **لا تخشَ** ; تفطن بالحفره → **للحفرة**.
- Dernier vers en dialecte : والي → **واللّي خلق ما يضيّع**, à confirmer.
- Échos coraniques (« إن مع العسر يسرا », اللوح المحفوظ) : traduits sans commentaire ; le « scénariste » final est rendu avec une majuscule respectueuse.

### 04 · الحرب الباردة — La guerre froide
- « والسجائر لا تضر / إذا لم تحترق » : traduit « tant qu'on ne les allume pas » (sens validé par l'autrice : sans être allumées, elles ne font pas de mal).
- **« دار » → « نار » (feu), aux 3 occurrences : correction de sens, la plus importante à valider.**
- تشعلين → تشعلي ; يملئها → يملؤها ; كان تقول → كأن تقول.
- تتجمد : genre ambigu (toi au féminin / elle), conservé.

### 05 · أريد الكتابة — Je veux écrire
- ول → **ولّى** ; للانتقام → **الانتقام** ; ويتغاض → **ويُتغاضى** (incertain).
- « زمن القوارير » : flacons de verre, ou image traditionnelle des femmes ? Traduit « flacons de verre », à préciser.
- Référence à Batman conservée.

### 06 · صباح الخير يا حبيبتي — Bonjour, mon amour
- وأرجاؤه → **وأرجاءه**.
- « حيّة » : serpent / vivante, double sens signalé en note.
- « عصفور جنة » désigne aussi un enfant mort en bas âge : à confirmer que l'image convient.
- « ديسم » (ourson) : lecture incertaine.
- « جبل أنزل عليه القرآن » et la Pierre noire : images religieuses à valider.

### 07 · كانت رسالتك قصيرة — Ton message était court
- لم أعد → **لم أعُدّ** (« je n'ai pas compté ») ; ابتسم → أبتسم.
- « وتراوحت على المحادثة » : verbe inhabituel (ترددت ?), conservé, traduit « je suis revenu tant de fois à notre conversation ».
- Écho de marge : « قرأتها ».

### 08 · ألغوا جنسيتي — Annulez ma nationalité
- قلته → **قِلّته** (son manque) ; لحيا → **ليحيا** ; hamzas et tanwīn ajoutés.
- Références à valider : hadith « الحياء شعبة من الإيمان », « كبيركم » (Pharaon, Coran), la caverne (sourate 18), l'hymne tunisien détourné (« نموت نموت ويحيا الوطن »), « يسقط النظام ». Les notes de bas de page les nomment.
- Texte politique publié à la demande de l'autrice.

### 09 · أطفأت الخيام نيرانها — Les tentes ont éteint leurs feux
- « وأطفأت » : sujet « tu » (choix de l'autrice) : « et toi, tu m'as éteint l'étincelle du cœur ».
- Vers « لن أراكِ ولا قطتي » retiré à la demande de l'autrice (texte original compris). « حصتي » traduit « ma part ».
- « والموت تأخذني » : الموت au féminin, conservé (même usage dans le poème 10).
- Mise en scène : la fenêtre (02), sans le lien vers Invisibles, réservé au poème 02.

### 10 · في مرحلة من العمر — À un certain âge
- وتتسائل → وتتساءل ; علي → عليّ ; انتهي → أنتهي ; الا → إلا.
- « وما من فناء » : cour ou anéantissement ? traduit « sans même une cour », à confirmer.
- « لا يشتري الهواء » traduit littéralement (« il n'achète pas l'air »).
- « نون، والموت لا تنتظرون » : rendu « Pas… et la mort, vous ne l'attendez pas » (choix de l'autrice, pour la rime en français).
- La date de la note (11 avril 2025) n'est pas affichée : rien ne dit que c'est la date d'écriture.

### 11 · أخي — Mon frère
- Dernier distique : « Je maudirai tout / jusqu'à ce que tout revienne » (choix de l'autrice).
- Titre proposé (le texte n'en a pas). على عتقه → **على عاتقه**.
- « مظالم » (pour مظاليم, opprimés) conservé. « القضاء » : la justice ou le destin ? traduit « la justice ».
- Le frère n'est pas nommé ; aucun détail de l'affaire n'est ajouté.

### 12 · بين المستمعين والقراء — Ceux qui écoutent, ceux qui lisent
- Titre proposé. اسوء → أسوأ ; المالوف → المألوف.
- Commence par « و » : peut-être la suite d'un autre texte.
- « تفقد بلاغة الكلمات » lu comme « font perdre aux mots leur éloquence ».

### 13 · مجهول ربما — Un inconnu, peut-être
- Hamzas, tanwīn ; قلم → قلمًا ; « فقلي » → **فقُل لي** ; لما → لِمَ.

### Brouillons
Quatre textes restent hors du site (A à D dans le fichier local). B nomme le père de l'autrice. Rien n'en est publié ni versionné.

## Ce qui reste caché tant que le contenu n'existe pas
Manuscrits scannés, photo d'archive, voix de l'autrice, prix scolaire en image : les champs `manuscrit`, `audio`, `date` et le tableau `archives` sont vides, donc rien ne s'affiche. Aucune voix ni écriture manuscrite n'est simulée.

## Ajouter un poème
1. Dans `src/data/poemes.ts`, copier une entrée de `poemes` et changer `id`, `n` (« 07 »), `slug` (minuscules, tirets), `titreAr`, `titreFr`, `theme`.
2. Coller le texte brut dans `original`, sans le corriger.
3. Découper en `strophes` : chaque strophe a `ar` (lignes corrigées) et `fr` (lignes traduites). Le nombre de lignes peut différer ; l'alignement se fait par strophe.
4. Choisir une `mise` parmi les six existantes (`repetition`, `fenetre`, `scenario`, `tension`, `rature`, `matin`) et, si besoin, ses options de strophe (`echo`, `cle`, `temp`, `glose`, `mer`).
5. Choisir un `fragment` exact (ar + fr) pour le survol du sommaire.
6. Mettre `statut: "publie"` seulement quand le texte et la traduction sont validés. En brouillon, il n'est pas construit.
7. Facultatif : `audio` (fichier dans `public/`, enregistré par l'autrice), `manuscrit` (`{ src, alt }`), `date` (seulement si elle est connue), `notes`.
8. `npm run build`, puis vérifier la page `/entre-les-lignes/<slug>/` en arabe, en français et en bilingue, sur mobile.
