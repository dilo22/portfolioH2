/**
 * ما بين السطور — ENTRE LES LIGNES
 *
 * Les textes de Hedil HIBA, écrits en arabe. Ce fichier est la seule source :
 * les pages /entre-les-lignes/ et /entre-les-lignes/<slug>/ se construisent
 * à partir de lui, sans rien coder en dur dans les composants.
 *
 * - `original` : le texte exactement tel qu'il a été fourni (fautes de frappe comprises).
 * - `strophes[].ar` : la version avec corrections orthographiques légères (hamza,
 *   tā' marbūṭa, alif maqṣūra, coquilles évidentes). Chaque correction qui touche au
 *   sens est listée dans docs/10-entre-les-lignes.md et attend la validation de l'auteur.
 * - `strophes[].fr` : la traduction littéraire, strophe par strophe (l'alignement
 *   bilingue repose sur ce découpage, pas sur le nombre de lignes).
 * - Le texte corrigé complet et la traduction complète se déduisent des strophes
 *   (voir `texteCorrige` et `traduction` plus bas).
 *
 * Seuls les textes au statut « publie » sont construits. Les brouillons restent
 * hors du site et hors de git (docs/entre-les-lignes/brouillons.md, fichier ignoré).
 *
 * Aucune date, aucun lieu, aucun contexte d'écriture n'a été fourni : les champs
 * `date`, `audio` et `manuscrit` restent vides et rien ne s'affiche à leur place.
 */

export type Mise = "repetition" | "fenetre" | "scenario" | "tension" | "rature" | "matin";

export type Strophe = {
  ar: string[];
  fr: string[];
  /** 01 : la phrase « لن أملّ » revient dans la marge à cette strophe. */
  echo?: boolean;
  /** 01 : la strophe des dictionnaires. */
  cle?: boolean;
  /** 04 : température de la strophe, qui règle l'écart entre les deux blocs. */
  temp?: "froid" | "feu" | "tiede";
  /** 05 : glose de marge, tirée des mots mêmes du poème. */
  glose?: { ar: string; fr: string };
  /** 06 : passage de la mer, suivi par la ligne d'encre. */
  mer?: boolean;
};

export type Note = { renvoi: string; texte: string };

export type Poeme = {
  id: string;
  n: string;
  slug: string;
  titreAr: string;
  titreFr: string;
  original: string;
  strophes: Strophe[];
  theme: string;
  mise: Mise;
  /** Mot qui revient dans la marge aux strophes marquées `echo` (par défaut « لن أملّ »). */
  echo?: string;
  /** Fragment authentique montré au survol du sommaire. */
  fragment: { ar: string; fr: string };
  statut: "publie" | "brouillon";
  date?: string;
  audio?: string;
  manuscrit?: { src: string; alt: string };
  notes?: Note[];
};

/** Phrase d'ouverture de la rubrique (poème 01). */
export const ouverture = {
  ar: ["سأختلق المعاجم", "لكنني لن أختلق المشاعر"],
  fr: ["J'inventerai des dictionnaires entiers,", "mais je n'inventerai jamais des sentiments."],
};

/**
 * Contenus personnels à venir (manuscrits, scans de cahiers, photographie d'archives,
 * enregistrement de la voix de l'auteur, prix d'écriture scolaire). Tant qu'une entrée
 * est vide, la fonctionnalité correspondante n'existe pas sur le site.
 */
export const archives: { type: "manuscrit" | "scan" | "photo" | "voix" | "prix"; src: string; alt: string; legende: string }[] = [];

export const poemes: Poeme[] = [
  {
    id: "lan-amall",
    n: "01",
    slug: "je-ne-me-lasserai-pas",
    titreAr: "لن أملّ",
    titreFr: "Je ne me lasserai pas",
    theme: "Persévérance, amour, répétition",
    mise: "repetition",
    statut: "publie",
    fragment: { ar: "سأختلق المعاجم / لكنني لن أختلق المشاعر", fr: "J'inventerai des dictionnaires entiers, mais je n'inventerai jamais des sentiments." },
    original: `لن أمل مادام القلب ينبض
لن أمل مادمت أستيقظ صباحا
لن أمل مادام الربّ في الوجود
ان كان زمن المعجزات ولى
سيولي من أجلك
سابتسم مجددا عندما
اكون بين احضانك كالطفل
ساصلح ما أُفسد
وأُرمم ما تهدم
ونبني من جديد
انا مؤمن بك
كم أؤمن بالتجديد
ان كان الاصلاح غير وارد
لما غفر الله لآدم
ساحارب بالكلمات
سأكتب لآخر النفس
ساختلق المعاجم
لكنني لن اختلق المشاعر
وان كانت الكلمات بلا جدوى
لما كان القرآن اعظم ما في الوجود
ان كنت إسرائيل
فسأحتل قدسك كله
وارفع علمي في قبة الصخرة
ان قال مارسيل خليفة
احن الى خبز أمي
فأنا أحن الى لمسة منك
أحن الى ابتسامتك
أحن الى عناقك
ساجد الحلول
واحرسك في الوجود
وسياتي اليوم الموعود
بلا وعود
انت هدفي المنشود
لا عرف كيف اتصرف
لكني اعرف كيف الحب
اعرف كيف يموت قلبي من بعدك
لست ناضجا بما يكفي
لكني اتألم بما فيه الكفاية
أخيرا وجدتك ولن ابحث من جديد
وان كنت الفظ انفاسي ساحاول معك من جديد
ان قال قيس في الثواني المتبقية...
التطبيع خيانة عظمى
فساقول تركك شرك
أعوذ بالله
انت من اراك..
انت من اريد..
ولن أملّ...
لن أملّ..`,
    strophes: [
      { echo: true,
        ar: ["لن أملّ ما دام القلب ينبض", "لن أملّ ما دمت أستيقظ صباحًا", "لن أملّ ما دام الربّ في الوجود"],
        fr: ["Je ne me lasserai pas tant que le cœur battra,", "je ne me lasserai pas tant que je m'éveillerai le matin,", "je ne me lasserai pas tant que le Seigneur existera."] },
      { ar: ["إن كان زمن المعجزات ولّى", "سيولّي من أجلك"],
        fr: ["Si le temps des miracles s'en est allé,", "il fera demi-tour pour toi."] },
      { ar: ["سأبتسم مجددًا عندما", "أكون بين أحضانك كالطفل"],
        fr: ["Je sourirai de nouveau quand", "je serai dans tes bras comme un enfant."] },
      { ar: ["سأُصلح ما أُفسد", "وأُرمّم ما تهدّم", "ونبني من جديد"],
        fr: ["Je réparerai ce qui a été abîmé,", "je relèverai ce qui s'est effondré,", "et nous rebâtirons."] },
      { ar: ["أنا مؤمن بك", "كما أؤمن بالتجديد", "إن كان الإصلاح غير وارد", "لَما غفر الله لآدم"],
        fr: ["Je crois en toi", "comme je crois au renouveau.", "Si rien ne pouvait se réparer,", "Dieu n'aurait pas pardonné à Adam."] },
      { cle: true,
        ar: ["سأحارب بالكلمات", "سأكتب لآخر النفس", "سأختلق المعاجم", "لكنني لن أختلق المشاعر"],
        fr: ["Je me battrai avec des mots,", "j'écrirai jusqu'au dernier souffle.", "J'inventerai des dictionnaires entiers,", "mais je n'inventerai jamais des sentiments."] },
      { ar: ["وإن كانت الكلمات بلا جدوى", "لَما كان القرآن أعظم ما في الوجود"],
        fr: ["Et si les mots ne servaient à rien,", "le Coran ne serait pas ce qui existe de plus grand."] },
      { ar: ["إن كنتِ إسرائيل", "فسأحتل قدسك كله", "وأرفع علمي في قبة الصخرة"],
        fr: ["Si tu étais Israël,", "j'occuperais ta Jérusalem tout entière", "et je hisserais mon drapeau sur le Dôme du Rocher."] },
      { ar: ["إن قال مارسيل خليفة", "أحنّ إلى خبز أمي", "فأنا أحنّ إلى لمسة منك", "أحنّ إلى ابتسامتك", "أحنّ إلى عناقك"],
        fr: ["Si Marcel Khalifé dit", "« J'ai la nostalgie du pain de ma mère »,", "moi, j'ai la nostalgie de ton toucher,", "la nostalgie de ton sourire,", "la nostalgie de tes bras."] },
      { echo: true,
        ar: ["سأجد الحلول", "وأحرسك في الوجود", "وسيأتي اليوم الموعود", "بلا وعود", "أنت هدفي المنشود"],
        fr: ["Je trouverai des solutions", "et je veillerai sur toi tant que j'existerai.", "Le jour promis viendra", "sans qu'on l'ait promis.", "Tu es le but que je poursuis."] },
      { ar: ["لا أعرف كيف أتصرف", "لكني أعرف كيف الحب", "أعرف كيف يموت قلبي من بعدك"],
        fr: ["Je ne sais pas comment m'y prendre,", "mais je sais ce qu'aimer veut dire,", "je sais comment mon cœur meurt après toi."] },
      { ar: ["لست ناضجًا بما يكفي", "لكني أتألم بما فيه الكفاية"],
        fr: ["Je ne suis pas assez mûr,", "mais je souffre bien assez."] },
      { ar: ["أخيرًا وجدتك ولن أبحث من جديد", "وإن كنت ألفظ أنفاسي سأحاول معك من جديد"],
        fr: ["Je t'ai enfin trouvée, je ne chercherai plus.", "Même à mon dernier souffle, je réessaierai avec toi."] },
      { ar: ["إن قال قيس في الثواني المتبقية...", "التطبيع خيانة عظمى", "فسأقول تركك شرك", "أعوذ بالله"],
        fr: ["Si Qays, dans les dernières secondes, a dit…", "« La normalisation est une haute trahison »,", "moi je dirai : te quitter serait de l'idolâtrie.", "Dieu m'en préserve."] },
      { echo: true,
        ar: ["أنت من أراك..", "أنت من أريد..", "ولن أملّ...", "لن أملّ.."],
        fr: ["C'est toi que je vois…", "c'est toi que je veux…", "et je ne me lasserai pas…", "je ne me lasserai pas…"] },
    ],
    notes: [
      { renvoi: "il fera demi-tour pour toi", texte: "L'arabe joue sur le même verbe : wallā, « s'en aller », et yuwallī, « se tourner vers »." },
      { renvoi: "« J'ai la nostalgie du pain de ma mère »", texte: "Uḥinnu ilā khubzi ummī, poème de Mahmoud Darwich chanté par Marcel Khalifé." },
      { renvoi: "de l'idolâtrie", texte: "Shirk : associer quelque chose à Dieu, la faute la plus grave en islam." },
    ],
  },
  {
    id: "anzhuru-min-baid",
    n: "02",
    slug: "j-observe-de-loin",
    titreAr: "أنظر من بعيد",
    titreFr: "J'observe de loin",
    theme: "Observer les inconnus",
    mise: "fenetre",
    statut: "publie",
    fragment: { ar: "وعاشقان يتجولان وكأنهما يملكان الدنيا", fr: "Deux amoureux se promènent comme si le monde leur appartenait." },
    original: `أنظر من بعيد
أحاول فهم ما يدور في بالهم
فذاك في فرحة عارمة
وتلك مع أبيها ممسكة يده
وذلك هائم يعاني ضغط الحياه
وذلك يبكي بحرقة من موقف ما
وصغار يلعبون لا يعلمون شيئا مما ذكر
و عجوز ينظر اليهم بابتسامة عريضة
تفوح منها استنتاجات عديده
ربما تذكر احفاده وربما تمنى لو كان يملكهم
وربما يسترجع ذكريات طفولته
وعاشقين يتجولان وكانهما يملكان الدنيا
وامراه تتأمل وكأنها ضحية هذا العالم
خاطره ماضية
وتأمل عابر
ولكل مشاغل
وضعها الرب
فكيف يسير كل هذا`,
    strophes: [
      { ar: ["أنظر من بعيد", "أحاول فهم ما يدور في بالهم"],
        fr: ["J'observe de loin,", "j'essaie de comprendre ce qui leur passe par la tête."] },
      { ar: ["فذاك في فرحة عارمة", "وتلك مع أبيها ممسكة يده", "وذلك هائم يعاني ضغط الحياة", "وذلك يبكي بحرقة من موقف ما"],
        fr: ["Celui-là déborde de joie,", "celle-ci, avec son père, lui tient la main,", "cet autre erre, écrasé par la vie,", "et cet autre pleure à chaudes larmes, pour une raison qui m'échappe."] },
      { ar: ["وصغار يلعبون لا يعلمون شيئًا مما ذُكر", "وعجوز ينظر إليهم بابتسامة عريضة", "تفوح منها استنتاجات عديدة", "ربما تذكّر أحفاده وربما تمنى لو كان يملكهم", "وربما يسترجع ذكريات طفولته"],
        fr: ["Des enfants jouent sans rien savoir de tout cela,", "un vieil homme les regarde avec un large sourire", "d'où s'exhalent mille suppositions :", "peut-être pense-t-il à ses petits-enfants, peut-être aurait-il aimé en avoir,", "peut-être retrouve-t-il les souvenirs de son enfance."] },
      { ar: ["وعاشقان يتجولان وكأنهما يملكان الدنيا", "وامرأة تتأمل وكأنها ضحية هذا العالم"],
        fr: ["Deux amoureux se promènent comme si le monde leur appartenait,", "une femme contemple, comme si elle était la victime de ce monde."] },
      { ar: ["خاطرة ماضية", "وتأمّل عابر", "ولكلٍّ مشاغل", "وضعها الرب", "فكيف يسير كل هذا"],
        fr: ["Une pensée qui passe,", "un regard qui ne s'attarde pas.", "À chacun ses soucis,", "posés là par le Seigneur.", "Alors comment tout cela tient-il debout ?"] },
    ],
  },
  {
    id: "as-sinarist",
    n: "03",
    slug: "le-scenariste",
    titreAr: "السيناريست",
    titreFr: "Le scénariste",
    theme: "Existence, destin, foi et cinéma",
    mise: "scenario",
    statut: "publie",
    fragment: { ar: "كلنا أبطال أفلامنا فلا تخشَ شيئًا", fr: "Nous sommes tous les héros de nos films : n'aie peur de rien." },
    original: `ان كان بعد العسر يسر
وكله في اللوح المحفوظ
فلما علينا القلق والذعر
فلماذا نشغل بالنا
اهذه غريزه الانسان للبقاء
او سنة الحياه
او ربما لنستمتع بفلم حياتنا
ونعيش عنصر المفاجأه بشغف
بدون حرق الاحداث
كي لا تفطن بالحفره قبل سقوطك
ولا تتفادى صفعة قبل مجيئها
فعندها ستصبح مملة الى اقصى حد
فدعنا نستمتع بالسيناريو
ونعيش مشاهدنا بتشويق
كلنا ابطال افلامنا فلا تخشى شيئا
فالبطل لا يموت سينقذه السيناريست
والي خلق ما يضيع`,
    strophes: [
      { ar: ["إن كان بعد العسر يسر", "وكله في اللوح المحفوظ", "فلِمَ علينا القلق والذعر", "فلماذا نشغل بالنا"],
        fr: ["Si après la difficulté vient la facilité,", "et que tout est inscrit sur la Table gardée,", "pourquoi l'angoisse, pourquoi la peur ?", "Pourquoi nous tourmenter ?"] },
      { ar: ["أهذه غريزة الإنسان للبقاء", "أو سنّة الحياة", "أو ربما لنستمتع بفيلم حياتنا", "ونعيش عنصر المفاجأة بشغف", "بدون حرق الأحداث"],
        fr: ["Est-ce l'instinct de survie de l'homme,", "ou la loi de la vie,", "ou peut-être pour savourer le film de notre vie", "et vivre la surprise avec passion,", "sans qu'on nous dévoile la suite ?"] },
      { ar: ["كي لا تفطن للحفرة قبل سقوطك", "ولا تتفادى صفعة قبل مجيئها", "فعندها ستصبح مملّة إلى أقصى حد"],
        fr: ["Pour ne pas deviner le trou avant d'y tomber,", "ni esquiver la gifle avant qu'elle n'arrive :", "sinon, le film serait d'un ennui sans fin."] },
      { ar: ["فدعنا نستمتع بالسيناريو", "ونعيش مشاهدنا بتشويق", "كلنا أبطال أفلامنا فلا تخشَ شيئًا"],
        fr: ["Alors savourons le scénario,", "vivons nos scènes dans le suspense.", "Nous sommes tous les héros de nos films : n'aie peur de rien."] },
      { ar: ["فالبطل لا يموت سينقذه السيناريست", "واللّي خلق ما يضيّع"],
        fr: ["Le héros ne meurt pas, le scénariste le sauvera.", "Celui qui a créé ne laisse rien se perdre."] },
    ],
    notes: [
      { renvoi: "Si après la difficulté vient la facilité", texte: "Écho coranique : « Après la difficulté, Dieu accordera la facilité. »" },
      { renvoi: "la Table gardée", texte: "Al-Lawḥ al-Maḥfūẓ, la Table où, selon la tradition, tout est écrit." },
      { renvoi: "Celui qui a créé ne laisse rien se perdre", texte: "Le dernier vers passe de l'arabe littéraire au dialecte, comme un proverbe dit à voix basse." },
    ],
  },
  {
    id: "al-harb-al-barida",
    n: "04",
    slug: "la-guerre-froide",
    titreAr: "الحرب الباردة",
    titreFr: "La guerre froide",
    theme: "Contradictions, conflit intérieur",
    mise: "tension",
    statut: "publie",
    fragment: { ar: "رأسي يحترق بنارٍ باردة", fr: "Ma tête brûle d'un feu froid." },
    original: `رأسي يحترق بدار بارده
والبرود مصطلح خبيث
كان تقول اصيب بالبرد
او بالحديث عن الحرب البارده
او حتى علاقة يملئها البرود
اي فقد فيها الشغف والحماس
فالبرد يفسد كل شيء
واخاف ان تتجمد بردا
واياك ان تشعلين دارا سرمدا
فالدار وحدها تأكل كل شيء
ولعظمتها ليس لها ظل
و السجائر لا تضر
اذا لم تحترق
دعي الاجواء معتدلة
لا افراط ولا تفريط`,
    strophes: [
      { temp: "tiede",
        ar: ["رأسي يحترق بنارٍ باردة", "والبرود مصطلح خبيث"],
        fr: ["Ma tête brûle d'un feu froid,", "et la froideur est un mot perfide."] },
      { temp: "froid",
        ar: ["كأن تقول أُصيب بالبرد", "أو بالحديث عن الحرب الباردة", "أو حتى علاقة يملؤها البرود", "أي فُقد فيها الشغف والحماس"],
        fr: ["Comme lorsqu'on dit qu'on a pris froid,", "ou qu'on parle de la guerre froide,", "ou même d'une relation envahie par la froideur,", "où l'élan et la passion se sont perdus."] },
      { temp: "froid",
        ar: ["فالبرد يُفسد كل شيء", "وأخاف أن تتجمد بردًا"],
        fr: ["Le froid gâche tout,", "et j'ai peur que tu ne gèles."] },
      { temp: "feu",
        ar: ["وإياكِ أن تُشعلي نارًا سرمدًا", "فالنار وحدها تأكل كل شيء", "ولعظمتها ليس لها ظل"],
        fr: ["Mais garde-toi d'allumer un feu sans fin :", "le feu, à lui seul, dévore tout,", "et il est si grand qu'il n'a pas d'ombre."] },
      { temp: "feu",
        ar: ["والسجائر لا تضر", "إذا لم تحترق"],
        fr: ["Et les cigarettes ne font aucun mal", "tant qu'on ne les allume pas."] },
      { temp: "tiede",
        ar: ["دعي الأجواء معتدلة", "لا إفراط ولا تفريط"],
        fr: ["Laisse le climat tempéré :", "ni trop, ni trop peu."] },
    ],
  },
  {
    id: "urid-al-kitaba",
    n: "05",
    slug: "je-veux-ecrire",
    titreAr: "أريد الكتابة",
    titreFr: "Je veux écrire",
    theme: "Liberté d'expression, autocensure",
    mise: "rature",
    statut: "publie",
    fragment: { ar: "سأكتب لأن الكلام محفوظ", fr: "J'écrirai, parce que la parole est préservée." },
    original: `أريد الكتابة لكن من السامع اردت البوح لكن غير مباح
لانك تقول ولا ينصتون لا ينصتون للفرقان فكيف ينصتون بالاذان لما تكتبه اليدان
هيهات فقد ول زمن الاقلام سلاح حارب الاقوام
وانتصر باتقان كما فعل باتمان حين أراد للانتقام
يضعون اعجابا للكلام لا لجودته بل لصاحبه ان كان ذا شان
اه كم تغيرت المعايير في زمن القوارير
وصار الانتقاد في المواضيع بدل الموضوع
كفصل لا يطبق في القانون
وتجرد الكلام من حليته الحسناء
من كلمات بليغة تقنع بلا اعتراض
الا قول زائف يثريه حشو ويتغاض
سأكتب لان الكلام محفوظ
والا فما حفظ الفرقان`,
    strophes: [
      { glose: { ar: "غير مباح", fr: "pas permis" },
        ar: ["أريد الكتابة لكن من السامع أردت البوح لكن غير مباح", "لأنك تقول ولا ينصتون لا ينصتون للفرقان فكيف ينصتون بالآذان لما تكتبه اليدان"],
        fr: ["Je veux écrire, mais qui écoute ? J'ai voulu me confier, mais ce n'est pas permis,", "car tu parles et ils n'écoutent pas : ils n'écoutent pas le Furqân, alors comment prêteraient-ils l'oreille à ce qu'écrivent deux mains ?"] },
      { glose: { ar: "زمن الأقلام", fr: "le temps des plumes" },
        ar: ["هيهات فقد ولّى زمن الأقلام سلاح حارب الأقوام", "وانتصر بإتقان كما فعل باتمان حين أراد الانتقام"],
        fr: ["Hélas ! Il est passé, le temps où la plume était une arme qui combattait les peuples", "et l'emportait avec art, comme Batman quand il voulait sa revanche."] },
      { glose: { ar: "إعجابًا", fr: "des « j'aime »" },
        ar: ["يضعون إعجابًا للكلام لا لجودته بل لصاحبه إن كان ذا شأن"],
        fr: ["Ils mettent des « j'aime » aux mots, non pour leur qualité, mais pour leur auteur, s'il est quelqu'un."] },
      { glose: { ar: "المعايير", fr: "les critères" },
        ar: ["آه كم تغيرت المعايير في زمن القوارير", "وصار الانتقاد في المواضيع بدل الموضوع", "كفصل لا يُطبّق في القانون"],
        fr: ["Ah, comme les critères ont changé au temps des flacons de verre,", "et l'on critique tout autour du sujet plutôt que le sujet,", "comme un article de loi qu'on n'applique jamais."] },
      { glose: { ar: "حليته الحسناء", fr: "sa belle parure" },
        ar: ["وتجرّد الكلام من حليته الحسناء", "من كلمات بليغة تُقنع بلا اعتراض", "إلا قول زائف يُثريه حشو ويُتغاضى"],
        fr: ["La parole s'est dépouillée de sa belle parure,", "des mots éloquents qui convainquent sans réplique,", "il ne reste qu'un discours faux, enflé de remplissage, que l'on laisse passer."] },
      { glose: { ar: "محفوظ", fr: "préservée" },
        ar: ["سأكتب لأن الكلام محفوظ", "وإلا فما حُفظ الفرقان"],
        fr: ["J'écrirai, parce que la parole est préservée,", "sinon, le Furqân n'aurait pas été préservé."] },
    ],
    notes: [
      { renvoi: "le Furqân", texte: "Al-Furqān, « le Discernement », l'un des noms du Coran." },
      { renvoi: "comme Batman", texte: "L'arabe fait rimer itqān (« l'art, la maîtrise »), Bātmān et intiqām (« la vengeance »)." },
    ],
  },
  {
    id: "sabah-al-khayr",
    n: "06",
    slug: "bonjour-mon-amour",
    titreAr: "صباح الخير يا حبيبتي",
    titreFr: "Bonjour, mon amour",
    theme: "Amour, voyage, tendresse, lumière",
    mise: "matin",
    statut: "publie",
    fragment: { ar: "كالبحر حبك / لا ينفد", fr: "Ton amour est comme la mer : il ne tarit pas." },
    original: `سأبدأ رحلتي معك
واختمها بك
فانت بداية ونهاية
كل شيء جميل
فالجمال مقترن بك
يا نعم القرين
تنيرُ الشمس..
الدنيا بأركانها
وانت تنيرين..
قلبي وأرجاؤه
كسفراء النوايا الحسنة انت..
سفيرة الحب والجمال
من دياجير الفراغ
والتيه والضياع
تنقذينني...
كالبحر حبك
لا ينفد...
فلا الجفاف ولا الطوفان ينفع
والأمواج عتاب
ما هي إلا مد وجزر
تطهر البحر من الشوائب
وتطهر حبنا من الرواسب
وكل ما يضرنا
سيطفو عل السطح
وكل زائد
سيرسو في الميناء
سنجدد حبنا
اكثر مما تجدد
الحية جلدها
حية انت
لكن ليس من الزواحف
حية انت في قلبي
بل انت كائن رقيق جميل
انت عصفور جنة
ديسم أو هرّ لطيف
يا أطول شهاب في هذا الكون
سيظل إشعاعك فيّ
مادمت حيا
ستظل روحك صامدة
كجبل انزل عليه القرآن
كثبوت الصديقين على دينهم
أشم ريحك من بعد اميال
كحجر اسود ريحك...
من ريح الجنة
بهذه الكلمات امتع سفري
فيتمتع قلمي
وأرجو اني امتعت صباحك
صباح الخير يا حبيبتي`,
    strophes: [
      { ar: ["سأبدأ رحلتي معك", "وأختمها بك", "فأنت بداية ونهاية", "كل شيء جميل", "فالجمال مقترن بك", "يا نعم القرين"],
        fr: ["Je commencerai mon voyage avec toi", "et je le finirai en toi,", "car tu es le commencement et la fin", "de toute belle chose :", "la beauté va de pair avec toi,", "ô la meilleure des compagnes."] },
      { ar: ["تُنير الشمس..", "الدنيا بأركانها", "وأنت تُنيرين..", "قلبي وأرجاءه"],
        fr: ["Le soleil éclaire…", "le monde jusque dans ses recoins,", "et toi, tu éclaires…", "mon cœur dans toute son étendue."] },
      { ar: ["كسفراء النوايا الحسنة أنت..", "سفيرة الحب والجمال", "من دياجير الفراغ", "والتيه والضياع", "تُنقذينني..."],
        fr: ["Comme les ambassadeurs de bonne volonté, toi…", "ambassadrice de l'amour et de la beauté,", "des ténèbres du vide,", "de l'errance et de la perdition,", "tu me sauves…"] },
      { mer: true,
        ar: ["كالبحر حبك", "لا ينفد...", "فلا الجفاف ولا الطوفان ينفع"],
        fr: ["Ton amour est comme la mer,", "il ne tarit pas…", "ni la sécheresse ni le déluge n'y peuvent rien."] },
      { mer: true,
        ar: ["والأمواج عتاب", "ما هي إلا مدّ وجزر", "تُطهّر البحر من الشوائب", "وتُطهّر حبنا من الرواسب", "وكل ما يضرّنا", "سيطفو على السطح", "وكل زائد", "سيرسو في الميناء"],
        fr: ["Les vagues sont des reproches,", "rien d'autre qu'un flux et un reflux", "qui lavent la mer de ses impuretés", "et lavent notre amour de ses dépôts.", "Tout ce qui nous fait du mal", "remontera à la surface,", "et tout ce qui est de trop", "jettera l'ancre au port."] },
      { ar: ["سنجدد حبنا", "أكثر مما تجدد", "الحية جلدها", "حيّة أنت", "لكن ليس من الزواحف", "حيّة أنت في قلبي", "بل أنت كائن رقيق جميل", "أنت عصفور جنة", "ديسم أو هرّ لطيف"],
        fr: ["Nous renouvellerons notre amour", "plus souvent", "que le serpent ne change de peau.", "Vivante, tu l'es,", "mais rien d'un reptile :", "vivante dans mon cœur.", "Tu es un être tendre et beau,", "un oiseau de paradis,", "un ourson, ou un chat câlin."] },
      { ar: ["يا أطول شهاب في هذا الكون", "سيظل إشعاعك فيّ", "ما دمت حيًّا"],
        fr: ["Ô la plus longue étoile filante de l'univers,", "ton éclat restera en moi", "tant que je vivrai."] },
      { ar: ["ستظل روحك صامدة", "كجبلٍ أُنزل عليه القرآن", "كثبوت الصدّيقين على دينهم"],
        fr: ["Ton âme tiendra bon,", "comme la montagne où le Coran est descendu,", "comme la constance des justes dans leur foi."] },
      { ar: ["أشمّ ريحك من بُعد أميال", "كحجرٍ أسود ريحك...", "من ريح الجنة"],
        fr: ["Je sens ton parfum à des milles,", "comme la Pierre noire, ton parfum…", "vient du paradis."] },
      { ar: ["بهذه الكلمات أُمتع سفري", "فيتمتع قلمي", "وأرجو أني أمتعت صباحك"],
        fr: ["Avec ces mots, j'enchante mon voyage,", "ma plume s'en délecte,", "et j'espère avoir enchanté ton matin."] },
      { ar: ["صباح الخير يا حبيبتي"],
        fr: ["Bonjour, mon amour."] },
    ],
    notes: [
      { renvoi: "Vivante, tu l'es", texte: "En arabe, ḥayya signifie à la fois « serpent » et « vivante » : le poème passe d'un sens à l'autre." },
      { renvoi: "comme la Pierre noire", texte: "Selon la tradition, la Pierre noire de la Kaaba est descendue du paradis." },
    ],
  },
  {
    id: "p07",
    n: "07",
    slug: "ton-message-etait-court",
    titreAr: "كانت رسالتك قصيرة",
    titreFr: "Ton message était court",
    theme: "Amour, lecture, répétition",
    mise: "repetition",
    echo: "قرأتها",
    statut: "publie",
    fragment: { ar: "قرأتها بكل اللغات / قرأتها بكل حواسي", fr: "Je l'ai lu dans toutes les langues, avec tous mes sens." },
    original: `كانت رسالتك قصيرة
لكن كانت أطول رسالة
قرأتها في حياتي
لم أعد كم مرة قرأتها
قرأتها بكل الطرق
قرأتها بصوتك
وأنت تنطقين
كل حرف فيها
قرأتها بأصابعك وانت
تكتبين كل حرف فيها
قرأتها بكل اللغات
قرأتها بكل حواسي
قرأتها بقلبي
فقد عجزت عيني
عن قراءة كلامك الجميل
قرأتها حتى حفظتها
و تراوحت على المحادثة كثيرا
ابتسم فقط لرؤية اسمك
فما بالك برسالة منك`,
    strophes: [
      { ar: ["كانت رسالتك قصيرة", "لكن كانت أطول رسالة", "قرأتها في حياتي"],
        fr: ["Ton message était court,", "et pourtant c'est le plus long message", "que j'aie lu de ma vie."] },
      { ar: ["لم أعُدّ كم مرة قرأتها", "قرأتها بكل الطرق"],
        fr: ["Je n'ai pas compté combien de fois je l'ai lu,", "je l'ai lu de toutes les manières."] },
      { echo: true,
        ar: ["قرأتها بصوتك", "وأنتِ تنطقين", "كل حرف فيها"],
        fr: ["Je l'ai lu avec ta voix,", "toi prononçant", "chacune de ses lettres."] },
      { ar: ["قرأتها بأصابعك وأنتِ", "تكتبين كل حرف فيها"],
        fr: ["Je l'ai lu avec tes doigts,", "toi écrivant chacune de ses lettres."] },
      { echo: true,
        ar: ["قرأتها بكل اللغات", "قرأتها بكل حواسي", "قرأتها بقلبي"],
        fr: ["Je l'ai lu dans toutes les langues,", "je l'ai lu avec tous mes sens,", "je l'ai lu avec mon cœur,"] },
      { ar: ["فقد عجزت عيني", "عن قراءة كلامك الجميل"],
        fr: ["car mes yeux n'ont pas suffi", "à lire tes mots si beaux."] },
      { ar: ["قرأتها حتى حفظتها", "وتراوحت على المحادثة كثيرًا"],
        fr: ["Je l'ai lu jusqu'à le savoir par cœur,", "je suis revenu tant de fois à notre conversation."] },
      { echo: true,
        ar: ["أبتسم فقط لرؤية اسمك", "فما بالك برسالة منك"],
        fr: ["Je souris rien qu'à voir ton nom :", "alors, un message de toi…"] },
    ],
  },
  {
    id: "p08",
    n: "08",
    slug: "annulez-ma-nationalite",
    titreAr: "ألغوا جنسيتي",
    titreFr: "Annulez ma nationalité",
    theme: "Pays, liberté, colère",
    mise: "tension",
    statut: "publie",
    fragment: { ar: "خُلقت حرًّا وسأظل", fr: "Je suis né libre et je le resterai." },
    original: `ألغوا جنسيتي
في وطن اتعب نفسيتي
في وطني ابحث عن وطنيتي
ابحث عن سبب يجعلني
لا ألغي جنسيتي
الحياء شعبة من الايمان
وفي وطني قلته شعبة من النظام
فتبا للنظام وكبيركم
وتبا لكهنة المعبد
وحارس السجن العظيم
خلقت حرا وسأظل
حتى يأخذ المولى أمانته
الفقراء الفقر يريدونه
لانهم صاروا دونه
ألغوا النظام والجمهورية
سنعيش في الكهف
عيش الكرماء
نموت نموت لحيا النظام
فتبا له حتى موت العظام
يسقط النظام ويسقط العظماء
حتى يعود الشعب حرا
يتنفس الهواء`,
    strophes: [
      { temp: "tiede",
        ar: ["ألغوا جنسيتي", "في وطن أتعب نفسيتي"],
        fr: ["Annulez ma nationalité,", "dans un pays qui m'a épuisé l'âme."] },
      { temp: "froid",
        ar: ["في وطني أبحث عن وطنيتي", "أبحث عن سبب يجعلني", "لا ألغي جنسيتي"],
        fr: ["Dans mon pays, je cherche mon patriotisme,", "je cherche une raison", "de ne pas renoncer à ma nationalité."] },
      { temp: "froid",
        ar: ["الحياء شعبة من الإيمان", "وفي وطني قِلّته شعبة من النظام"],
        fr: ["La pudeur est une branche de la foi ;", "dans mon pays, son manque est une branche du régime."] },
      { temp: "feu",
        ar: ["فتبًّا للنظام وكبيركم", "وتبًّا لكهنة المعبد", "وحارس السجن العظيم"],
        fr: ["Maudits soient le régime et votre grand maître,", "maudits les prêtres du temple", "et le grand gardien de la prison."] },
      { temp: "tiede",
        ar: ["خُلقت حرًّا وسأظل", "حتى يأخذ المولى أمانته"],
        fr: ["Je suis né libre et je le resterai", "jusqu'à ce que le Seigneur reprenne ce qu'Il m'a confié."] },
      { temp: "froid",
        ar: ["الفقراء الفقر يريدونه", "لأنهم صاروا دونه"],
        fr: ["Les pauvres veulent la pauvreté,", "car ils sont tombés plus bas qu'elle."] },
      { temp: "feu",
        ar: ["ألغوا النظام والجمهورية", "سنعيش في الكهف", "عيش الكرماء"],
        fr: ["Abolissez le régime et la république :", "nous vivrons dans la caverne", "une vie digne."] },
      { temp: "feu",
        ar: ["نموت نموت ليحيا النظام", "فتبًّا له حتى موت العظام"],
        fr: ["« Nous mourrons, nous mourrons, pour que vive le régime » :", "maudit soit-il, jusqu'à ce que meurent les os."] },
      { temp: "tiede",
        ar: ["يسقط النظام ويسقط العظماء", "حتى يعود الشعب حرًّا", "يتنفس الهواء"],
        fr: ["Que tombe le régime, que tombent les grands,", "jusqu'à ce que le peuple redevienne libre", "et respire l'air."] },
    ],
    notes: [
      { renvoi: "La pudeur est une branche de la foi", texte: "Reprise d'un hadith connu : « الحياء شعبة من الإيمان »." },
      { renvoi: "votre grand maître", texte: "Kabīrukum : le mot rappelle le Coran, où Pharaon accuse les magiciens d'obéir à « leur grand maître »." },
      { renvoi: "nous vivrons dans la caverne", texte: "Écho possible des Gens de la Caverne (sourate 18), qui s'y réfugient pour rester libres." },
      { renvoi: "« Nous mourrons, nous mourrons, pour que vive le régime »", texte: "Détournement de l'hymne national tunisien : « نموت نموت ويحيا الوطن », « nous mourrons, nous mourrons, et que vive la patrie »." },
    ],
  },
  {
    id: "p09",
    n: "09",
    slug: "les-tentes-ont-eteint-leurs-feux",
    titreAr: "أطفأت الخيام نيرانها",
    titreFr: "Les tentes ont éteint leurs feux",
    theme: "Absence, regard, séparation",
    mise: "fenetre",
    statut: "publie",
    fragment: { ar: "وفي المرآة بالكاد أراني", fr: "Dans le miroir, je me vois à peine." },
    original: `أطفأت الخيام نيرانها
وأطفأت لقلبي شرارته
لفترة لم أعد أرى غيرها
وفي المرآة بالكاد أراني
لا أرى الأنا ولا غيره
ولا أراك وان كنت أمامي
ولا أراك حتى في طريقي
ولا أراك تعاتبينني
ولا تراني أشتاق لك
ولا أراني أجبر خاطرك
ولا أراني أمضي سبيلي
لا أراك مهجتي
ولا اراك ولن أراك
لن اراك ولا قطتي
لن أراك حصتي
لن أراك ورؤيتك تتعبني
لن أراك بجانبي
لن أراك والموت تأخذني`,
    strophes: [
      { ar: ["أطفأت الخيام نيرانها", "وأطفأت لقلبي شرارته"],
        fr: ["Les tentes ont éteint leurs feux,", "et ont éteint l'étincelle de mon cœur."] },
      { ar: ["لفترة لم أعد أرى غيرها", "وفي المرآة بالكاد أراني", "لا أرى الأنا ولا غيره"],
        fr: ["Un temps, je n'ai plus rien vu d'autre qu'elle ;", "dans le miroir, je me vois à peine,", "je ne vois ni le moi ni rien d'autre."] },
      { ar: ["ولا أراكِ وإن كنتِ أمامي", "ولا أراكِ حتى في طريقي", "ولا أراكِ تعاتبينني"],
        fr: ["Et je ne te vois pas, même devant moi,", "je ne te vois pas, même sur mon chemin,", "je ne te vois pas me faire des reproches,"] },
      { ar: ["ولا تراني أشتاق لكِ", "ولا أراني أجبر خاطركِ", "ولا أراني أمضي سبيلي"],
        fr: ["et tu ne me vois pas me languir de toi,", "je ne me vois pas te consoler,", "je ne me vois pas suivre mon chemin."] },
      { ar: ["لا أراكِ مهجتي", "ولا أراكِ ولن أراكِ"],
        fr: ["Je ne te vois pas, mon âme,", "je ne te vois pas et ne te verrai plus."] },
      { ar: ["لن أراكِ ولا قطتي", "لن أراكِ حصتي", "لن أراكِ ورؤيتكِ تتعبني"],
        fr: ["Je ne te verrai plus, ni toi ni mon chaton,", "je ne te verrai plus, toi, ma part,", "je ne te verrai plus, et te voir m'épuise."] },
      { ar: ["لن أراكِ بجانبي", "لن أراكِ والموت تأخذني"],
        fr: ["Je ne te verrai plus à mes côtés,", "je ne te verrai plus quand la mort m'emportera."] },
    ],
  },
  {
    id: "p10",
    n: "10",
    slug: "a-un-certain-age",
    titreAr: "في مرحلة من العمر",
    titreFr: "À un certain âge",
    theme: "Existence, mort, choix",
    mise: "scenario",
    statut: "publie",
    fragment: { ar: "كحصة تلفزية / أنتهي بتغيير القناة", fr: "Comme une émission de télévision, je prends fin quand on change de chaîne." },
    original: `وفي مرحلة من العمر
تستوعب حقيقة الحياة
وتتسائل أحقا تستحق؟
أحقا تستحق هذا العناء؟
أو علي تشييد البناء؟
وأنا عابر وما من فناء
كحصة تلفزية
انتهي بتغيير القناة
وكما في النهر تعبر المياه
بلا ذخيرة لا جدوى من السلاح
والمهاجر يحجز فندقا
لا يشتري الهواء
كذلك لا تستحق الحياة
هي زائفة....
ونحن زائفون وزائلون
نون،  والموت لا تنتظرون
لا ينفع الحداد
لا تخيف الا من هو
ليس على استعداد
أبيض أو أسود
لا وجود للحياد`,
    strophes: [
      { ar: ["وفي مرحلة من العمر", "تستوعب حقيقة الحياة", "وتتساءل أحقًّا تستحق؟"],
        fr: ["Et à un certain âge,", "on saisit la vérité de la vie,", "et on se demande : en vaut-elle vraiment la peine ?"] },
      { ar: ["أحقًّا تستحق هذا العناء؟", "أو عليّ تشييد البناء؟", "وأنا عابر وما من فناء"],
        fr: ["Vaut-elle vraiment toute cette peine ?", "Dois-je vraiment élever l'édifice,", "moi qui ne fais que passer, sans même une cour ?"] },
      { ar: ["كحصة تلفزية", "أنتهي بتغيير القناة", "وكما في النهر تعبر المياه"],
        fr: ["Comme une émission de télévision,", "je prends fin quand on change de chaîne,", "comme l'eau qui passe dans le fleuve."] },
      { ar: ["بلا ذخيرة لا جدوى من السلاح", "والمهاجر يحجز فندقًا", "لا يشتري الهواء", "كذلك لا تستحق الحياة"],
        fr: ["Sans munitions, l'arme ne sert à rien ;", "l'émigré réserve un hôtel,", "il n'achète pas l'air :", "de même, la vie n'en vaut pas la peine."] },
      { ar: ["هي زائفة....", "ونحن زائفون وزائلون", "نون، والموت لا تنتظرون"],
        fr: ["Elle est fausse…", "et nous sommes faux, et nous passerons.", "Noun. Et la mort, vous ne l'attendez pas."] },
      { ar: ["لا ينفع الحداد", "لا تخيف إلا من هو", "ليس على استعداد", "أبيض أو أسود", "لا وجود للحياد"],
        fr: ["Le deuil ne sert à rien ;", "elle n'effraie que celui", "qui n'est pas prêt.", "Blanc ou noir :", "il n'y a pas de neutralité."] },
    ],
  },
  {
    id: "p11",
    n: "11",
    slug: "mon-frere",
    titreAr: "أخي",
    titreFr: "Mon frère",
    theme: "Fraternité, injustice, fierté",
    mise: "matin",
    statut: "publie",
    fragment: { ar: "ربما أغلق عليك بابًا / لكنك فعلت صوابًا", fr: "Peut-être a-t-on fermé une porte sur toi, mais tu as bien agi." },
    original: `الشباب في الأوطان حضورهم
و في وطني مساجين هم
أو به يهددونهم
مظالم ما بمجرمين هم
وأخي عزيزٌ عليهم
كلما زاد حزني عليه
زاد فخري به
على عتقه وضع كل شيء
وأخي ليس بواشٍ
ستخرج يوما
وسترى ان رجولتك
لا يستحقونها
ربما أغلق عليك بابًا
لكنك فعلت صوابًا
تهمتك عرفتها
قبل موعدها
ثقة في الأصدقاء
تبا لهم وللقضاء
وللناس جمعاء
سألعن أي شيء
حتى يعود كل شيء`,
    strophes: [
      { ar: ["الشباب في الأوطان حضورهم", "وفي وطني مساجين هم", "أو به يهددونهم", "مظالم ما بمجرمين هم"],
        fr: ["Ailleurs, la jeunesse est présente dans son pays ;", "dans le mien, les jeunes sont prisonniers,", "ou menacés de l'être :", "des opprimés, pas des criminels."] },
      { ar: ["وأخي عزيزٌ عليهم", "كلما زاد حزني عليه", "زاد فخري به"],
        fr: ["Et mon frère, ils y tiennent beaucoup :", "plus ma peine pour lui grandit,", "plus je suis fier de lui."] },
      { ar: ["على عاتقه وضع كل شيء", "وأخي ليس بواشٍ"],
        fr: ["Il a tout porté sur ses épaules,", "et mon frère n'est pas un délateur."] },
      { ar: ["ستخرج يومًا", "وسترى أن رجولتك", "لا يستحقونها"],
        fr: ["Tu sortiras un jour,", "et tu verras que ton courage d'homme,", "ils ne le méritent pas."] },
      { ar: ["ربما أغلق عليك بابًا", "لكنك فعلت صوابًا"],
        fr: ["Peut-être a-t-on fermé une porte sur toi,", "mais tu as bien agi."] },
      { ar: ["تهمتك عرفتها", "قبل موعدها", "ثقة في الأصدقاء"],
        fr: ["Ton chef d'accusation, je le connaissais", "avant même son heure :", "avoir fait confiance à tes amis."] },
      { ar: ["تبًّا لهم وللقضاء", "وللناس جمعاء"],
        fr: ["Maudits soient-ils, maudite la justice,", "et maudits tous les autres."] },
      { ar: ["سألعن أي شيء", "حتى يعود كل شيء"],
        fr: ["Je maudirai n'importe quoi", "jusqu'à ce que tout revienne."] },
    ],
  },
  {
    id: "p12",
    n: "12",
    slug: "ceux-qui-ecoutent-ceux-qui-lisent",
    titreAr: "بين المستمعين والقراء",
    titreFr: "Ceux qui écoutent, ceux qui lisent",
    theme: "Poésie, chanson, langue",
    mise: "tension",
    statut: "publie",
    fragment: { ar: "وبين الباحثين عن المعاجم في الرفوف", fr: "et ceux qui cherchent les dictionnaires sur les étagères" },
    original: `والالحان تفقد بلاغة الكلمات
والشعر يفقد وقاره في الغناء
وشتان بين المستمعين والقراء
فرق شاسع كالفضاء
بين المستمتعين بتفاهة العبارات
تخرج اسوء نسخة للغات
وبين الباحثين عن المعاجم في الرفوف
ويحاولون الخروج عن المالوف`,
    strophes: [
      { temp: "tiede",
        ar: ["والألحان تفقد بلاغة الكلمات", "والشعر يفقد وقاره في الغناء"],
        fr: ["Et les mélodies font perdre aux mots leur éloquence,", "et la poésie perd sa dignité dans la chanson."] },
      { temp: "froid",
        ar: ["وشتان بين المستمعين والقراء", "فرق شاسع كالفضاء"],
        fr: ["Quel écart entre ceux qui écoutent et ceux qui lisent :", "une distance immense, comme l'espace,"] },
      { temp: "froid",
        ar: ["بين المستمتعين بتفاهة العبارات", "تخرج أسوأ نسخة للغات"],
        fr: ["entre ceux qui se délectent de phrases creuses,", "d'où sort la pire version des langues,"] },
      { temp: "tiede",
        ar: ["وبين الباحثين عن المعاجم في الرفوف", "ويحاولون الخروج عن المألوف"],
        fr: ["et ceux qui cherchent les dictionnaires sur les étagères", "et tentent de sortir de l'ordinaire."] },
    ],
  },
  {
    id: "p13",
    n: "13",
    slug: "un-inconnu-peut-etre",
    titreAr: "مجهول ربما",
    titreFr: "Un inconnu, peut-être",
    theme: "Rupture, reproche, oubli",
    mise: "rature",
    statut: "publie",
    fragment: { ar: "ومحوت ذاكرة وانطلقت بدونك", fr: "J'ai effacé une mémoire et je suis parti sans toi." },
    original: `مجهول ربما
وصمت ابدي دوما
وضوضاء تسكنني كلما
اشعلت سيجارتي ليلا
تلومني علام...؟
اوجدتني افضل حالا؟
ام انك اعرتني يوما قلم
اخاطبك فقلي لما؟
ام انك تجيب مكاني فلماذا
دعك... واترك مكانك
اليك عني... وبالله عليك قلي
اهاتفتك يوما فلم تزرني
ام انني احتجت لك
فظهرك ادرت
كفاك لعبا...
لم نعد اطفالا
واكرم لحيتك
وكن رجلا...
اتذكر اياما خلت... ؟
لانني نسيت يوما قضيته معك
ومحوت ذاكرة وانطلقت بدونك`,
    strophes: [
      { glose: { ar: "ضوضاء", fr: "vacarme" },
        ar: ["مجهول ربما", "وصمت أبدي دومًا", "وضوضاء تسكنني كلما", "أشعلت سيجارتي ليلًا"],
        fr: ["Un inconnu, peut-être,", "un silence éternel, toujours,", "et un vacarme qui m'habite chaque fois", "que j'allume ma cigarette, la nuit."] },
      { glose: { ar: "علام", fr: "de quoi" },
        ar: ["تلومني علام...؟", "أوجدتني أفضل حالًا؟", "أم أنك أعرتني يومًا قلمًا", "أخاطبك فقُل لي لِمَ؟"],
        fr: ["Tu me reproches quoi… ?", "M'as-tu trouvé en meilleur état ?", "Ou m'as-tu un jour prêté une plume ?", "Je te parle : dis-moi pourquoi ?"] },
      { glose: { ar: "مكانك", fr: "ta place" },
        ar: ["أم أنك تجيب مكاني فلماذا", "دعك... واترك مكانك", "إليك عني... وبالله عليك قُل لي"],
        fr: ["Ou bien réponds-tu à ma place ? Alors pourquoi…", "laisse… et quitte ta place.", "Éloigne-toi de moi… et, par Dieu, dis-moi :"] },
      { glose: { ar: "ظهرك", fr: "ton dos" },
        ar: ["أهاتفتك يومًا فلم تزرني", "أم أنني احتجت لك", "فظهرك أدرت"],
        fr: ["t'ai-je un jour appelé sans que tu viennes me voir ?", "ou ai-je eu besoin de toi", "pour que tu me tournes le dos ?"] },
      { glose: { ar: "أطفالًا", fr: "des enfants" },
        ar: ["كفاك لعبًا...", "لم نعد أطفالًا", "وأكرم لحيتك", "وكن رجلًا..."],
        fr: ["Assez joué…", "nous ne sommes plus des enfants.", "Fais honneur à ta barbe,", "sois un homme…"] },
      { glose: { ar: "محوت", fr: "effacé" },
        ar: ["أتذكر أيامًا خلت... ؟", "لأنني نسيت يومًا قضيته معك", "ومحوت ذاكرة وانطلقت بدونك"],
        fr: ["Te souviens-tu des jours passés… ?", "Moi, j'ai oublié chaque jour passé avec toi,", "j'ai effacé une mémoire et je suis parti sans toi."] },
    ],
  },
];

export const publies = poemes.filter((p) => p.statut === "publie");

/** Le texte arabe corrigé, d'un seul tenant (strophes séparées par une ligne vide). */
export const texteCorrige = (p: Poeme) => p.strophes.map((s) => s.ar.join("\n")).join("\n\n");
/** La traduction française, d'un seul tenant. */
export const traduction = (p: Poeme) => p.strophes.map((s) => s.fr.join("\n")).join("\n\n");
