/* scas.be prototype: taalkeuze, routing, zelfscan, tijdlijn, formulier */
(() => {
  'use strict';

  /* ---------------------------------------------------------- vertalingen: Nederlands, Engels, Frans
     Elke regel is [Nederlandse tekst, Engelse tekst, Franse tekst].
     - Vaste tekst in de pagina wordt vervangen als de Nederlandse tekst hier exact in staat
       (zelfde spelling, leestekens en opmaak; zachte koppeltekens tellen niet mee).
     - Tekst die de script zelf opbouwt gaat via vertaal(); {0}, {1} enz. worden ingevuld met de extra argumenten. */
  const VERTALINGEN = [
    ["Gekopieerd", "Copied", "Copié"],
    ["Geselecteerd", "Selected", "Sélectionné"],
    ["Voorbeeldwaarde", "Example value", "Valeur indicative"],
    ["{0}: {1} procent", "{0}: {1} percent", "{0} : {1} pour cent"],
    ["H{0}", "Cl. {0}", "Ch. {0}"],
    ["Context", "Context", "Contexte"],
    ["Leiderschap", "Leadership", "Leadership"],
    ["Planning", "Planning", "Planification"],
    ["Ondersteuning", "Support", "Soutien"],
    ["Uitvoering", "Operation", "Réalisation"],
    ["Evaluatie", "Evaluation", "Évaluation"],
    ["Verbetering", "Improvement", "Amélioration"],
    ["Context van de organisatie", "Context of the organisation", "Contexte de l’organisme"],
    ["Evaluatie van de prestaties", "Performance evaluation", "Évaluation des performances"],
    ["De interne en externe factoren en de eisen van belanghebbenden die uw {thema} beïnvloeden, zijn in kaart gebracht.", "The internal and external issues and the requirements of interested parties that affect {thema} have been mapped.", "Les enjeux internes et externes ainsi que les exigences des parties intéressées qui influencent {thema} ont été identifiés."],
    ["De reikwijdte van uw {systeem} en de processen die erbij horen, zijn vastgelegd.", "The scope of {systeem} and the related processes have been documented.", "La portée de {systeem} et les processus associés sont documentés."],
    ["De directie draagt het {beleid} zichtbaar uit en stelt de nodige middelen ter beschikking.", "Top management visibly supports {beleid} and provides the necessary resources.", "La direction soutient visiblement {beleid} et met à disposition les ressources nécessaires."],
    ["Rollen, verantwoordelijkheden en bevoegdheden binnen het systeem zijn toegewezen en gekend.", "Roles, responsibilities and authorities within the system are assigned and known.", "Les rôles, responsabilités et autorités au sein du système sont attribués et connus."],
    ["{risico} zijn beoordeeld, met acties die worden opgevolgd.", "{risico} have been assessed, with follow-up actions.", "{risico} ont été évalués, avec des actions de suivi."],
    ["Er zijn meetbare {doelen}, elk met een plan, een verantwoordelijke en een deadline.", "There are measurable {doelen}, each with a plan, an owner and a deadline.", "Il existe des {doelen} mesurables, chacun avec un plan, un responsable et une échéance."],
    ["Medewerkers zijn competent, kennen hun bijdrage aan {thema} en opleidingen worden geregistreerd.", "Employees are competent, know their contribution to {thema} and training is recorded.", "Les collaborateurs sont compétents, connaissent leur contribution à {thema} et les formations sont enregistrées."],
    ["Documenten en registraties zijn actueel, beheerst en vindbaar, zonder overbodige procedures.", "Documents and records are up to date, controlled and easy to find, without unnecessary procedures.", "Les documents et enregistrements sont à jour, maîtrisés et faciles à retrouver, sans procédures superflues."],
    ["De kernprocessen verlopen volgens vaste afspraken, ook bij uitbestede activiteiten en leveranciers.", "The core processes run according to fixed agreements, including for outsourced activities and suppliers.", "Les processus clés se déroulent selon des modalités fixes, y compris pour les activités sous-traitées et les fournisseurs."],
    ["Wijzigingen worden gepland doorgevoerd en hun impact wordt vooraf beoordeeld.", "Changes are implemented in a planned way and their impact is assessed in advance.", "Les modifications sont mises en œuvre de manière planifiée et leur impact est évalué au préalable."],
    ["KPI's worden gemeten, geanalyseerd en besproken op het juiste niveau.", "KPIs are measured, analysed and discussed at the right level.", "Les KPI sont mesurés, analysés et discutés au bon niveau."],
    ["Er is een intern auditprogramma dat wordt uitgevoerd, en een jaarlijkse directiebeoordeling met opvolging.", "An internal audit programme is carried out, and an annual management review is held with follow-up.", "Un programme d’audits internes est mis en œuvre, ainsi qu’une revue de direction annuelle avec suivi."],
    ["Afwijkingen en klachten worden geregistreerd, met oorzaakanalyse en corrigerende maatregelen.", "Nonconformities and complaints are recorded, with root cause analysis and corrective actions.", "Les écarts et les réclamations sont enregistrés, avec une analyse des causes et des actions correctives."],
    ["Verbeteracties worden centraal opgevolgd tot ze aantoonbaar effectief zijn afgesloten.", "Improvement actions are tracked centrally until they are demonstrably effective and closed.", "Les actions d’amélioration sont suivies de manière centralisée jusqu’à leur clôture, dont l’efficacité est démontrée."],
    ["Breng context en belanghebbenden in kaart en leg reikwijdte en processen vast, bijvoorbeeld in een contextmatrix en een procesmodel.", "Map the context and the interested parties, and document the scope and processes, for example in a context matrix and a process model.", "Cartographiez le contexte et les parties intéressées, et documentez le périmètre et les processus, par exemple dans une matrice de contexte et un modèle de processus."],
    ["Laat de directie het beleid formeel bekrachtigen en wijs rollen en verantwoordelijkheden expliciet toe.", "Have top management formally approve the policy and explicitly assign roles and responsibilities.", "Faites approuver formellement la politique par la direction et attribuez explicitement les rôles et responsabilités."],
    ["Werk een risicoanalyse met actieplan uit en vertaal het beleid naar meetbare doelstellingen.", "Draw up a risk analysis with an action plan, and translate the policy into measurable objectives.", "Établissez une analyse des risques avec un plan d’actions et traduisez la politique en objectifs mesurables."],
    ["Breng competenties en opleidingen in kaart en zet een eenvoudig, beheerst documentbeheer op.", "Map competences and training, and set up simple, controlled document management.", "Recensez les compétences et les formations, et mettez en place une gestion documentaire simple et maîtrisée."],
    ["Beschrijf de kernprocessen beknopt, bijvoorbeeld in een procesflow met narratives, en beheers wijzigingen en leveranciers.", "Describe the core processes concisely, for example in a process flow with narratives, and control changes and suppliers.", "Décrivez les processus clés de façon concise, par exemple dans un logigramme avec des descriptions, et maîtrisez les modifications et les fournisseurs."],
    ["Stel een driejarig auditprogramma op, meet een beperkte set KPI's en plan de directiebeoordeling.", "Set up a three-year audit programme, measure a limited set of KPIs and plan the management review.", "Établissez un programme d’audits sur trois ans, mesurez un nombre limité de KPI et planifiez la revue de direction."],
    ["Registreer afwijkingen centraal en volg corrigerende maatregelen op tot ze effectief zijn afgesloten.", "Record nonconformities centrally and follow up corrective actions until they are effectively closed.", "Enregistrez les écarts de façon centralisée et suivez les actions correctives jusqu’à leur clôture effective."],
    ["Kwaliteit", "Quality", "Qualité"],
    ["Milieu", "Environment", "Environnement"],
    ["Informatieveiligheid", "Information security", "Sécurité de l’information"],
    ["Energie", "Energy", "Énergie"],
    ["kwaliteit", "your quality", "votre qualité"],
    ["milieuprestaties", "your environmental performance", "vos performances environnementales"],
    ["informatieveiligheid", "your information security", "votre sécurité de l’information"],
    ["veiligheid en gezondheid", "your health and safety", "votre santé et sécurité au travail"],
    ["energieprestaties", "your energy performance", "vos performances énergétiques"],
    ["kwaliteitsmanagementsysteem", "your quality management system", "votre système de management de la qualité"],
    ["milieumanagementsysteem", "your environmental management system", "votre système de management environnemental"],
    ["managementsysteem voor informatieveiligheid", "your information security management system", "votre système de management de la sécurité de l’information"],
    ["managementsysteem voor veiligheid en gezondheid", "your health and safety management system", "votre système de management de la santé et de la sécurité au travail"],
    ["energiemanagementsysteem", "your energy management system", "votre système de management de l’énergie"],
    ["kwaliteitsbeleid", "the quality policy", "la politique qualité"],
    ["milieubeleid", "the environmental policy", "la politique environnementale"],
    ["informatieveiligheidsbeleid", "the information security policy", "la politique de sécurité de l’information"],
    ["veiligheidsbeleid", "the health and safety policy", "la politique de santé et de sécurité au travail"],
    ["energiebeleid", "the energy policy", "la politique énergétique"],
    ["kwaliteitsdoelstellingen", "quality objectives", "objectifs qualité"],
    ["milieudoelstellingen", "environmental objectives", "objectifs environnementaux"],
    ["doelstellingen voor informatieveiligheid", "information security objectives", "objectifs de sécurité de l’information"],
    ["veiligheidsdoelstellingen", "health and safety objectives", "objectifs de santé et de sécurité au travail"],
    ["energiedoelstellingen", "energy objectives", "objectifs énergétiques"],
    ["Risico's en kansen voor uw kwaliteit", "Risks and opportunities for your quality", "Les risques et opportunités pour votre qualité"],
    ["Milieuaspecten, risico's en kansen", "Environmental aspects, risks and opportunities", "Aspects environnementaux, risques et opportunités"],
    ["Informatieveiligheidsrisico's", "Information security risks", "Les risques de sécurité de l’information"],
    ["Gevaren, risico's en kansen", "Hazards, risks and opportunities", "Dangers, risques et opportunités"],
    ["Het significante energieverbruik en de bijhorende risico's", "The significant energy use and the related risks", "La consommation énergétique significative et les risques associés"],
    ["Nee", "No", "Non"],
    ["Deels", "Partly", "Partiellement"],
    ["Grotendeels", "Largely", "En grande partie"],
    ["Ja, aantoonbaar", "Yes, demonstrable", "Oui, démontrable"],
    ["Startfase", "Starting phase", "Phase de démarrage"],
    ["In opbouw", "Under development", "En construction"],
    ["Bijna certificeerbaar", "Nearly certifiable", "Presque certifiable"],
    ["Volwassen", "Mature", "Avancé"],
    ["De basis van een managementsysteem ontbreekt nog grotendeels. Een nulmeting en een realistisch implementatieplan geven richting.", "The basis of a management system is still largely missing. A baseline measurement and a realistic implementation plan provide direction.", "Les bases d’un système de management font encore largement défaut. Un état des lieux et un plan de mise en œuvre réaliste donnent une direction."],
    ["De fundamenten staan. Een GAP-analyse toont welke stappen nodig zijn op weg naar certificering.", "The foundations are in place. A gap analysis shows which steps are needed on the way to certification.", "Les fondations sont en place. Une analyse des écarts montre les étapes nécessaires pour aboutir à la certification."],
    ["Uw systeem werkt. Gerichte acties op de zwakkere hoofdstukken maken het klaar voor de certificatie-audit.", "Your system works. Targeted actions on the weaker chapters prepare it for the certification audit.", "Votre système fonctionne. Des actions ciblées sur les chapitres les plus faibles le préparent à l’audit de certification."],
    ["Uw systeem staat stevig. Een onafhankelijke interne audit houdt het scherp en brengt verbeterkansen aan het licht.", "Your system is solid. An independent internal audit keeps it sharp and reveals opportunities for improvement.", "Votre système est solide. Un audit interne indépendant le maintient à un bon niveau et met en évidence des pistes d’amélioration."],
    ["{0} van {1} vragen beantwoord", "{0} of {1} questions answered", "{0} sur {1} questions répondues"],
    ["Uw profiel tot nu toe. Onbeantwoorde vragen tellen als nul.", "Your profile so far. Unanswered questions count as zero.", "Votre profil à ce stade. Les questions sans réponse comptent pour zéro."],
    ["Uw profiel voor {0}.", "Your profile for {0}.", "Votre profil pour {0}."],
    ["Laat uw systeem onafhankelijk toetsen met een interne audit, zodat het scherp blijft.", "Have your system independently tested through an internal audit, so that it stays sharp.", "Faites évaluer votre système de manière indépendante par un audit interne, afin qu’il reste performant."],
    ["Resultaat zelfscan {0}: {1} % ({2}).", "Self-scan result {0}: {1} % ({2}).", "Résultat de l’autoscan {0} : {1} % ({2})."],
    ["Score per hoofdstuk: {0}.", "Score per chapter: {0}.", "Score par chapitre : {0}."],
    ["Zwakste hoofdstukken: {0}.", "Weakest chapters: {0}.", "Chapitres les plus faibles : {0}."],
    ["en", "and", "et"],
    ["Ik bespreek dit resultaat graag.", "I would like to discuss this result.", "J’aimerais discuter de ce résultat."],
    ["Kans", "Likelihood", "Probabilité"],
    ["Impact", "Impact", "Impact"],
    ["{0}, {1}: kans {2}, impact {3}, score {4}, {5}", "{0}, {1}: likelihood {2}, impact {3}, score {4}, {5}", "{0}, {1} : probabilité {2}, impact {3}, score {4}, {5}"],
    ["{0} · {1} ({2})", "{0} · {1} ({2})", "{0} · {1} ({2})"],
    ["{0} · {1}", "{0} · {1}", "{0} · {1}"],
    ["{0} ({1})", "{0} ({1})", "{0} ({1})"],
    ["Kans {0} × impact {1}", "Likelihood {0} × impact {1}", "Probabilité {0} × impact {1}"],
    ["Kader: {0}", "Framework: {0}", "Cadre : {0}"],
    ["Laag", "Low", "Faible"],
    ["Middel", "Medium", "Moyen"],
    ["Hoog", "High", "Élevé"],
    ["Kritiek", "Critical", "Critique"],
    ["Phishing leidt tot een datalek", "Phishing leads to a data breach", "Le hameçonnage entraîne une fuite de données"],
    ["Uitval van een kritieke ICT-leverancier", "Failure of a critical ICT supplier", "Défaillance d’un fournisseur TIC critique"],
    ["Arbeidsongeval bij een onderaannemer", "Workplace accident at a subcontractor", "Accident du travail chez un sous-traitant"],
    ["Incident niet binnen 24 uur gemeld", "Incident not reported within 24 hours", "Incident non signalé dans les 24 heures"],
    ["Verouderde risicoanalyse welzijn", "Outdated wellbeing risk analysis", "Analyse des risques bien-être obsolète"],
    ["Verwerking zonder geldige rechtsgrond", "Processing without a valid legal basis", "Traitement sans base juridique valable"],
    ["Bewustmaking, meerfactorauthenticatie en een datalekprocedure", "Awareness training, multi-factor authentication and a data breach procedure", "Sensibilisation, authentification multifactorielle et procédure de fuite de données"],
    ["Contractuele afspraken, exitstrategie en continuïteitsplan", "Contractual agreements, exit strategy and continuity plan", "Accords contractuels, stratégie de sortie et plan de continuité"],
    ["Onthaal, VCA-eisen en werkvergunningen", "Induction, VCA requirements and work permits", "Accueil, exigences VCA et permis de travail"],
    ["Meldprocedure en een jaarlijkse oefening", "Reporting procedure and an annual exercise", "Procédure de signalement et exercice annuel"],
    ["Jaarlijkse herziening via het jaaractieplan", "Annual review through the yearly action plan", "Révision annuelle via le plan d’actions annuel"],
    ["Verwerkingsregister actualiseren", "Update the processing register", "Mettre à jour le registre des traitements"],
    ["GDPR, NIS2", "GDPR, NIS2", "RGPD, NIS2"],
    ["DORA, NIS2", "DORA, NIS2", "DORA, NIS2"],
    ["Welzijnswet, VCA**", "Wellbeing Act, VCA**", "Loi bien-être, VCA**"],
    ["NIS2", "NIS2", "NIS2"],
    ["Welzijnswet", "Wellbeing Act", "Loi bien-être"],
    ["GDPR", "GDPR", "RGPD"],
    ["{0} van de {1} wetten en normen is relevant voor uw situatie.", "{0} of the {1} laws and standards is relevant to your situation.", "{0} des {1} lois et normes est pertinent pour votre situation."],
    ["{0} van de {1} wetten en normen zijn relevant voor uw situatie.", "{0} of the {1} laws and standards are relevant to your situation.", "{0} des {1} lois et normes sont pertinentes pour votre situation."],
    ["Duid aan wat op uw organisatie van toepassing is.", "Select what applies to your organisation.", "Cochez ce qui s’applique à votre organisation."],
    ["Regelgevingswijzer", "Regulatory finder", "Outil réglementaire"],
    ["Van toepassing op onze organisatie: {0}.", "Applicable to our organisation: {0}.", "Applicable à notre organisation : {0}."],
    ["Relevante wetten en normen: {0}.", "Relevant laws and standards: {0}.", "Lois et normes pertinentes : {0}."],
    ["Ik bespreek graag waar we staan.", "I would like to discuss where we stand.", "J’aimerais discuter de notre situation actuelle."],
    ["Zelfscan", "Self-scan", "Autoscan"],
    ["Diensten", "Services", "Services"],
    ["Werkwijze", "Approach", "Méthode"],
    ["Over Kurt", "About Kurt", "À propos de Kurt"],
    ["Plan een gesprek", "Schedule a call", "Planifier un échange"],
    [`Over Kurt <span class="arrow"></span>`, `About Kurt <span class="arrow"></span>`, `À propos de Kurt <span class="arrow"></span>`],
    [`Zelfscan <span class="arrow"></span>`, `Self-scan <span class="arrow"></span>`, `Autoscan <span class="arrow"></span>`],
    [`Diensten <span class="arrow"></span>`, `Services <span class="arrow"></span>`, `Services <span class="arrow"></span>`],
    [`Werkwijze <span class="arrow"></span>`, `Approach <span class="arrow"></span>`, `Méthode <span class="arrow"></span>`],
    ["SCAS, naar de homepagina", "SCAS, go to the homepage", "SCAS, retour à l’accueil"],
    ["Hoofdmenu", "Main menu", "Menu principal"],
    ["Taal", "Language", "Langue"],
    ["Van compliance naar excellentie.", "From compliance to excellence.", "De la conformité à l’excellence."],
    ["Meer gemoedsrust. Betere processen. Sterkere bedrijfsresultaten.", "More peace of mind. Better processes. Stronger business results.", "Plus de sérénité. De meilleurs processus. Des résultats d’entreprise plus solides."],
    ["SCAS vertaalt internationale normen en wettelijke vereisten naar praktische, geïntegreerde managementsystemen die daadwerkelijk bijdragen aan het succes van uw organisatie.", "SCAS translates international standards and legal requirements into practical, integrated management systems that truly contribute to the success of your organisation.", "SCAS traduit les normes internationales et les exigences légales en systèmes de management pratiques et intégrés qui contribuent réellement au succès de votre organisation."],
    ["Door risico's beheersbaar te maken, processen te optimaliseren en prestaties continu te verbeteren, creëren we ruimte voor wat echt telt: uw onderneming.", "By keeping risks under control, optimising processes and continuously improving performance, we create room for what really matters: your business.", "En maîtrisant les risques, en optimisant les processus et en améliorant continuellement les performances, nous créons de l’espace pour l’essentiel : votre entreprise."],
    [`Doe de ISO-zelfscan <span class="chip">3 min</span>`, `Take the ISO self-scan <span class="chip">3 min</span>`, `Faites l’autoscan ISO <span class="chip">3 min</span>`],
    ["Overkoepelende dienstverlening", "Overarching services", "Services transversaux"],
    ["Eén partner. Zeven expertises. Duurzame resultaten.", "One partner. Seven areas of expertise. Lasting results.", "Un seul partenaire. Sept expertises. Des résultats durables."],
    ["SCAS ondersteunt multinationals, kmo's en pensioenfondsen bij het realiseren van hun strategische en operationele doelstellingen, het beheersen van bedrijfsrisico's en het aantoonbaar voldoen aan wettelijke en normatieve vereisten.", "SCAS supports multinationals, SMEs and pension funds in achieving their strategic and operational objectives, managing business risks and demonstrably meeting legal and normative requirements.", "SCAS accompagne les multinationales, les PME et les fonds de pension dans la réalisation de leurs objectifs stratégiques et opérationnels, la maîtrise de leurs risques d’entreprise et le respect démontré des exigences légales et normatives."],
    ["Met zeven complementaire expertisedomeinen bieden wij een geïntegreerde aanpak, afgestemd op de uitdagingen, ambities en maturiteit van uw organisatie.", "With seven complementary areas of expertise, we offer an integrated approach, tailored to the challenges, ambitions and maturity of your organisation.", "Avec sept domaines d’expertise complémentaires, nous proposons une approche intégrée, adaptée aux défis, ambitions et maturité de votre organisation."],
    ["Uw ambities zijn ons vertrekpunt. Uw bedrijfsresultaten onze drijfveer.", "Your ambitions are our starting point. Your business results, our driving force.", "Vos ambitions sont notre point de départ. Vos résultats, notre moteur."],
    ["Managementsystemen die renderen", "Management systems that deliver", "Des systèmes de management qui font la différence"],
    ["Wij ontwikkelen, implementeren en optimaliseren geïntegreerde managementsystemen die uw strategische doelstellingen vertalen naar beheersbare bedrijfsprocessen, duidelijke verantwoordelijkheden en meetbare resultaten.", "We develop, implement and optimise integrated management systems that translate your strategic objectives into manageable business processes, clear responsibilities and measurable results.", "Nous développons, mettons en œuvre et optimisons des systèmes de management intégrés qui traduisent vos objectifs stratégiques en processus maîtrisés, responsabilités claires et résultats mesurables."],
    ["Van initiële GAP-analyse tot succesvolle certificatie en duurzame verankering binnen uw organisatie.", "From initial gap analysis to successful certification and lasting embedding within your organisation.", "De l’analyse des écarts initiale à la certification réussie et à l’ancrage durable au sein de votre organisation."],
    ["Pragmatisch, toekomstgericht en op maat van uw onderneming.", "Pragmatic, future-oriented and tailored to your business.", "Pragmatique, tourné vers l’avenir et sur mesure pour votre entreprise."],
    ["Meer over onze managementsystemen", "More about our management systems", "En savoir plus sur nos systèmes de management"],
    ["Consulting", "Consulting", "Consulting"],
    ["Auditing", "Auditing", "Audit"],
    ["Audits die waarde creëren", "Audits that create value", "Des audits qui créent de la valeur"],
    ["Onafhankelijke en deskundige audits die verder gaan dan het toetsen van conformiteit. We identificeren risico's, verbeterpotentieel en opportuniteiten om de efficiëntie, effectiviteit en prestaties van uw organisatie te versterken.", "Independent, expert audits that go beyond checking conformity. We identify risks, improvement potential and opportunities to strengthen the efficiency, effectiveness and performance of your organisation.", "Des audits indépendants et experts qui vont au-delà de la vérification de la conformité. Nous identifions les risques, le potentiel d’amélioration et les opportunités pour renforcer l’efficacité, l’efficience et les performances de votre organisation."],
    ["Interne, geïntegreerde en compliance-audits, zowel nationaal als internationaal, binnen uiteenlopende sectoren.", "Internal, integrated and compliance audits, both national and international, across a wide range of sectors.", "Audits internes, intégrés et de conformité, tant nationaux qu’internationaux, dans des secteurs variés."],
    ["Ontdek de meerwaarde van onze audits", "Discover the added value of our audits", "Découvrez la valeur ajoutée de nos audits"],
    ["Interim", "Interim", "Intérim"],
    ["Expertise wanneer het ertoe doet", "Expertise when it matters", "L’expertise là où elle compte"],
    ["Tijdelijke versterking van uw organisatie met ervaren managementexpertise op het gebied van kwaliteit, informatiebeveiliging, milieu en arbeidsveiligheid.", "Temporary reinforcement of your organisation with experienced management expertise in quality, information security, environment and occupational safety.", "Renfort temporaire de votre organisation avec une expertise de management éprouvée en qualité, sécurité de l’information, environnement et sécurité au travail."],
    ["Wij nemen verantwoordelijkheid, waarborgen de continuïteit van uw managementsystemen en ondersteunen uw organisatie tijdens verandertrajecten, capaciteitsproblemen of strategische projecten.", "We take responsibility, safeguard the continuity of your management systems and support your organisation during change programmes, capacity issues or strategic projects.", "Nous prenons la responsabilité, assurons la continuité de vos systèmes de management et soutenons votre organisation lors de changements, de problèmes de capacité ou de projets stratégiques."],
    ["Direct inzetbaar. Daadkrachtig. Resultaatgericht.", "Ready to deploy. Decisive. Results-driven.", "Immédiatement opérationnel. Déterminé. Orienté résultats."],
    ["Ontdek onze interim managementdiensten", "Discover our interim management services", "Découvrez nos services de management intérimaire"],
    ["Veiligheid", "Safety", "Sécurité"],
    ["Veiligheid als fundament voor succes", "Safety as the foundation for success", "La sécurité, fondement du succès"],
    ["Wij ondersteunen uw organisatie bij het creëren van een veilige, gezonde en duurzame werkomgeving.", "We support your organisation in creating a safe, healthy and sustainable working environment.", "Nous accompagnons votre organisation dans la création d’un environnement de travail sûr, sain et durable."],
    ["Van wettelijke compliance, risicoanalyses en preventieplanning tot de implementatie van veiligheidsmanagementsystemen en de ontwikkeling van een proactieve veiligheidscultuur.", "From legal compliance, risk analyses and prevention planning to implementing safety management systems and developing a proactive safety culture.", "De la conformité légale, des analyses de risques et de la planification de la prévention à la mise en place de systèmes de management de la sécurité et au développement d’une culture de sécurité proactive."],
    ["Praktische oplossingen die veiligheid structureel verankeren in uw dagelijkse bedrijfsvoering.", "Practical solutions that structurally embed safety in your day-to-day operations.", "Des solutions pratiques qui ancrent durablement la sécurité dans votre fonctionnement quotidien."],
    ["Ontdek onze EHS- en preventiediensten", "Discover our EHS and prevention services", "Découvrez nos services EHS et de prévention"],
    ["Digitale weerbaarheid. Duurzaam vertrouwen.", "Digital resilience. Lasting trust.", "Résilience numérique. Confiance durable."],
    ["Wij ondersteunen uw organisatie bij het beschermen van bedrijfskritische informatie, persoonsgegevens en digitale bedrijfsprocessen.", "We support your organisation in protecting business-critical information, personal data and digital business processes.", "Nous accompagnons votre organisation dans la protection des informations critiques pour l’entreprise, des données personnelles et des processus numériques."],
    ["Van cybersecurityrisicoanalyses en wettelijke compliance tot de implementatie en het beheer van informatieveiligheidsmanagementsystemen.", "From cybersecurity risk analyses and legal compliance to the implementation and management of information security management systems.", "Des analyses de risques de cybersécurité et de la conformité légale à la mise en œuvre et à la gestion de systèmes de management de la sécurité de l’information."],
    ["Een risicogebaseerde aanpak die uw digitale weerbaarheid versterkt, uw bedrijfscontinuïteit ondersteunt en het vertrouwen van uw stakeholders vergroot.", "A risk-based approach that strengthens your digital resilience, supports business continuity and increases the trust of your stakeholders.", "Une approche basée sur les risques qui renforce votre résilience numérique, soutient la continuité de vos activités et accroît la confiance de vos parties prenantes."],
    ["Ontdek onze informatieveiligheids- en privacydiensten", "Discover our information security and privacy services", "Découvrez nos services de sécurité de l’information et de protection de la vie privée"],
    ["Pensioenfondsen", "Pension funds", "Fonds de pension"],
    ["Deugdelijk bestuur. Duurzame zekerheid.", "Sound governance. Lasting security.", "Une gouvernance saine. Une sécurité durable."],
    ["SCAS ondersteunt pensioenfondsen bij het versterken van hun governance, interne beheersing en wettelijke conformiteit.", "SCAS supports pension funds in strengthening their governance, internal control and legal compliance.", "SCAS accompagne les fonds de pension dans le renforcement de leur gouvernance, de leur contrôle interne et de leur conformité légale."],
    ["Onafhankelijke expertise op het gebied van interne audit, risicobeheer, gegevensbescherming en informatieveiligheid, met bijzondere aandacht voor de verantwoordelijkheden van de raad van bestuur en de bescherming van de belangen van de aangeslotenen en begunstigden.", "Independent expertise in internal audit, risk management, data protection and information security, with special attention to the responsibilities of the board and the protection of the interests of members and beneficiaries.", "Une expertise indépendante en audit interne, gestion des risques, protection des données et sécurité de l’information, avec une attention particulière aux responsabilités du conseil d’administration et à la protection des intérêts des affiliés et bénéficiaires."],
    ["Ontdek onze dienstverlening voor pensioenfondsen", "Discover our services for pension funds", "Découvrez nos services pour les fonds de pension"],
    ["Beheerste risico's. Ondernemen met vertrouwen.", "Controlled risks. Doing business with confidence.", "Des risques maîtrisés. Entreprendre en toute confiance."],
    ["SCAS vertaalt complexe wetgeving, normvereisten en contractuele verplichtingen naar concrete, beheersbare bedrijfsvereisten.", "SCAS translates complex legislation, standard requirements and contractual obligations into concrete, manageable business requirements.", "SCAS traduit une législation complexe, des exigences normatives et des obligations contractuelles en exigences métier concrètes et maîtrisables."],
    ["Door toepasselijke verplichtingen systematisch in kaart te brengen, risico's te beoordelen, verantwoordelijkheden vast te leggen en gerichte beheersmaatregelen te implementeren, ondersteunen wij uw organisatie bij het aantoonbaar voldoen aan haar verplichtingen.", "By systematically mapping applicable obligations, assessing risks, defining responsibilities and implementing targeted control measures, we help your organisation demonstrably meet its obligations.", "En recensant systématiquement les obligations applicables, en évaluant les risques, en définissant les responsabilités et en mettant en œuvre des mesures de maîtrise ciblées, nous aidons votre organisation à respecter démontrablement ses obligations."],
    ["Van reactieve compliance naar proactieve risicobeheersing, zodat u zich met meer gemoedsrust kunt concentreren op uw kernactiviteiten.", "From reactive compliance to proactive risk management, so that you can focus on your core activities with greater peace of mind.", "De la conformité réactive à la maîtrise proactive des risques, pour vous concentrer sur vos activités clés avec davantage de sérénité."],
    ["Ontdek hoe wij uw risico's en compliance beheersbaar maken", "Discover how we make your risks and compliance manageable", "Découvrez comment nous rendons vos risques et votre conformité maîtrisables"],
    ["Geïntegreerd management", "Integrated management", "Management intégré"],
    ["Verschillende normen. Eén organisatie. Eén managementsysteem.", "Different standards. One organisation. One management system.", "Différentes normes. Une organisation. Un seul système de management."],
    ["Kwaliteit, milieu, informatiebeveiliging, veiligheid en energie zijn geen afzonderlijke bedrijfsactiviteiten, maar maken integraal deel uit van uw dagelijkse bedrijfsvoering.", "Quality, environment, information security, safety and energy are not separate business activities, but form an integral part of your day-to-day operations.", "La qualité, l’environnement, la sécurité de l’information, la sécurité et l’énergie ne sont pas des activités distinctes, mais font partie intégrante de votre fonctionnement quotidien."],
    ["Normen", "Standards", "Normes"],
    ["Voordelen", "Benefits", "Avantages"],
    ["De PDCA-cyclus Plan, Do, Check en Act rond één geïntegreerd managementsysteem", "The PDCA cycle Plan, Do, Check and Act around one integrated management system", "Le cycle PDCA Plan, Do, Check et Act autour d’un seul système de management intégré"],
    ["Plan", "Plan", "Plan"],
    ["Beleid &amp;", "Policy &amp;", "Politique &amp;"],
    ["doelstellingen", "objectives", "objectifs"],
    ["Geïntegreerd", "Integrated", "Système"],
    ["management-", "management", "de management"],
    ["systeem", "system", "intégré"],
    [`<b>ISO 9001</b>Kwaliteit`, `<b>ISO 9001</b>Quality`, `<b>ISO 9001</b>Qualité`],
    [`<b>ISO 14001</b>Milieu`, `<b>ISO 14001</b>Environment`, `<b>ISO 14001</b>Environnement`],
    [`<b>ISO 27001</b>Informatiebeveiliging`, `<b>ISO 27001</b>Information security`, `<b>ISO 27001</b>Sécurité de l’information`],
    [`<b>ISO 45001</b>Veiligheid &amp; gezondheid`, `<b>ISO 45001</b>Health &amp; safety`, `<b>ISO 45001</b>Santé &amp; sécurité`],
    [`<b>ISO 50001</b>Energie`, `<b>ISO 50001</b>Energy`, `<b>ISO 50001</b>Énergie`],
    [`<b>Kostenoptimalisatie</b>Minder dubbel werk en een optimale inzet van middelen.`, `<b>Cost optimisation</b>Less duplicated work and optimal use of resources.`, `<b>Optimisation des coûts</b>Moins de travail en double et une utilisation optimale des moyens.`],
    [`<b>Uniforme bedrijfsvoering</b>Consistente processen, procedures en verantwoordelijkheden.`, `<b>Uniform operations</b>Consistent processes, procedures and responsibilities.`, `<b>Fonctionnement uniforme</b>Processus, procédures et responsabilités cohérents.`],
    [`<b>Geïntegreerd risicobeheer</b>Overkoepelend inzicht in bedrijfsrisico's en opportuniteiten.`, `<b>Integrated risk management</b>Overarching insight into business risks and opportunities.`, `<b>Gestion des risques intégrée</b>Vision globale des risques et opportunités de l’entreprise.`],
    [`<b>Geoptimaliseerde audits</b>Gecombineerde interne audits en, waar mogelijk, geïntegreerde certificatie-audits.`, `<b>Optimised audits</b>Combined internal audits and, where possible, integrated certification audits.`, `<b>Audits optimisés</b>Audits internes combinés et, si possible, audits de certification intégrés.`],
    [`<b>Strategische besluitvorming</b>Samenhangend inzicht in de prestaties van de organisatie.`, `<b>Strategic decision-making</b>Coherent insight into the organisation’s performance.`, `<b>Prise de décision stratégique</b>Vision cohérente des performances de l’organisation.`],
    [`<b>Schaalbaarheid</b>Nieuwe normen, wettelijke vereisten en klanteneisen kunnen gemakkelijker worden geïntegreerd.`, `<b>Scalability</b>New standards, legal requirements and customer requirements can be integrated more easily.`, `<b>Évolutivité</b>De nouvelles normes, exigences légales et exigences clients s’intègrent plus facilement.`],
    ["Eén geïntegreerd systeem", "One integrated system", "Un système intégré"],
    ["Eén beleid", "One policy", "Une seule politique"],
    ["Geïntegreerd risicobeheer", "Integrated risk management", "Gestion des risques intégrée"],
    ["Gestroomlijnde processen", "Streamlined processes", "Processus rationalisés"],
    ["Centraal documentbeheer", "Central document management", "Gestion documentaire centralisée"],
    ["Eén auditprogramma", "One audit programme", "Un seul programme d’audit"],
    ["Geïntegreerde directiebeoordeling", "Integrated management review", "Revue de direction intégrée"],
    ["Minder complexiteit, optimale inzet van middelen en een betere beheersing van uw organisatie.", "Less complexity, optimal use of resources and better control of your organisation.", "Moins de complexité, une utilisation optimale des moyens et une meilleure maîtrise de votre organisation."],
    [`Op maat<i>.</i> Pragmatisch<i>.</i> Betrokken<i>.</i>`, `Tailored<i>.</i> Pragmatic<i>.</i> Committed<i>.</i>`, `Sur mesure<i>.</i> Pragmatique<i>.</i> Engagé<i>.</i>`],
    ["Op maat", "Tailored", "Sur mesure"],
    ["Pragmatisch", "Pragmatic", "Pragmatique"],
    ["Betrokken", "Committed", "Engagé"],
    ["Zo werkt SCAS", "How SCAS works", "Comment SCAS travaille"],
    ["Stap 1", "Step 1", "Étape 1"],
    ["Opdracht overlopen", "Review the brief", "Revue de la mission"],
    ["Taken en verwachtingen scherpstellen.", "Clarify tasks and expectations.", "Préciser les tâches et les attentes."],
    ["Stap 2", "Step 2", "Étape 2"],
    ["Actieplan", "Action plan", "Plan d’actions"],
    ["Met een statusdashboard dat iedereen kan volgen.", "With a status dashboard that everyone can follow.", "Avec un tableau de bord d’état que chacun peut suivre."],
    ["Stap 3", "Step 3", "Étape 3"],
    ["De afgesproken taken, op kantoor en ter plaatse.", "The agreed tasks, in the office and on site.", "Les tâches convenues, au bureau et sur site."],
    ["Stap 4", "Step 4", "Étape 4"],
    ["Terugkoppeling", "Feedback", "Retour d’information"],
    ["Via het actieplan en vaste overlegmomenten.", "Through the action plan and regular consultation moments.", "Via le plan d’actions et des moments de concertation réguliers."],
    [`Meer over onze werkwijze <span class="arrow"></span>`, `More about our approach <span class="arrow"></span>`, `En savoir plus sur notre méthode <span class="arrow"></span>`],
    ["Hoe volwassen is uw managementsysteem?", "How mature is your management system?", "Quel est le degré de maturité de votre système de management ?"],
    ["Beantwoord veertien vragen over de zeven hoofdstukken van de ISO-hoofdstructuur. U ziet meteen waar uw systeem sterk staat en waar de grootste winst ligt. Indicatief, anoniem en klaar in drie minuten.", "Answer fourteen questions about the seven chapters of the ISO high-level structure. You immediately see where your system is strong and where the greatest gains lie. Indicative, anonymous and done in three minutes.", "Répondez à quatorze questions sur les sept chapitres de la structure de haut niveau ISO. Vous voyez immédiatement où votre système est solide et où se trouvent les plus grands gains. Indicatif, anonyme et prêt en trois minutes."],
    [`Start de zelfscan <span class="arrow"></span>`, `Start the self-scan <span class="arrow"></span>`, `Lancez l’autoscan <span class="arrow"></span>`],
    ["Voorbeeldresultaat · ISO 9001", "Example result · ISO 9001", "Résultat indicatif · ISO 9001"],
    ["Gemiddeld 64 %, niveau ‘In opbouw’", "Average 64 %, level ‘Under development’", "Moyenne de 64 %, niveau ‘En construction’"],
    ["Voorbeeldresultaat van de zelfscan als radargrafiek per hoofdstuk", "Example result of the self-scan as a radar chart per chapter", "Résultat indicatif de l’autoscan sous forme de graphique radar par chapitre"],
    ["Portret van Kurt Somers", "Portrait of Kurt Somers", "Portrait de Kurt Somers"],
    ["Bestuurder van SCAS", "Director of SCAS", "Administrateur de SCAS"],
    ["Kurt Somers combineert een master handelswetenschappen (IT-management) met meer dan vijftien jaar ervaring als auditor, kwaliteitsmanager en EHS-adviseur. Als certificatie-auditor kent hij beide kanten van de audittafel: hij weet waar een auditor op let, en hoe u dat in de praktijk organiseert.", "Kurt Somers combines a master’s degree in business sciences (IT management) with more than fifteen years of experience as an auditor, quality manager and EHS advisor. As a certification auditor, he knows both sides of the audit table: he knows what an auditor looks for, and how you organise that in practice.", "Kurt Somers allie un master en sciences commerciales (management informatique) à plus de quinze ans d’expérience comme auditeur, responsable qualité et conseiller EHS. En tant qu’auditeur de certification, il connaît les deux côtés de la table d’audit : il sait ce qu’un auditeur examine et comment vous l’organisez concrètement."],
    ["Opleiding", "Education", "Formation"],
    ["Master Handelswetenschappen (IT-management)", "Master of Business Sciences (IT management)", "Master en sciences commerciales (management informatique)"],
    ["&gt; 15 jaar ervaring", "&gt; 15 years of experience", "&gt; 15 ans d’expérience"],
    ["Auditor, kwaliteitsmanager en EHS-adviseur", "Auditor, quality manager and EHS advisor", "Auditeur, responsable qualité et conseiller EHS"],
    ["&gt; 6 jaar certificatie-auditor", "&gt; 6 years as certification auditor", "&gt; 6 ans d’expérience comme auditeur de certification"],
    ["Onafhankelijke beoordeling en praktische implementatie", "Independent assessment and practical implementation", "Évaluation indépendante et mise en œuvre pratique"],
    ["Expertise", "Expertise", "Expertise"],
    ["ISO 9001 · ISO 14001 · ISO 45001 · ISO 27001 · geïntegreerde managementsystemen", "ISO 9001 · ISO 14001 · ISO 45001 · ISO 27001 · integrated management systems", "ISO 9001 · ISO 14001 · ISO 45001 · ISO 27001 · systèmes de management intégrés"],
    ["Een praktische implementator, geen papieren tijger.", "A practical implementer, not a paper tiger.", "Un implémenteur pragmatique, pas un tigre de papier."],
    ["Kurt Somers over zijn aanpak", "Kurt Somers on his approach", "Kurt Somers sur son approche"],
    [`Meer over Kurt <span class="arrow"></span>`, `More about Kurt <span class="arrow"></span>`, `En savoir plus sur Kurt <span class="arrow"></span>`],
    ["Managementsystemen", "Management systems", "Systèmes de management"],
    ["Welke expertise past bij u?", "Which expertise suits you?", "Quelle expertise vous convient ?"],
    ["Ontdek met de ISO-zelfscan hoe volwassen uw managementsysteem is, of bekijk met de regelgevingswijzer welke wetten en normen voor u gelden.", "Discover with the ISO self-scan how mature your management system is, or use the regulatory finder to see which laws and standards apply to you.", "Découvrez avec l’autoscan ISO le degré de maturité de votre système de management, ou consultez l’outil réglementaire pour savoir quelles lois et normes vous concernent."],
    ["Doe de zelfscan", "Take the self-scan", "Faites l’autoscan"],
    ["Normen en kaders", "Standards and frameworks", "Normes et référentiels"],
    [`In welke normen en kaders is <span class="rb-accent">SCAS</span> gespecialiseerd?`, `Which standards and frameworks does <span class="rb-accent">SCAS</span> specialise in?`, `Quelles normes et quels référentiels font l’objet de l’expertise de <span class="rb-accent">SCAS</span> ?`],
    ["SCAS ondersteunt organisaties bij de implementatie, auditing en continue verbetering van managementsystemen en compliancekaders op basis van internationale normen en relevante Europese regelgeving.", "SCAS supports organisations with the implementation, auditing and continuous improvement of management systems and compliance frameworks based on international standards and relevant European regulations.", "SCAS accompagne les organisations dans la mise en œuvre, l’audit et l’amélioration continue de systèmes de management et de référentiels de conformité, sur la base de normes internationales et de la réglementation européenne pertinente."],
    ["Kwaliteitsmanagement", "Quality management", "Management de la qualité"],
    ["Borgt klantgerichte processen, consistente kwaliteit, klanttevredenheid en continue verbetering.", "Ensures customer-oriented processes, consistent quality, customer satisfaction and continuous improvement.", "Garantit des processus orientés client, une qualité constante, la satisfaction client et l’amélioration continue."],
    ["Milieumanagement", "Environmental management", "Management environnemental"],
    ["Beheerst milieu-impact, waarborgt naleving van milieuwetgeving en versterkt duurzame prestaties (incl. EMAS).", "Controls environmental impact, ensures compliance with environmental legislation and strengthens sustainable performance (incl. EMAS).", "Maîtrise l’impact environnemental, garantit le respect de la législation environnementale et renforce les performances durables (y compris EMAS)."],
    ["Informatiebeveiliging", "Information security", "Sécurité de l’information"],
    ["Beschermt de vertrouwelijkheid, integriteit en beschikbaarheid van informatie en verlaagt cyberrisico's.", "Protects the confidentiality, integrity and availability of information and reduces cyber risks.", "Protège la confidentialité, l’intégrité et la disponibilité de l’information et réduit les cyberrisques."],
    ["Veiligheid en gezondheid op het werk", "Health and safety at work", "Santé et sécurité au travail"],
    ["Voorkomt arbeidsongevallen, beperkt gezondheidsrisico's en versterkt een veilige en gezonde werkcultuur (incl. VCA**).", "Prevents workplace accidents, limits health risks and strengthens a safe and healthy working culture (incl. VCA**).", "Prévient les accidents du travail, limite les risques pour la santé et renforce une culture de travail sûre et saine (y compris VCA**)."],
    ["Energiemanagement", "Energy management", "Management de l’énergie"],
    ["Optimaliseert energiegebruik, reduceert energiekosten en CO₂-uitstoot en verhoogt de energie-efficiëntie.", "Optimises energy use, reduces energy costs and CO₂ emissions and increases energy efficiency.", "Optimise la consommation d’énergie, réduit les coûts énergétiques et les émissions de CO₂ et améliore l’efficacité énergétique."],
    ["Auditen van managementsystemen", "Auditing management systems", "Audit des systèmes de management"],
    ["Richtlijnen voor het plannen, uitvoeren en rapporteren van interne en externe audits van managementsystemen.", "Guidelines for planning, carrying out and reporting internal and external audits of management systems.", "Lignes directrices pour planifier, réaliser et rapporter les audits internes et externes des systèmes de management."],
    ["Logistieke dienstverleners in de chemie", "Logistics service providers in the chemical sector", "Prestataires logistiques dans le secteur chimique"],
    ["Beoordeling van HSE-, kwaliteits- en veiligheidsprestaties bij logistieke diensten: Core, Transport Service, Tank Cleaning en Warehouse.", "Assessment of HSE, quality and safety performance of logistics services: Core, Transport Service, Tank Cleaning and Warehouse.", "Évaluation des performances HSE, qualité et sécurité des services logistiques : Core, Transport Service, Tank Cleaning et Warehouse."],
    ["Kwaliteitskader voor de correcte distributie, opslag en transport van geneesmiddelen, in lijn met de Europese GDP-richtlijnen.", "Quality framework for the correct distribution, storage and transport of medicinal products, in line with the European GDP guidelines.", "Référentiel qualité pour la distribution, le stockage et le transport corrects des médicaments, conformément aux lignes directrices européennes GDP."],
    ["Assurance over dienstverlening", "Assurance on service delivery", "Assurance sur les prestations de services"],
    ["Onafhankelijk assurance-rapport over de opzet, het bestaan en de werking van interne beheersing bij een dienstverlener (Type I en Type II).", "Independent assurance report on the design, existence and operation of internal control at a service provider (Type I and Type II).", "Rapport d’assurance indépendant sur la conception, l’existence et le fonctionnement du contrôle interne chez un prestataire de services (Type I et Type II)."],
    ["Cyberbeveiligingsrichtlijn (EU)", "Cybersecurity Directive (EU)", "Directive sur la cybersécurité (UE)"],
    ["Europese richtlijn voor een hoger niveau van cybersecurity en weerbaarheid van essentiële en belangrijke sectoren (van kracht in België sinds 18 oktober 2024).", "European directive for a higher level of cybersecurity and resilience in essential and important sectors (in force in Belgium since 18 October 2024).", "Directive européenne visant un niveau plus élevé de cybersécurité et de résilience dans les secteurs essentiels et importants (en vigueur en Belgique depuis le 18 octobre 2024)."],
    ["Digitale operationele weerbaarheid", "Digital operational resilience", "Résilience opérationnelle numérique"],
    ["EU-verordening voor de financiële sector die de ICT-weerbaarheid, continuïteit en het beheer van digitale risico's versterkt (van toepassing sinds 17 januari 2025).", "EU regulation for the financial sector that strengthens ICT resilience, continuity and the management of digital risks (applicable since 17 January 2025).", "Règlement européen pour le secteur financier qui renforce la résilience TIC, la continuité et la gestion des risques numériques (applicable depuis le 17 janvier 2025)."],
    ["Algemene verordening gegevensbescherming", "General Data Protection Regulation", "Règlement général sur la protection des données"],
    ["EU-regelgeving voor de bescherming van persoonsgegevens, met eisen voor rechtmatigheid, beveiliging, transparantie en verantwoording (accountability).", "EU regulation on the protection of personal data, with requirements for lawfulness, security, transparency and accountability.", "Réglementation européenne sur la protection des données à caractère personnel, avec des exigences de licéité, de sécurité, de transparence et de responsabilité (accountability)."],
    ["Europese AI Act (EU) 2024/1689", "EU AI Act (EU) 2024/1689", "Règlement européen sur l’IA (UE) 2024/1689"],
    ["Regelgeving voor betrouwbare en verantwoorde AI", "Rules for trustworthy and responsible AI", "Réglementation pour une IA fiable et responsable"],
    ["EU-kader voor de ontwikkeling, het op de markt brengen en het gebruik van AI-systemen, met risicoclassificatie, governance, risicobeheersing, transparantie, data-kwaliteit, menselijk toezicht en conformiteitsbeoordeling.", "EU framework for the development, placing on the market and use of AI systems, with risk classification, governance, risk control, transparency, data quality, human oversight and conformity assessment.", "Cadre européen pour le développement, la mise sur le marché et l’utilisation des systèmes d’IA, comprenant la classification des risques, la gouvernance, la maîtrise des risques, la transparence, la qualité des données, la supervision humaine et l’évaluation de conformité."],
    [`Een managementsysteem dat uw organisatie <span class="rb-accent">echt aanstuurt</span>`, `A management system that truly <span class="rb-accent">steers</span> your organisation`, `Un système de management qui <span class="rb-accent">pilote réellement</span> votre organisation`],
    ["SCAS ondersteunt uw organisatie bij de implementatie, het beheer en de optimalisatie van managementsystemen op basis van internationale ISO-normen en relevante sector- en regelgeving. Praktisch, doeltreffend en afgestemd op uw activiteiten, met een slanke en werkbare documentatie.", "SCAS supports your organisation with the implementation, management and optimisation of management systems based on international ISO standards and relevant sector and regulatory requirements. Practical, effective and tailored to your activities, with lean and workable documentation.", "SCAS accompagne votre organisation dans la mise en œuvre, la gestion et l’optimisation de systèmes de management fondés sur les normes ISO internationales et la réglementation sectorielle pertinente. Pratique, efficace et adapté à vos activités, avec une documentation légère et fonctionnelle."],
    ["Conformiteit en risicobeheersing", "Compliance and risk control", "Conformité et maîtrise des risques"],
    ["Efficiëntere processen", "More efficient processes", "Processus plus efficaces"],
    ["Betere prestaties en continuïteit", "Better performance and continuity", "Meilleures performances et continuité"],
    ["Betrokken medewerkers en een sterke cultuur", "Engaged employees and a strong culture", "Collaborateurs impliqués et une culture forte"],
    [`Plan een gesprek <span class="arrow"></span>`, `Schedule a call <span class="arrow"></span>`, `Planifier un échange <span class="arrow"></span>`],
    ["Aanpak", "Approach", "Méthode"],
    ["Nulmeting, GAP-analyse, implementatie en certificatie", "Baseline measurement, gap analysis, implementation and certification", "État des lieux, analyse des écarts, mise en œuvre et certification"],
    ["Deliverables", "Deliverables", "Livrables"],
    ["Procesmodellen, pragmatische documentatie, beheer in SharePoint en KPI-dashboards", "Process models, pragmatic documentation, management in SharePoint and KPI dashboards", "Modèles de processus, documentation pragmatique, gestion dans SharePoint et tableaux de bord KPI"],
    [`Wat een managementsysteem u <span class="rb-accent">oplevert</span>`, `What a management system <span class="rb-accent">delivers</span> for you`, `Ce qu’un système de management <span class="rb-accent">vous apporte</span>`],
    ["Een managementsysteem is het geheel van beleid, doelstellingen, processen en werkinstructies waarmee u uw bedrijfsdoelstellingen op een gestructureerde en beheersbare manier realiseert.", "A management system is the whole of policy, objectives, processes and work instructions with which you achieve your business objectives in a structured and controllable way.", "Un système de management est l’ensemble de la politique, des objectifs, des processus et des instructions de travail qui vous permettent d’atteindre vos objectifs d’entreprise de manière structurée et maîtrisée."],
    [`Een raamwerk om uw organisatie <b>gericht te sturen</b>`, `A framework for <b>steering your organisation in a focused way</b>`, `Un cadre pour <b>piloter votre organisation de façon ciblée</b>`],
    [`Continue verbetering en <b>professionalisering</b>`, `Continuous improvement and <b>professionalisation</b>`, `Amélioration continue et <b>professionnalisation</b>`],
    [`<b>Meer vertrouwen</b> bij klanten, partners en toezichthouders`, `<b>More trust</b> among customers, partners and regulators`, `<b>Davantage de confiance</b> auprès des clients, partenaires et autorités de contrôle`],
    [`Een <b>constante kwaliteit</b> van uw producten en diensten`, `A <b>consistent quality</b> of your products and services`, `Une <b>qualité constante</b> de vos produits et services`],
    ["Maturiteitsmeting", "Maturity assessment", "Évaluation de la maturité"],
    ["We evalueren uw huidige situatie ten opzichte van de norm(en) en bepalen de gaps en prioriteiten met een heldere actieaanpak.", "We assess your current situation against the standard(s) and determine the gaps and priorities with a clear action approach.", "Nous évaluons votre situation actuelle par rapport à la ou aux normes et déterminons les écarts et les priorités grâce à une approche d’actions claire."],
    ["GAP-analyse en actieplan", "Gap analysis and action plan", "Analyse des écarts et plan d’actions"],
    ["We toetsen de huidige werkwijze aan de normvereisten, vertalen de bevindingen naar concrete acties en een realistische planning.", "We check the current way of working against the requirements of the standard, translate the findings into concrete actions and a realistic schedule.", "Nous confrontons les pratiques actuelles aux exigences de la norme, traduisons les constats en actions concrètes et en un planning réaliste."],
    ["Implementatie", "Implementation", "Mise en œuvre"],
    ["We (her)ontwerpen processen, stellen de nodige documentatie op en begeleiden de implementatie, in nauwe samenwerking met uw team.", "We (re)design processes, prepare the necessary documentation and guide the implementation, in close collaboration with your team.", "Nous (re)concevons les processus, établissons la documentation nécessaire et accompagnons la mise en œuvre, en étroite collaboration avec votre équipe."],
    ["Certificatie", "Certification", "Certification"],
    ["We bereiden u voor op de externe audit, ondersteunen tijdens de audit en begeleiden de opvolging van bevindingen, tot en met certificatie.", "We prepare you for the external audit, support you during the audit and guide the follow-up of findings, up to and including certification.", "Nous vous préparons à l’audit externe, vous accompagnons pendant l’audit et suivons le traitement des constats, jusqu’à la certification."],
    ["Takenpakket", "Scope of work", "Périmètre de la mission"],
    [`Wat SCAS <span class="rb-accent">opzet en onderhoudt</span>`, `What SCAS <span class="rb-accent">sets up and maintains</span>`, `Ce que SCAS <span class="rb-accent">met en place et entretient</span>`],
    [`Praktische en resultaatgerichte <b>ondersteuning</b> voor de opbouw, uitrol en duurzame werking van uw managementsysteem(en).`, `Practical, results-driven <b>support</b> for the set-up, roll-out and lasting operation of your management system(s).`, `Un <b>accompagnement</b> pratique et orienté résultats pour la mise en place, le déploiement et le fonctionnement durable de vos systèmes de management.`],
    ["Systeemopbouw", "System set-up", "Mise en place du système"],
    ["Een solide en praktisch managementsysteem.", "A solid and practical management system.", "Un système de management solide et pratique."],
    ["Geïntegreerd managementsysteem conform de geldende norm(en)", "Integrated management system in line with the applicable standard(s)", "Système de management intégré conforme à la ou aux normes applicables"],
    ["Bedrijfsprocessen in Visio, contextmatrix en risicoanalyse", "Business processes in Visio, context matrix and risk analysis", "Processus métier dans Visio, matrice de contexte et analyse des risques"],
    ["Documentbeheer met autorisatieregels in SharePoint", "Document management with authorisation rules in SharePoint", "Gestion documentaire avec règles d’autorisation dans SharePoint"],
    ["Uitbreiding", "Expansion", "Extension"],
    ["Evolueren naar een breder of geïntegreerd systeem.", "Evolving to a broader or integrated system.", "Évoluer vers un système plus large ou intégré."],
    ["Milieu (ISO 14001, EMAS)", "Environment (ISO 14001, EMAS)", "Environnement (ISO 14001, EMAS)"],
    ["Informatieveiligheid (ISO 27001)", "Information security (ISO 27001)", "Sécurité de l’information (ISO 27001)"],
    ["Veiligheid en gezondheid (ISO 45001, VCA**)", "Health and safety (ISO 45001, VCA**)", "Santé et sécurité (ISO 45001, VCA**)"],
    ["Risico's en kansen", "Risks and opportunities", "Risques et opportunités"],
    ["Beheersen van risico's en benutten van opportuniteiten.", "Controlling risks and seizing opportunities.", "Maîtriser les risques et saisir les opportunités."],
    ["Opzet, actualisatie en opvolging van procesrisico's en kansen (incl. risicomatrix en maatregelen)", "Design, updating and follow-up of process risks and opportunities (incl. risk matrix and measures)", "Conception, actualisation et suivi des risques et opportunités des processus (y compris matrice des risques et mesures)"],
    ["Audits", "Audits", "Audits"],
    ["Bewaken van conformiteit en effectiviteit.", "Monitoring conformity and effectiveness.", "Surveiller la conformité et l’efficacité."],
    ["Driejarig auditplan en opvolging", "Three-year audit plan and follow-up", "Plan d’audit sur trois ans et suivi"],
    ["Opleiding en coaching van interne auditoren", "Training and coaching of internal auditors", "Formation et coaching des auditeurs internes"],
    ["Gecombineerde multisite interne audits", "Combined multi-site internal audits", "Audits internes combinés multisites"],
    ["Afspraken en coördinatie met certificatie-instellingen", "Arrangements and coordination with certification bodies", "Accords et coordination avec les organismes de certification"],
    ["Continue verbetering", "Continuous improvement", "Amélioration continue"],
    ["Van bevindingen naar duurzame resultaten.", "From findings to lasting results.", "Des constats aux résultats durables."],
    ["Opvolging van afwijkingen, corrigerende maatregelen en verbeteracties (CAPA)", "Follow-up of nonconformities, corrective actions and improvement actions (CAPA)", "Suivi des écarts, actions correctives et actions d’amélioration (CAPA)"],
    ["Registratie- en rapporteringssysteem (bv. KPI's, acties en status)", "Recording and reporting system (e.g. KPIs, actions and status)", "Système d’enregistrement et de reporting (p. ex. KPI, actions et statut)"],
    ["Bewaken van consistentie en effectiviteit van processen en maatregelen", "Monitoring the consistency and effectiveness of processes and measures", "Surveillance de la cohérence et de l’efficacité des processus et des mesures"],
    ["Directiebeoordeling", "Management review", "Revue de direction"],
    ["Sturen op prestaties en verbetering.", "Steering on performance and improvement.", "Piloter la performance et l’amélioration."],
    ["Jaarlijkse directiebeoordeling en opvolging", "Annual management review and follow-up", "Revue de direction annuelle et suivi"],
    ["KPI's afgestemd op de bedrijfsstrategie en doelstellingen", "KPIs aligned with business strategy and objectives", "KPI alignés sur la stratégie et les objectifs de l’entreprise"],
    ["Periodieke Q-EHS-raden (kwaliteit, milieu, veiligheid en gezondheid)", "Periodic Q-EHS councils (quality, environment, safety and health)", "Conseils Q-EHS périodiques (qualité, environnement, sécurité et santé)"],
    ["Business process management", "Business process management", "Gestion des processus métier"],
    [`Bedrijfsprocessen <span class="rb-accent">helder in kaart gebracht</span>`, `Business processes <span class="rb-accent">clearly mapped</span>`, `Processus métier <span class="rb-accent">clairement cartographiés</span>`],
    ["SCAS vertaalt uw bedrijfsprocessen naar heldere, beheersbare workflows in Microsoft Visio, afgestemd op de dagelijkse praktijk van uw organisatie.", "SCAS translates your business processes into clear, manageable workflows in Microsoft Visio, tailored to the day-to-day practice of your organisation.", "SCAS traduit vos processus métier en workflows clairs et maîtrisables dans Microsoft Visio, adaptés à la pratique quotidienne de votre organisation."],
    ["Onderhoudsvriendelijke procesmodellen in Visio", "Easy-to-maintain process models in Visio", "Modèles de processus faciles à maintenir dans Visio"],
    ["Duidelijke symbolenlegende en procestoelichtingen", "Clear symbol legend and process explanations", "Légende des symboles claire et explications de processus"],
    ["Inzicht in risico's en beheersmaatregelen", "Insight into risks and control measures", "Vision des risques et des mesures de maîtrise"],
    ["Heldere rollen en procesverantwoordelijkheden via swimlanes", "Clear roles and process responsibilities via swimlanes", "Rôles et responsabilités de processus clairs grâce aux swimlanes"],
    ["Procesvoorbeeld – Transportplanning", "Process example – Transport planning", "Exemple de processus – Planification du transport"],
    ["Vereenvoudigd procesvoorbeeld transportplanning in vier swimlanes: Input klant, Customer Service, Transportplanner en Output.", "Simplified process example transport planning in four swimlanes: Customer input, Customer Service, Transport planner and Output.", "Exemple simplifié de processus de planification du transport en quatre swimlanes : entrée client, Customer Service, planificateur de transport et sortie."],
    ["INPUT: Klant", "INPUT: Customer", "ENTRÉE : client"],
    ["Transportplanner", "Transport planner", "Planificateur de transport"],
    ["OUTPUT", "OUTPUT", "SORTIE"],
    ["Neen", "No", "Non"],
    ["Ja", "Yes", "Oui"],
    ["Transportaanvraag", "Transport request", "Demande de transport"],
    ["Aanvraag", "Request", "Demande"],
    ["registreren", "register", "enregistrer"],
    ["Capaciteit", "Capacity", "Capacité"],
    ["verifiëren", "verify", "vérifier"],
    ["beschikbaar?", "available?", "disponible ?"],
    ["Alternatief", "Alternative", "Alternative"],
    ["afstemmen", "arrange", "convenir"],
    ["Overleg met klant", "Consult the customer", "Concertation avec le client"],
    ["Opdracht", "Order", "Commande"],
    ["aanmaken", "create", "créer"],
    ["Orderbevestiging", "Order confirmation", "Confirmation de commande"],
    ["Processtap / activiteit", "Process step / activity", "Étape de processus / activité"],
    ["Beslissing (vraag)", "Decision (question)", "Décision (question)"],
    ["Gegevens / registratie", "Data / record", "Données / enregistrement"],
    ["Document / output", "Document / output", "Document / sortie"],
    ["Genummerde cirkel: procestoelichting", "Numbered circle: process explanation", "Cercle numéroté : explication du processus"],
    ["Rode achthoek: significant risico of controlepunt", "Red octagon: significant risk or control point", "Octogone rouge : risque significatif ou point de contrôle"],
    ["Procestoelichtingen", "Process notes", "Explications du processus"],
    ["Registreer de aanvraag en controleer de ordergegevens.", "Register the request and check the order details.", "Enregistrez la demande et contrôlez les données de la commande."],
    ["Toets de aanvraag aan de beschikbare transportcapaciteit.", "Check the request against the available transport capacity.", "Vérifiez la demande par rapport à la capacité de transport disponible."],
    ["Risico: onvolledige orderinformatie.", "Risk: incomplete order information.", "Risque : informations de commande incomplètes."],
    ["Geanonimiseerd en vereenvoudigd procesvoorbeeld.", "Anonymised and simplified process example.", "Exemple de processus anonymisé et simplifié."],
    [`Audits die zekerheid geven en <span class="rb-accent">verbetering stimuleren</span>`, `Audits that provide assurance and <span class="rb-accent">drive improvement</span>`, `Des audits qui apportent de la confiance et <span class="rb-accent">stimulent l’amélioration</span>`],
    ["Met audits krijgt u een objectieve beoordeling van de werking, conformiteit en doeltreffendheid van uw managementsystemen. SCAS voert audits uit volgens ISO 19011 en de vereisten van FSMA, FAGG en FAVV, bij multinationals, kmo's en pensioenfondsen.", "Audits give you an objective assessment of the operation, conformity and effectiveness of your management systems. SCAS carries out audits in line with ISO 19011 and the requirements of FSMA, FAGG and FAVV, for multinationals, SMEs and pension funds.", "Les audits vous fournissent une évaluation objective du fonctionnement, de la conformité et de l’efficacité de vos systèmes de management. SCAS réalise des audits selon la norme ISO 19011 et les exigences de la FSMA, du FAGG et du FAVV, pour des multinationales, des PME et des fonds de pension."],
    [`Plan een audit <span class="arrow"></span>`, `Schedule an audit <span class="arrow"></span>`, `Planifier un audit <span class="arrow"></span>`],
    ["Kwalificaties", "Qualifications", "Qualifications"],
    ["Lead auditor ISO 9001, 14001, 27001 en VCA-auditor", "Lead auditor ISO 9001, 14001, 27001 and VCA auditor", "Lead auditor ISO 9001, 14001, 27001 et auditeur VCA"],
    ["Ervaring", "Experience", "Expérience"],
    ["Auditor voor een certificatie-instelling sinds 2020", "Auditor for a certification body since 2020", "Auditeur pour un organisme de certification depuis 2020"],
    ["Interne audit", "Internal audit", "Audit interne"],
    ["Interne auditor sinds 2010", "Internal auditor since 2010", "Auditeur interne depuis 2010"],
    ["Soorten audits", "Types of audit", "Types d’audits"],
    ["Van ISO-audit tot audit op maat", "From ISO audit to tailor-made audit", "De l’audit ISO à l’audit sur mesure"],
    ["Interne ISO-audits", "Internal ISO audits", "Audits internes ISO"],
    ["Gecombineerde audits van ISO 9001, 14001, 27001, 45001, 50001 en EMAS, ook over meerdere sites en landen.", "Combined audits of ISO 9001, 14001, 27001, 45001, 50001 and EMAS, also across multiple sites and countries.", "Audits combinés ISO 9001, 14001, 27001, 45001, 50001 et EMAS, y compris sur plusieurs sites et pays."],
    ["Certificatie-audits", "Certification audits", "Audits de certification"],
    ["Audits voor een certificatie-instelling (IC).", "Audits for a certification body (IC).", "Audits pour un organisme de certification (IC)."],
    ["Compliance-audits", "Compliance audits", "Audits de conformité"],
    ["Toetsing aan wet- en regelgeving: FSMA voor pensioenfondsen, FAGG en FAVV voor apotheken, en GDP voor de distributie van geneesmiddelen.", "Assessment against laws and regulations: FSMA for pension funds, FAGG and FAVV for pharmacies, and GDP for the distribution of medicines.", "Contrôle du respect des lois et réglementations : FSMA pour les fonds de pension, FAGG et FAVV pour les pharmacies, et GDP pour la distribution des médicaments."],
    ["ICT en informatieveiligheid", "ICT and information security", "TIC et sécurité de l’information"],
    ["ISO 27001-, NIS2- en GDPR-audits van uw organisatie of van uw dienstverleners.", "ISO 27001, NIS2 and GDPR audits of your organisation or of your service providers.", "Audits ISO 27001, NIS2 et RGPD de votre organisation ou de vos prestataires."],
    ["Operationeel en financieel", "Operational and financial", "Opérationnel et financier"],
    ["Doorlichting van processen, interne controles, uitbesteding en de toepassing van beleggingsbeginselen.", "Review of processes, internal controls, outsourcing and the application of investment principles.", "Examen des processus, des contrôles internes, de la sous-traitance et de l’application des principes d’investissement."],
    ["Audit op maat", "Tailor-made audit", "Audit sur mesure"],
    ["Een afdelings-, proces- of bedrijfsspecifieke audit, afgestemd op uw activiteiten, risico's en scope.", "A department-, process- or company-specific audit, tailored to your activities, risks and scope.", "Un audit spécifique à un service, un processus ou une entreprise, adapté à vos activités, risques et périmètre."],
    ["Auditproces", "Audit process", "Processus d’audit"],
    ["Zo verloopt een audit", "How an audit works", "Le déroulement d’un audit"],
    ["Elke audit volgt duidelijke fasen, van kennismaking tot opvolging van de verbeteringen.", "Every audit follows clear phases, from introduction to follow-up of improvements.", "Chaque audit suit des phases claires, de la prise de contact au suivi des améliorations."],
    ["Fase 0", "Phase 0", "Phase 0"],
    ["Fase 1", "Phase 1", "Phase 1"],
    ["Fase 2", "Phase 2", "Phase 2"],
    ["Fase 3", "Phase 3", "Phase 3"],
    ["Fase 4", "Phase 4", "Phase 4"],
    ["Fase 5", "Phase 5", "Phase 5"],
    ["Kennismaking", "Introduction", "Prise de contact"],
    ["Samen de context, behoeften, gewenste aanpak en aandachtspunten afstemmen.", "Jointly align the context, needs, desired approach and points of attention.", "Aligner ensemble le contexte, les besoins, l’approche souhaitée et les points d’attention."],
    ["Voorbereiding", "Preparation", "Préparation"],
    ["Het auditprogramma opstellen, documentatie opvragen en doornemen.", "Draw up the audit programme, request and review documentation.", "Établir le programme d’audit, demander et examiner la documentation."],
    ["Audit", "Audit", "Audit"],
    ["Interviews met medewerkers, observaties en verificatie van processen, procedures en bewijsmateriaal.", "Interviews with employees, observations and verification of processes, procedures and evidence.", "Entretiens avec les collaborateurs, observations et vérification des processus, procédures et preuves."],
    ["Rapportering", "Reporting", "Rapport"],
    ["De bevindingen, conclusies en verbeterpunten duidelijk vastleggen.", "Clearly record the findings, conclusions and points for improvement.", "Consigner clairement les constats, conclusions et points d’amélioration."],
    ["Presentatie", "Presentation", "Présentation"],
    ["Toelichting van de resultaten en de afspraken over acties met de directie.", "Explanation of the results and agreements on actions with management.", "Présentation des résultats et accords sur les actions avec la direction."],
    ["Opvolging", "Follow-up", "Suivi"],
    ["Opvolging van de auditbevindingen en implementatie van CAPA's.", "Follow-up of audit findings and implementation of CAPAs.", "Suivi des constats d’audit et mise en œuvre des CAPA."],
    ["Het auditrapport", "The audit report", "Le rapport d’audit"],
    ["Een vaste structuur, en per bevinding een classificatie, een verwijzing naar de norm en een opvolgactie.", "A fixed structure, with a classification, a reference to the standard and a follow-up action for each finding.", "Une structure fixe, avec pour chaque constat une classification, une référence à la norme et une action de suivi."],
    ["Structuur van het auditrapport", "Structure of the audit report", "Structure du rapport d’audit"],
    ["Inleiding en scope", "Introduction and scope", "Introduction et périmètre"],
    ["Werkwijze en doelstelling", "Method and objective", "Méthode et objectif"],
    ["Locatie, geauditeerden en auditoren", "Location, auditees and auditors", "Lieu, audités et auditeurs"],
    ["Uitgevoerde activiteiten en beoordeelde documenten", "Activities performed and documents reviewed", "Activités réalisées et documents examinés"],
    ["Bevindingen", "Findings", "Constats"],
    ["Besluit", "Conclusion", "Conclusion"],
    ["Bijlagen", "Appendices", "Annexes"],
    ["Nr", "No.", "N°"],
    ["Bevinding", "Finding", "Constat"],
    ["Clausule", "Clause", "Clause"],
    ["Classificatie", "Classification", "Classification"],
    ["Documentbeheer in SharePoint is actueel en goed beheerst", "Document management in SharePoint is up to date and well controlled", "La gestion documentaire dans SharePoint est à jour et bien maîtrisée"],
    ["Twee geplande interne audits van dit jaar zijn niet uitgevoerd", "Two planned internal audits for this year have not been carried out", "Deux audits internes planifiés cette année n’ont pas été réalisés"],
    ["Kalibratie van meetmiddelen is niet aantoonbaar", "Calibration of measuring equipment is not demonstrable", "L’étalonnage des moyens de mesure n’est pas démontrable"],
    ["Leveranciersevaluatie kan geautomatiseerd worden", "Supplier evaluation can be automated", "L’évaluation des fournisseurs peut être automatisée"],
    ["Directiebeoordeling werd niet uitgevoerd", "Management review was not carried out", "La revue de direction n’a pas été réalisée"],
    ["Conform", "Compliant", "Conforme"],
    ["Kleine afwijking", "Minor nonconformity", "Écart mineur"],
    ["Kleine afwijking (cat 2)", "Minor nonconformity (cat 2)", "Écart mineur (cat 2)"],
    ["Verbeterpunt", "Improvement point", "Point d’amélioration"],
    ["Grote afwijking (cat 1)", "Major nonconformity (cat 1)", "Écart majeur (cat 1)"],
    ["Fictief voorbeeld, ISO 9001.", "Fictitious example, ISO 9001.", "Exemple fictif, ISO 9001."],
    ["Interne audits", "Internal audits", "Audits internes"],
    ["Uw interne auditafdeling sterker", "Strengthen your internal audit function", "Renforcer votre fonction d’audit interne"],
    ["Opbouw, begeleiding en optimalisatie van uw interne auditproces.", "Set-up, guidance and optimisation of your internal audit process.", "Mise en place, accompagnement et optimisation de votre processus d’audit interne."],
    ["Praktische ondersteuning bij de opzet.", "Practical support in the set-up.", "Accompagnement pratique dans la mise en place."],
    ["Opleiding, coaching en competentieontwikkeling.", "Training, coaching and competence development.", "Formation, coaching et développement des compétences."],
    ["Risicogebaseerde planning en uitvoering.", "Risk-based planning and execution.", "Planification et réalisation basées sur les risques."],
    ["Heldere rapportering en opvolging van verbeteringen.", "Clear reporting and follow-up of improvements.", "Reporting clair et suivi des améliorations."],
    ["Versterking van de continue verbetering.", "Strengthening continuous improvement.", "Renforcement de l’amélioration continue."],
    ["Een ervaren kwaliteitsmanager, meteen inzetbaar", "An experienced quality manager, ready to deploy", "Un responsable qualité expérimenté, immédiatement opérationnel"],
    ["Bij een openstaande vacature, tijdelijke onderbezetting, een hercertificering of een geschorst certificaat neemt SCAS de rol op van kwaliteitsmanager, ISMS-manager of EHS-officer. Op kantoor, op site en op de werkvloer.", "For an open vacancy, temporary understaffing, a recertification or a suspended certificate, SCAS takes on the role of quality manager, ISMS manager or EHS officer. In the office, on site and on the shop floor.", "En cas de poste vacant, de sous-effectif temporaire, de recertification ou de certificat suspendu, SCAS assume le rôle de responsable qualité, de responsable SMSI ou d’officier EHS. Au bureau, sur site et sur le terrain."],
    [`Bespreek uw situatie <span class="arrow"></span>`, `Discuss your situation <span class="arrow"></span>`, `Parlons de votre situation <span class="arrow"></span>`],
    ["Wanneer", "When", "Quand"],
    ["Wanneer schakelt u SCAS in?", "When do you call in SCAS?", "Quand faites-vous appel à SCAS ?"],
    ["Een kwaliteitsmanager of een EHS-verantwoordelijke is tijdelijk afwezig.", "A quality manager or EHS officer is temporarily absent.", "Un responsable qualité ou un responsable EHS est temporairement absent."],
    ["U heeft ondersteuning nodig bij de implementatie of het onderhoud van een managementsysteem (bv. ISO 9001, ISO 14001, ISO 27001, ISO 45001).", "You need support with the implementation or maintenance of a management system (e.g. ISO 9001, ISO 14001, ISO 27001, ISO 45001).", "Vous avez besoin d’un accompagnement pour la mise en œuvre ou le maintien d’un système de management (p. ex. ISO 9001, ISO 14001, ISO 27001, ISO 45001)."],
    ["Een hercertificering, audits of een geschorst certificaat staan op de planning.", "A recertification, audits or a suspended certificate are on the schedule.", "Une recertification, des audits ou un certificat suspendu sont prévus au planning."],
    ["U heeft een gespecialiseerd en ervaren profiel nodig voor een (tijdelijk) project of business unit.", "You need a specialised and experienced profile for a (temporary) project or business unit.", "Vous avez besoin d’un profil spécialisé et expérimenté pour un projet (temporaire) ou une business unit."],
    ["Uw QEHSE-management vereist extra capaciteit of onafhankelijke expertise.", "Your QEHSE management requires extra capacity or independent expertise.", "Votre management QEHSE requiert une capacité supplémentaire ou une expertise indépendante."],
    ["Vanaf dag één een helder plan: aanpak in vier fasen, van analyse en startpunt via aanpak en uitvoering naar resultaat en opvolging.", "From day one a clear plan: approach in four phases, from analysis and starting point through approach and execution to results and follow-up.", "Un plan clair dès le premier jour : une approche en quatre phases, de l’analyse et du point de départ à la mise en œuvre, jusqu’aux résultats et au suivi."],
    ["EHS &amp; preventie", "EHS &amp; prevention", "EHS &amp; prévention"],
    ["Veiligheid, gezondheid en milieu", "Safety, health and environment", "Sécurité, santé et environnement"],
    ["Veiligheid en welzijn, aantoonbaar onder controle", "Safety and wellbeing, demonstrably under control", "Sécurité et bien-être, sous contrôle démontré"],
    ["Als preventieadviseur en VCA-auditor helpt SCAS u te voldoen aan de welzijnswetgeving, VCA** en ISO 45001. Met een preventieplan dat leeft en risicoanalyses die gedragen worden op de werkvloer.", "As a prevention advisor and VCA auditor, SCAS helps you comply with wellbeing legislation, VCA** and ISO 45001. With a living prevention plan and risk analyses that are supported on the shop floor.", "En tant que conseiller en prévention et auditeur VCA, SCAS vous aide à respecter la législation sur le bien-être, le VCA** et l’ISO 45001. Avec un plan de prévention vivant et des analyses de risques soutenues sur le terrain."],
    ["Preventie", "Prevention", "Prévention"],
    ["Preventieadviseur niveau 3 (2024)", "Prevention advisor level 3 (2024)", "Conseiller en prévention niveau 3 (2024)"],
    ["VCA VOL, VCA-auditor en -coördinator", "VCA VOL, VCA auditor and coordinator", "VCA VOL, auditeur et coordinateur VCA"],
    ["Gedrag", "Behaviour", "Comportement"],
    ["Wat SCAS voor uw EHS doet: compliance en planning, risico's en opleiding, audits, continue verbetering, directiebeoordeling en prestaties.", "What SCAS does for your EHS: compliance and planning, risks and training, audits, continuous improvement, management review and performance.", "Ce que SCAS fait pour votre EHS : conformité et planification, risques et formation, audits, amélioration continue, revue de direction et performances."],
    ["Opleidingen", "Training", "Formations"],
    ["Preventieadviseur niveau 3 (Syntra, 2024)", "Prevention advisor level 3 (Syntra, 2024)", "Conseiller en prévention niveau 3 (Syntra, 2024)"],
    ["VCA VOL (G4S, 2024, geldig tot 02/2034)", "VCA VOL (G4S, 2024, valid until 02/2034)", "VCA VOL (G4S, 2024, valable jusqu’au 02/2034)"],
    ["VCA-auditor en coördinator (Contractor Safety Management, 2026)", "VCA auditor and coordinator (Contractor Safety Management, 2026)", "Auditeur et coordinateur VCA (Contractor Safety Management, 2026)"],
    ["Informatieveiligheid en privacy", "Information security and privacy", "Sécurité de l’information et vie privée"],
    ["Informatieveiligheid die standhoudt bij een audit", "Information security that holds up under audit", "Une sécurité de l’information qui tient lors d’un audit"],
    ["Van ISO 27001 en NIS2 tot GDPR en DORA: SCAS brengt uw informatieveiligheid op orde, toetst ze onafhankelijk en neemt waar nodig de rol op van DPO of informatieveiligheidsconsulent.", "From ISO 27001 and NIS2 to GDPR and DORA: SCAS puts your information security in order, tests it independently and, where necessary, takes on the role of DPO or information security consultant.", "De l’ISO 27001 et de NIS2 au RGPD et à DORA : SCAS met votre sécurité de l’information en ordre, la teste de manière indépendante et assume si nécessaire le rôle de DPO ou de consultant en sécurité de l’information."],
    ["Informatieveiligheidsconsulent en DPO (KSZ, Smals)", "Information security consultant and DPO (KSZ, Smals)", "Consultant en sécurité de l’information et DPO (KSZ, Smals)"],
    ["Zes kaders, één aanpak: ISO 27001, NIS2, GDPR, SOX, ISO 22301 en CSR.", "Six frameworks, one approach: ISO 27001, NIS2, GDPR, SOX, ISO 22301 and CSR.", "Six référentiels, une seule approche : ISO 27001, NIS2, RGPD, SOX, ISO 22301 et RSE."],
    ["Onafhankelijke sleutelfuncties voor uw pensioenfonds: interne auditor, risicobeheerder, DPO en informatieveiligheidsconsulent, met een knop naar het contactformulier.", "Independent key functions for your pension fund: internal auditor, risk manager, DPO and information security consultant, with a button to the contact form.", "Fonctions clés indépendantes pour votre fonds de pension : auditeur interne, gestionnaire des risques, DPO et consultant en sécurité de l’information, avec un bouton vers le formulaire de contact."],
    ["Vier functies, één onafhankelijke partner: interne auditfunctie, risicobeheerfunctie, gegevensbeschermingsfunctie (DPO) en compliancefunctie.", "Four functions, one independent partner: internal audit function, risk management function, data protection function (DPO) and compliance function.", "Quatre fonctions, un seul partenaire indépendant : fonction d’audit interne, fonction de gestion des risques, fonction de protection des données (DPO) et fonction de conformité."],
    ["Waarom een externe sleutelfunctie: onafhankelijk en objectief toezicht, gespecialiseerde expertise, direct inzetbaar, een pragmatische aanpak, en continuïteit en zekerheid.", "Why an external key function: independent and objective oversight, specialised expertise, immediately deployable, a pragmatic approach, and continuity and assurance.", "Pourquoi une fonction clé externe : un contrôle indépendant et objectif, une expertise spécialisée, une mise en œuvre immédiate, une approche pragmatique, ainsi que la continuité et la sécurité."],
    ["Alle verplichtingen in beeld, de risico's onder controle", "All obligations in view, risks under control", "Toutes les obligations en vue, les risques sous contrôle"],
    ["Welzijnswetgeving, NIS2, DORA, GDPR, GDP of de eisen van de FSMA: het aantal regels groeit. SCAS brengt ze samen in één overzicht, toetst waar u staat en helpt de risico's beheersen, met één aanpak voor alle kaders.", "Wellbeing legislation, NIS2, DORA, GDPR, GDP or the requirements of the FSMA: the number of rules keeps growing. SCAS brings them together in one overview, checks where you stand and helps you control risks, with one approach for all frameworks.", "Législation sur le bien-être, NIS2, DORA, RGPD, GDP ou les exigences de la FSMA : le nombre de règles ne cesse de croître. SCAS les rassemble dans une vue d’ensemble, vérifie votre situation et vous aide à maîtriser les risques, avec une approche unique pour tous les référentiels."],
    ["Plan een compliancecheck", "Schedule a compliance check", "Planifier un contrôle de conformité"],
    ["Welke wetten en normen gelden voor u?", "Which laws and standards apply to you?", "Quelles lois et normes vous concernent ?"],
    ["Kaders", "Frameworks", "Référentiels"],
    ["Welzijnswet, VCA**, NIS2, DORA, GDPR, GDP, FSMA, ISAE 3402", "Wellbeing Act, VCA**, NIS2, DORA, GDPR, GDP, FSMA, ISAE 3402", "Loi bien-être, VCA**, NIS2, DORA, RGPD, GDP, FSMA, ISAE 3402"],
    ["Register, risicoanalyse, actieplan, toetsing", "Register, risk analysis, action plan, testing", "Registre, analyse des risques, plan d’actions, contrôle"],
    ["Rollen", "Roles", "Rôles"],
    ["Risk manager, DPO, preventieadviseur, interne auditor", "Risk manager, DPO, prevention advisor, internal auditor", "Risk manager, DPO, conseiller en prévention, auditeur interne"],
    ["Duid aan wat op uw organisatie van toepassing is. De wijzer toont welke wetten en normen relevant zijn, en wat SCAS daarin voor u doet.", "Select what applies to your organisation. The finder shows which laws and standards are relevant, and what SCAS does for you in that context.", "Cochez ce qui s’applique à votre organisation. L’outil indique quelles lois et normes sont pertinentes et ce que SCAS fait pour vous dans ce cadre."],
    ["Wat is van toepassing op uw organisatie?", "What applies to your organisation?", "Qu’est-ce qui s’applique à votre organisation ?"],
    ["Werknemers in België", "Employees in Belgium", "Salariés en Belgique"],
    ["Verwerking van persoonsgegevens", "Processing of personal data", "Traitement de données à caractère personnel"],
    ["Aannemers of risicovolle sites", "Contractors or high-risk sites", "Sous-traitants ou sites à risques"],
    ["Energie, transport, zorg, ICT of industrie", "Energy, transport, healthcare, ICT or industry", "Énergie, transport, soins de santé, TIC ou industrie"],
    ["Financiële sector", "Financial sector", "Secteur financier"],
    ["Pensioenfonds (IBP)", "Pension fund (IBP)", "Fonds de pension (IRP)"],
    ["Geneesmiddelen of apotheek", "Medicines or pharmacy", "Médicaments ou pharmacie"],
    ["Processen uitvoeren voor klanten", "Carrying out processes for customers", "Exécution de processus pour des clients"],
    ["Chemische logistiek", "Chemical logistics", "Logistique chimique"],
    ["Relevant voor u", "Relevant to you", "Pertinent pour vous"],
    ["Welzijnswetgeving", "Wellbeing legislation", "Législation sur le bien-être"],
    ["Welzijnswet van 4 augustus 1996 en Codex over het welzijn op het werk", "Wellbeing Act of 4 August 1996 and Codex on wellbeing at work", "Loi du 4 août 1996 relative au bien-être et Code sur le bien-être au travail"],
    ["Voor elke werkgever in België: risicoanalyse, een globaal preventieplan voor vijf jaar, een jaaractieplan en een interne dienst voor preventie en bescherming.", "For every employer in Belgium: risk analysis, a global prevention plan for five years, an annual action plan and an internal service for prevention and protection.", "Pour chaque employeur en Belgique : analyse des risques, un plan global de prévention sur cinq ans, un plan d’action annuel et un service interne pour la prévention et la protection."],
    [`<b>SCAS:</b> wetgevingscheck met 204 vereisten, GPP en JAP, risicoanalyses en de rol van preventieadviseur niveau 3.`, `<b>SCAS:</b> legislation check with 204 requirements, GPP and JAP, risk analyses and the role of prevention advisor level 3.`, `<b>SCAS :</b> contrôle légal de 204 exigences, GPP et JAP, analyses de risques et rôle de conseiller en prévention niveau 3.`],
    [`EHS &amp; preventie <span class="arrow"></span>`, `EHS &amp; prevention <span class="arrow"></span>`, `EHS &amp; prévention <span class="arrow"></span>`],
    ["Veiligheid bij aannemers en op risicovolle sites", "Safety with contractors and at high-risk sites", "Sécurité chez les sous-traitants et sur les sites à risques"],
    ["Geen wettelijke verplichting, maar vaak een eis van opdrachtgevers in industrie, chemie en bouw. ISO 45001 is de internationale norm voor veiligheid en gezondheid.", "No legal obligation, but often a requirement of clients in industry, chemicals and construction. ISO 45001 is the international standard for health and safety.", "Pas d’obligation légale, mais souvent une exigence des donneurs d’ordre dans l’industrie, la chimie et la construction. L’ISO 45001 est la norme internationale pour la santé et la sécurité."],
    [`<b>SCAS:</b> voorbereiding op VCA** en ISO 45001, VCA-audits en contractor safety management.`, `<b>SCAS:</b> preparation for VCA** and ISO 45001, VCA audits and contractor safety management.`, `<b>SCAS :</b> préparation au VCA** et à l’ISO 45001, audits VCA et contractor safety management.`],
    ["Voor elke organisatie die persoonsgegevens verwerkt: een verwerkingsregister, geldige rechtsgronden, beveiliging en een procedure voor datalekken. Soms is een DPO verplicht.", "For every organisation that processes personal data: a processing register, valid legal bases, security and a procedure for data breaches. Sometimes a DPO is mandatory.", "Pour toute organisation qui traite des données à caractère personnel : un registre des traitements, des bases juridiques valables, la sécurité et une procédure en cas de fuite de données. Parfois, la désignation d’un DPO est obligatoire."],
    [`<b>SCAS:</b> GDPR-compliancecheck, verwerkingsregister, datalekprocedure en de rol van DPO.`, `<b>SCAS:</b> GDPR compliance check, processing register, data breach procedure and the role of DPO.`, `<b>SCAS :</b> contrôle de conformité RGPD, registre des traitements, procédure de fuite de données et rôle de DPO.`],
    [`Informatieveiligheid &amp; privacy <span class="arrow"></span>`, `Information security &amp; privacy <span class="arrow"></span>`, `Sécurité de l’information &amp; vie privée <span class="arrow"></span>`],
    ["Belgische NIS2-wet, van kracht sinds 18 oktober 2024", "Belgian NIS2 Act, in force since 18 October 2024", "Loi belge NIS2, en vigueur depuis le 18 octobre 2024"],
    ["Voor middelgrote en grote organisaties in sectoren zoals energie, transport, gezondheidszorg, digitale infrastructuur en maakindustrie, soms ongeacht de omvang. Met cyberbeveiligingsmaatregelen, een meldplicht voor incidenten en verantwoordelijkheid van het bestuur.", "For medium-sized and large organisations in sectors such as energy, transport, healthcare, digital infrastructure and manufacturing, sometimes regardless of size. With cybersecurity measures, an incident reporting obligation and board responsibility.", "Pour les organisations moyennes et grandes des secteurs tels que l’énergie, le transport, les soins de santé, l’infrastructure numérique et l’industrie manufacturière, parfois quelle que soit leur taille. Avec des mesures de cybersécurité, une obligation de signalement des incidents et la responsabilité du conseil d’administration."],
    [`<b>SCAS:</b> NIS2-compliancecheck, ISO 27001 of CyberFundamentals als basis, en een meldprocedure met vroege waarschuwing binnen 24 uur.`, `<b>SCAS:</b> NIS2 compliance check, ISO 27001 or CyberFundamentals as a basis, and a reporting procedure with early warning within 24 hours.`, `<b>SCAS :</b> contrôle de conformité NIS2, ISO 27001 ou CyberFundamentals comme base, et une procédure de signalement avec alerte précoce dans les 24 heures.`],
    ["Digital Operational Resilience Act, sinds 17 januari 2025", "Digital Operational Resilience Act, since 17 January 2025", "Digital Operational Resilience Act, depuis le 17 janvier 2025"],
    ["Voor financiële entiteiten zoals banken, verzekeraars, beleggingsondernemingen en pensioenfondsen: ICT-risicobeheer, melding van ICT-incidenten, weerbaarheidstesten en beheer van ICT-dienstverleners.", "For financial entities such as banks, insurers, investment firms and pension funds: ICT risk management, reporting of ICT incidents, resilience testing and management of ICT service providers.", "Pour les entités financières telles que les banques, les assureurs, les entreprises d’investissement et les fonds de pension : gestion des risques TIC, déclaration des incidents TIC, tests de résilience et gestion des prestataires TIC."],
    [`<b>SCAS:</b> DORA-gapanalyse, opzet van het ICT-risicobeheerkader en opvolging van ICT-dienstverleners.`, `<b>SCAS:</b> DORA gap analysis, set-up of the ICT risk management framework and follow-up of ICT service providers.`, `<b>SCAS :</b> analyse des écarts DORA, mise en place du cadre de gestion des risques TIC et suivi des prestataires TIC.`],
    ["FSMA en KSZ", "FSMA and KSZ", "FSMA et KSZ"],
    ["Deugdelijk bestuur en informatieveiligheid bij pensioenfondsen", "Sound governance and information security at pension funds", "Gouvernance saine et sécurité de l’information dans les fonds de pension"],
    ["Voor instellingen voor bedrijfspensioenvoorziening: sleutelfuncties zoals interne audit en risicobeheer, en de vereisten van de KSZ voor informatieveiligheid.", "For institutions for occupational retirement provision: key functions such as internal audit and risk management, and the KSZ requirements for information security.", "Pour les institutions de retraite professionnelle : fonctions clés telles que l’audit interne et la gestion des risques, et exigences de la KSZ en matière de sécurité de l’information."],
    [`<b>SCAS:</b> interne auditor, risk manager, DPO en informatieveiligheidsconsulent.`, `<b>SCAS:</b> internal auditor, risk manager, DPO and information security consultant.`, `<b>SCAS :</b> auditeur interne, risk manager, DPO et consultant en sécurité de l’information.`],
    [`Pensioenfondsen <span class="arrow"></span>`, `Pension funds <span class="arrow"></span>`, `Fonds de pension <span class="arrow"></span>`],
    ["Geneesmiddelen en voedselveiligheid", "Medicines and food safety", "Médicaments et sécurité alimentaire"],
    ["Voor apotheken, groothandels en distributeurs van geneesmiddelen: Good Distribution Practice en de eisen van het FAGG, en voor voedingsproducten die van het FAVV.", "For pharmacies, wholesalers and distributors of medicines: Good Distribution Practice and the requirements of the FAGG, and for food products the FAVV.", "Pour les pharmacies, grossistes et distributeurs de médicaments : Good Distribution Practice et exigences du FAGG, et pour les produits alimentaires, celles du FAVV."],
    [`<b>SCAS:</b> GDP-audits en -advies, compliance-audits voor FAGG en FAVV.`, `<b>SCAS:</b> GDP audits and advice, compliance audits for FAGG and FAVV.`, `<b>SCAS :</b> audits et conseils GDP, audits de conformité pour le FAGG et le FAVV.`],
    ["Assurance over uitbestede processen", "Assurance on outsourced processes", "Assurance sur les processus externalisés"],
    ["Voor dienstverleners waarvan de processen de financiële verslaggeving van hun klanten raken, zoals loonverwerking, pensioenadministratie of IT-beheer.", "For service providers whose processes affect their clients’ financial reporting, such as payroll processing, pension administration or IT management.", "Pour les prestataires de services dont les processus ont un impact sur le reporting financier de leurs clients, comme le traitement des salaires, l’administration des pensions ou la gestion informatique."],
    [`<b>SCAS:</b> voorbereiding van een ISAE 3402-rapport: processen, risico's en interne controles in kaart.`, `<b>SCAS:</b> preparation of an ISAE 3402 report: mapping of processes, risks and internal controls.`, `<b>SCAS :</b> préparation d’un rapport ISAE 3402 : cartographie des processus, des risques et des contrôles internes.`],
    ["Voor logistieke dienstverleners in de chemische sector: transport, tankcleaning en opslag.", "For logistics service providers in the chemical sector: transport, tank cleaning and storage.", "Pour les prestataires logistiques du secteur chimique : transport, nettoyage de citernes et stockage."],
    [`<b>SCAS:</b> SQAS-managementsysteem en voorbereiding op het assessment (Core, Transport Service, Tank Cleaning, Warehouse).`, `<b>SCAS:</b> SQAS management system and preparation for the assessment (Core, Transport Service, Tank Cleaning, Warehouse).`, `<b>SCAS :</b> système de management SQAS et préparation à l’évaluation (Core, Transport Service, Tank Cleaning, Warehouse).`],
    [`Managementsystemen <span class="arrow"></span>`, `Management systems <span class="arrow"></span>`, `Systèmes de management <span class="arrow"></span>`],
    ["Aanbevolen", "Recommended", "Recommandé"],
    ["Risicomanagement en bedrijfscontinuïteit", "Risk management and business continuity", "Gestion des risques et continuité d’activité"],
    ["Geen verplichting, maar een sterke basis onder elk kader: een vaste methode voor risicoanalyse en een plan om kritieke activiteiten draaiende te houden.", "No obligation, but a strong basis under every framework: a fixed method for risk analysis and a plan to keep critical activities running.", "Pas d’obligation, mais une base solide pour chaque référentiel : une méthode fixe d’analyse des risques et un plan pour maintenir les activités critiques en fonctionnement."],
    [`<b>SCAS:</b> risicoraamwerk, business continuity management (BCM) en disaster recovery planning (DRP).`, `<b>SCAS:</b> risk framework, business continuity management (BCM) and disaster recovery planning (DRP).`, `<b>SCAS :</b> cadre de risques, gestion de la continuité d’activité (BCM) et planification de reprise après sinistre (DRP).`],
    [`Bespreek uw kaders <span class="arrow"></span>`, `Discuss your frameworks <span class="arrow"></span>`, `Parlons de vos référentiels <span class="arrow"></span>`],
    ["Indicatief, geen juridisch advies. Of een kader van toepassing is, hangt af van uw sector, omvang en activiteiten.", "Indicative, not legal advice. Whether a framework applies depends on your sector, size and activities.", "Indicatif, pas un avis juridique. L’application d’un référentiel dépend de votre secteur, de votre taille et de vos activités."],
    ["Van verplichting naar beheersing", "From obligation to control", "De l’obligation à la maîtrise"],
    ["Eén aanpak voor alle kaders, zodat u niet bij elke nieuwe regel opnieuw begint.", "One approach for all frameworks, so that you don’t start from scratch with every new rule.", "Une seule approche pour tous les référentiels, afin de ne pas repartir de zéro à chaque nouvelle règle."],
    ["Compliance-register", "Compliance register", "Registre de conformité"],
    ["Alle wetten, normen en klanteneisen die voor u gelden in één register, met bron en eigenaar.", "All laws, standards and customer requirements that apply to you in one register, with source and owner.", "Toutes les lois, normes et exigences clients qui vous concernent dans un seul registre, avec source et responsable."],
    ["Risicoanalyse", "Risk analysis", "Analyse des risques"],
    ["Per verplichting en per proces: wat kan misgaan, hoe waarschijnlijk is het en wat is de impact?", "Per obligation and per process: what could go wrong, how likely is it and what is the impact?", "Par obligation et par processus : que peut-il mal tourner, quelle est la probabilité et quel est l’impact ?"],
    ["Maatregelen met eigenaar, deadline en status, opgevolgd in een statusdashboard.", "Measures with owner, deadline and status, followed up in a status dashboard.", "Mesures avec responsable, échéance et statut, suivies dans un tableau de bord d’état."],
    ["Toetsing", "Testing", "Contrôle"],
    ["Periodieke compliancechecks en interne audits, met rapportering aan directie of raad van bestuur.", "Periodic compliance checks and internal audits, with reporting to management or the board.", "Contrôles de conformité périodiques et audits internes, avec rapport à la direction ou au conseil d’administration."],
    ["Risicomatrix", "Risk matrix", "Matrice des risques"],
    ["Uw risico's op één blad", "Your risks on one page", "Vos risques sur une seule page"],
    ["Elk risico krijgt een score voor kans en impact. Zo ziet het management in één oogopslag waar de prioriteiten liggen. Beweeg over een risico voor details.", "Each risk receives a score for likelihood and impact. This way management sees at a glance where the priorities lie. Hover over a risk for details.", "Chaque risque reçoit un score de probabilité et d’impact. Ainsi, la direction voit d’un coup d’œil où se situent les priorités. Survolez un risque pour les détails."],
    ["Risicomatrix van vijf op vijf met zes voorbeeldrisico's", "Five-by-five risk matrix with six example risks", "Matrice des risques 5 × 5 avec six risques d’exemple"],
    ["Risiconiveaus", "Risk levels", "Niveaux de risque"],
    ["Risico", "Risk", "Risque"],
    ["Maatregel", "Measure", "Mesure"],
    ["Fictief voorbeeld. Score = kans × impact, elk op een schaal van 1 tot 5.", "Fictitious example. Score = likelihood × impact, each on a scale of 1 to 5.", "Exemple fictif. Score = probabilité × impact, chacun sur une échelle de 1 à 5."],
    ["Rollen die SCAS voor u opneemt", "Roles that SCAS takes on for you", "Rôles assumés par SCAS pour vous"],
    ["Risk manager", "Risk manager", "Risk manager"],
    ["Identificatie, opvolging en rapportering van risico's, onder meer voor een pensioenfonds.", "Identification, follow-up and reporting of risks, including for a pension fund.", "Identification, suivi et reporting des risques, notamment pour un fonds de pension."],
    ["DPO", "DPO", "DPO"],
    ["Toezicht op de bescherming van persoonsgegevens, als externe DPO.", "Oversight of the protection of personal data, as an external DPO.", "Surveillance de la protection des données à caractère personnel, en tant que DPO externe."],
    ["Informatieveiligheidsconsulent", "Information security consultant", "Consultant en sécurité de l’information"],
    ["Advies en toezicht op informatieveiligheid volgens de vereisten van de KSZ.", "Advice and oversight on information security in line with the KSZ requirements.", "Conseil et contrôle de la sécurité de l’information conformément aux exigences de la KSZ."],
    ["Preventieadviseur", "Prevention advisor", "Conseiller en prévention"],
    ["Niveau 3, voor de welzijnswetgeving, het preventieplan en de risicoanalyses.", "Level 3, for the wellbeing legislation, the prevention plan and the risk analyses.", "Niveau 3, pour la législation sur le bien-être, le plan de prévention et les analyses de risques."],
    ["Compliance-auditor", "Compliance auditor", "Auditeur conformité"],
    ["Toetsing aan FSMA, FAGG, FAVV, GDP, ISO 27001 en NIS2.", "Assessment against FSMA, FAGG, FAVV, GDP, ISO 27001 and NIS2.", "Contrôle au regard de la FSMA, du FAGG, du FAVV, de la GDP, de l’ISO 27001 et de la NIS2."],
    ["Compliance framework manager", "Compliance framework manager", "Compliance framework manager"],
    ["Eén compliancekader over meerdere landen, zoals bij ABB E-Mobility.", "One compliance framework across several countries, such as at ABB E-Mobility.", "Un seul cadre de conformité pour plusieurs pays, comme chez ABB E-Mobility."],
    ["Op maat, pragmatisch en betrokken", "Tailored, pragmatic and committed", "Sur mesure, pragmatique et engagé"],
    ["Elke opdracht start bij uw organisatie: uw processen, uw risico's en uw ambities. Daarna volgen een helder plan, zichtbare vooruitgang en een rapport waarmee u verder kunt.", "Every assignment starts with your organisation: your processes, your risks and your ambitions. A clear plan, visible progress and a report you can build on then follow.", "Chaque mission part de votre organisation : vos processus, vos risques et vos ambitions. Suivent ensuite un plan clair, des progrès visibles et un rapport qui vous permet d’aller plus loin."],
    ["Afgestemd op uw organisatie en op uw huidige en toekomstige noden. Het systeem groeit mee met uw bedrijf.", "Tailored to your organisation and to your current and future needs. The system grows along with your business.", "Adapté à votre organisation et à vos besoins actuels et futurs. Le système évolue avec votre entreprise."],
    ["Minimale, heldere documentatie: less is more. Een praktische implementator die op kantoor en op de werkvloer werkt.", "Minimal, clear documentation: less is more. A practical implementer who works in the office and on the shop floor.", "Une documentation minimale et claire : less is more. Un implémentateur pragmatique qui travaille au bureau comme sur le terrain."],
    ["Echt engagement voor uw organisatie: teams sensibiliseren, de meerwaarde tonen en meewerken als teamspeler.", "Genuine commitment to your organisation: raising awareness within teams, showing added value and working together as a team player.", "Un véritable engagement envers votre organisation : sensibiliser les équipes, démontrer la valeur ajoutée et collaborer en équipe."],
    ["Kristalheldere rapportering", "Crystal-clear reporting", "Un reporting limpide"],
    ["Elke opdracht wordt opgevolgd in een statusdashboard en afgesloten met een heldere, bruikbare rapportering. Zo zijn vooruitgang, bevindingen en volgende stappen altijd transparant voor het management.", "Every assignment is followed up in a status dashboard and closed with clear, usable reporting. This way progress, findings and next steps are always transparent to management.", "Chaque mission est suivie dans un tableau de bord d’état et clôturée par un reporting clair et exploitable. Ainsi, l’avancement, les constats et les prochaines étapes sont toujours transparents pour la direction."],
    ["Voorbeeld · statusdashboard", "Example · status dashboard", "Exemple · tableau de bord d’état"],
    ["Implementatie ISO 9001 bij een fictieve klant", "Implementation of ISO 9001 at a fictitious client", "Mise en œuvre de l’ISO 9001 chez un client fictif"],
    ["acties afgerond", "actions completed", "actions terminées"],
    ["Van 14 acties: 8 afgerond, 3 lopend, 2 gepland, 1 vertraagd", "Of 14 actions: 8 completed, 3 in progress, 2 planned, 1 delayed", "Sur 14 actions : 8 terminées, 3 en cours, 2 planifiées, 1 en retard"],
    [`<i class="seg-good"></i>Afgerond`, `<i class="seg-good"></i>Completed`, `<i class="seg-good"></i>Terminé`],
    [`<i class="seg-run"></i>Lopend`, `<i class="seg-run"></i>In progress`, `<i class="seg-run"></i>En cours`],
    [`<i class="seg-plan"></i>Gepland`, `<i class="seg-plan"></i>Planned`, `<i class="seg-plan"></i>Planifié`],
    [`<i class="seg-warn"></i>Vertraagd`, `<i class="seg-warn"></i>Delayed`, `<i class="seg-warn"></i>En retard`],
    ["Afgerond", "Completed", "Terminé"],
    ["Lopend", "In progress", "En cours"],
    ["Gepland", "Planned", "Planifié"],
    ["Vertraagd", "Delayed", "En retard"],
    ["Actie", "Action", "Action"],
    ["Eigenaar", "Owner", "Responsable"],
    ["Deadline", "Deadline", "Échéance"],
    ["Status", "Status", "Statut"],
    ["Contextmatrix en belanghebbenden", "Context matrix and stakeholders", "Matrice de contexte et parties intéressées"],
    ["Directie", "Management", "Direction"],
    ["Proceseigenaars", "Process owners", "Propriétaires de processus"],
    ["Procesmodel met narratives (Visio)", "Process model with narratives (Visio)", "Modèle de processus avec narratifs (Visio)"],
    ["Risicoanalyse en actieplan", "Risk analysis and action plan", "Analyse des risques et plan d’actions"],
    ["Kwaliteitsmanager", "Quality manager", "Responsable qualité"],
    ["Opleidingsmatrix en bewustwording", "Training matrix and awareness", "Matrice de formation et sensibilisation"],
    ["HR", "HR", "RH"],
    ["Driejarig intern auditprogramma", "Three-year internal audit programme", "Programme d’audit interne sur trois ans"],
    ["Fictief voorbeeld: 6 van de 14 acties getoond.", "Fictitious example: 6 of the 14 actions shown.", "Exemple fictif : 6 des 14 actions affichées."],
    ["Kurt Somers, auditor én implementator", "Kurt Somers, auditor and implementer", "Kurt Somers, auditeur et implémentateur"],
    ["Bestuurder van SCAS, gevestigd in Vorselaar. Gespecialiseerd in de implementatie, het onderhoud en de audit van geïntegreerde managementsystemen.", "Director of SCAS, based in Vorselaar. Specialised in the implementation, maintenance and audit of integrated management systems.", "Administrateur de SCAS, établi à Vorselaar. Spécialisé dans la mise en œuvre, le maintien et l’audit de systèmes de management intégrés."],
    ["Opleidingen en certificaten", "Training and certificates", "Formations et certifications"],
    ["Kurt Somers studeerde handelswetenschappen met een specialisatie in IT-management, volgde een postgraduaat verzekeringswezen en behaalde een bachelor logistiek. In zijn loopbaan was hij onder meer expediteur en lijnmanager, ERP-consultant, business analist, projectmanager, managementconsultant, kwaliteitsmanager en audit manager. Die brede achtergrond helpt om processen te begrijpen zoals ze in de praktijk lopen.", "Kurt Somers studied business administration with a specialisation in IT management, completed a postgraduate in insurance and obtained a bachelor’s degree in logistics. Over his career he has worked, among other roles, as a freight forwarder and line manager, ERP consultant, business analyst, project manager, management consultant, quality manager and audit manager. That broad background helps him understand processes the way they really work in practice.", "Kurt Somers a étudié les sciences de gestion, avec une spécialisation en management informatique, a suivi un postgraduat en assurances et obtenu un bachelor en logistique. Au cours de sa carrière, il a notamment été expéditeur et manager de ligne, consultant ERP, business analyst, chef de projet, consultant en management, responsable qualité et audit manager. Ce large bagage l’aide à comprendre les processus tels qu’ils fonctionnent réellement sur le terrain."],
    ["Sinds 2010 auditeert hij managementsystemen, sinds 2020 ook als certificatie-auditor voor DNV Belgium. Daarnaast neemt hij interim rollen op als kwaliteitsmanager, ISMS-manager en EHS-officer, en vervult hij sleutelfuncties voor pensioenfondsen.", "Since 2010 he has audited management systems, and since 2020 also as a certification auditor for DNV Belgium. He also takes on interim roles as quality manager, ISMS manager and EHS officer, and fulfils key functions for pension funds.", "Depuis 2010, il audite des systèmes de management et, depuis 2020, également en qualité d’auditeur de certification pour DNV Belgium. Il assure par ailleurs des missions intérimaires de responsable qualité, de responsable SMSI et d’officier EHS, et remplit des fonctions clés pour des fonds de pension."],
    ["Met SCAS brengt hij die rollen samen: een auditor die weet hoe implementatie werkt, en een implementator die weet waar een auditor naar kijkt.", "With SCAS he brings these roles together: an auditor who knows how implementation works, and an implementer who knows what an auditor looks at.", "Avec SCAS, il réunit ces rôles : un auditeur qui sait comment fonctionne une mise en œuvre, et un implémentateur qui sait ce qu’un auditeur examine."],
    [`Bekijk het LinkedIn-profiel <span class="arrow"></span>`, `View the LinkedIn profile <span class="arrow"></span>`, `Voir le profil LinkedIn <span class="arrow"></span>`],
    ["Kurt Somers", "Kurt Somers", "Kurt Somers"],
    ["Master Handelswetenschappen, IT-management (Lessius / Thomas More, Antwerpen)", "Master in Business Economics, IT management (Lessius / Thomas More, Antwerp)", "Master en sciences de gestion, management informatique (Lessius / Thomas More, Anvers)"],
    ["Postgraduaat Verzekeringswezen (KU Leuven)", "Postgraduate in Insurance (KU Leuven)", "Postgraduat en assurances (KU Leuven)"],
    ["Professionele bachelor Logistiek (HIK / Thomas More, Geel)", "Professional bachelor in Logistics (HIK / Thomas More, Geel)", "Bachelor professionnel en logistique (HIK / Thomas More, Geel)"],
    ["Algemeen", "General", "Général"],
    ["ISO 9001 Lead Auditor (SGS Academy, 2015, IRCA)", "ISO 9001 Lead Auditor (SGS Academy, 2015, IRCA)", "ISO 9001 Lead Auditor (SGS Academy, 2015, IRCA)"],
    ["ISO 14001 Lead Auditor (DNV, 2020, IRCA)", "ISO 14001 Lead Auditor (DNV, 2020, IRCA)", "ISO 14001 Lead Auditor (DNV, 2020, IRCA)"],
    ["ISO 27001 Lead Auditor (BSI, 2019, IRCA)", "ISO 27001 Lead Auditor (BSI, 2019, IRCA)", "ISO 27001 Lead Auditor (BSI, 2019, IRCA)"],
    ["ISO 19011 – Richtlijnen voor audits (Amelior, 2011)", "ISO 19011 – Guidelines for audits (Amelior, 2011)", "ISO 19011 – Lignes directrices pour les audits (Amelior, 2011)"],
    ["Transitie ISO 9001:2015 en ISO 14001:2015 (SGS)", "Transition to ISO 9001:2015 and ISO 14001:2015 (SGS)", "Transition vers l’ISO 9001:2015 et l’ISO 14001:2015 (SGS)"],
    ["VCA-auditor en -coördinator", "VCA auditor and coordinator", "Auditeur et coordinateur VCA"],
    ["Veiligheid en informatie", "Safety and information", "Sécurité et information"],
    ["VCA VOL, geldig tot 02/2034", "VCA VOL, valid until 02/2034", "VCA VOL, valable jusqu’au 02/2034"],
    ["Behaviour Based Safety (Truckador)", "Behaviour Based Safety (Truckador)", "Behaviour Based Safety (Truckador)"],
    ["Cybersecurity Analyst (Syntra, 2025–2026)", "Cybersecurity Analyst (Syntra, 2025–2026)", "Cybersecurity Analyst (Syntra, 2025–2026)"],
    ["LIFO – Life Orientation (Ricoh Academy)", "LIFO – Life Orientation (Ricoh Academy)", "LIFO – Life Orientation (Ricoh Academy)"],
    ["Zes redenen om met SCAS te werken", "Six reasons to work with SCAS", "Six raisons de travailler avec SCAS"],
    ["Auditor én implementator", "Auditor and implementer", "Auditeur et implémentateur"],
    ["Brede auditervaring aan beide kanten van de auditafel, als certificatieauditor en als implementator van managementsystemen.", "Broad audit experience on both sides of the audit table, as a certification auditor and as an implementer of management systems.", "Une large expérience de l’audit, des deux côtés de la table, comme auditeur de certification et comme implémentateur de systèmes de management."],
    ["Eén aanspreekpunt", "One point of contact", "Un interlocuteur unique"],
    ["Voor kwaliteit, milieu, informatieveiligheid, veiligheid en energie, met een geïntegreerde en samenhangende aanpak.", "For quality, environment, information security, safety and energy, with an integrated and coherent approach.", "Pour la qualité, l’environnement, la sécurité de l’information, la sécurité et l’énergie, avec une approche intégrée et cohérente."],
    ["Gericht op resultaat, met een efficiënte en werkbare aanpak en enkel de benodigde documentatie.", "Focused on results, with an efficient and workable approach and only the documentation that is needed.", "Axé sur les résultats, avec une approche efficace et praticable et uniquement la documentation nécessaire."],
    ["Ingebed in uw team", "Embedded in your team", "Intégré à votre équipe"],
    ["Werkt op kantoor en op de werkvloer, met een hands-on benadering en oog voor de betrokkenheid en ontwikkeling van uw medewerkers.", "Works in the office and on the shop floor, with a hands-on approach and attention to the involvement and development of your employees.", "Travaille au bureau comme sur le terrain, avec une approche concrète et une attention portée à l’engagement et au développement de vos collaborateurs."],
    ["Transparant", "Transparent", "Transparent"],
    ["Heldere en tijdige rapportering met een overzichtelijk statusdashboard over voortgang, bevindingen en acties.", "Clear and timely reporting with a well-organised status dashboard on progress, findings and actions.", "Un reporting clair et ponctuel, avec un tableau de bord d’état lisible sur l’avancement, les constats et les actions."],
    ["Breed inzetbaar", "Widely deployable", "Polyvalent"],
    ["Van kmo tot multinational en van lokaal tot internationaal, in diverse sectoren en landen (nationaal – internationaal).", "From SME to multinational, and from local to international, in various sectors and countries (national – international).", "De la PME à la multinationale, du local à l’international, dans divers secteurs et pays (national – international)."],
    ["ISO-zelfscan", "ISO self-scan", "Autoscan ISO"],
    ["Veertien vragen over de zeven hoofdstukken die alle ISO-normen voor managementsystemen delen. U ziet meteen waar uw systeem sterk staat en waar de grootste winst ligt.", "Fourteen questions about the seven chapters that all ISO management system standards share. You immediately see where your system is strong and where the greatest gains lie.", "Quatorze questions sur les sept chapitres que partagent toutes les normes ISO de systèmes de management. Vous voyez immédiatement où votre système est solide et où se trouvent les plus grands gains."],
    ["Voor welke norm vult u de scan in?", "Which standard are you completing the scan for?", "Pour quelle norme remplissez-vous l’autoscan ?"],
    ["Uw resultaat", "Your result", "Votre résultat"],
    ["Voorbeeldresultaat. Uw eigen profiel verschijnt zodra u antwoordt.", "Example result. Your own profile appears as soon as you answer.", "Exemple de résultat. Votre propre profil apparaît dès que vous répondez."],
    ["Radargrafiek met de score per hoofdstuk", "Radar chart with the score per chapter", "Graphique radar avec le score par chapitre"],
    ["Score per hoofdstuk", "Score per chapter", "Score par chapitre"],
    ["Waar de grootste winst ligt", "Where the greatest gains lie", "Où se trouvent les plus grands gains"],
    ["Bespreek dit resultaat", "Discuss this result", "Discuter de ce résultat"],
    ["Opnieuw beginnen", "Start again", "Recommencer"],
    ["Indicatief, geen formele audit. Uw antwoorden blijven in uw browser; er wordt niets verstuurd.", "Indicative, not a formal audit. Your answers stay in your browser; nothing is sent.", "Indicatif, pas un audit formel. Vos réponses restent dans votre navigateur ; aucune donnée n’est envoyée."],
    ["Contact", "Contact", "Contact"],
    ["Laten we kennismaken", "Let’s get acquainted", "Faisons connaissance"],
    ["Vertel kort waar u staat. Kurt neemt persoonlijk contact met u op voor een vrijblijvend gesprek, bij u ter plaatse of telefonisch.", "Briefly tell us where you stand. Kurt will contact you personally for a no-obligation conversation, on site or by phone.", "Dites-nous brièvement où vous en êtes. Kurt vous contactera personnellement pour un entretien sans engagement, sur site ou par téléphone."],
    ["Naam", "Name", "Nom"],
    [`Organisatie <small>(optioneel)</small>`, `Organisation <small>(optional)</small>`, `Organisation <small>(facultatif)</small>`],
    ["E-mailadres", "Email address", "Adresse e-mail"],
    [`Telefoon <small>(optioneel)</small>`, `Phone <small>(optional)</small>`, `Téléphone <small>(facultatif)</small>`],
    ["Waarover gaat het?", "What is it about?", "De quoi s’agit-il ?"],
    ["Implementatie van een managementsysteem", "Implementation of a management system", "Mise en œuvre d’un système de management"],
    ["EHS en preventie", "EHS and prevention", "EHS et prévention"],
    ["Interim management", "Interim management", "Management intérimaire"],
    ["Pensioenfonds", "Pension fund", "Fonds de pension"],
    ["Risk &amp; compliance", "Risk &amp; compliance", "Risque &amp; conformité"],
    ["Resultaat van de zelfscan", "Result of the self-scan", "Résultat de l’autoscan"],
    ["Iets anders", "Something else", "Autre chose"],
    ["Uw vraag", "Your question", "Votre question"],
    ["Bijvoorbeeld: we willen volgend jaar ISO 9001 behalen en zoeken begeleiding.", "For example: we want to achieve ISO 9001 next year and are looking for support.", "Par exemple : nous souhaitons obtenir l’ISO 9001 l’an prochain et cherchons un accompagnement."],
    [`Ik heb de <a href="#privacy">privacyverklaring</a> gelezen.`, `I have read the <a href="#privacy">privacy statement</a>.`, `J’ai lu la <a href="#privacy">déclaration de confidentialité</a>.`],
    ["privacyverklaring", "privacy statement", "déclaration de confidentialité"],
    ["Verstuur uw vraag", "Send your question", "Envoyer votre question"],
    ["Prototype: dit formulier verstuurt nog niets.", "Prototype: this form does not send anything yet.", "Prototype : ce formulaire n’envoie encore rien."],
    ["Bedankt voor uw bericht", "Thank you for your message", "Merci pour votre message"],
    ["In de definitieve website komt uw vraag hier rechtstreeks bij Kurt terecht. In dit prototype is niets verstuurd.", "On the final website your question will go directly to Kurt. Nothing has been sent in this prototype.", "Sur le site définitif, votre question arrivera directement chez Kurt. Dans ce prototype, rien n’a été envoyé."],
    ["Nieuw bericht", "New message", "Nouveau message"],
    ["Contactpersoon", "Contact person", "Personne de contact"],
    [`<b>Kurt Somers</b>, bestuurder`, `<b>Kurt Somers</b>, director`, `<b>Kurt Somers</b>, administrateur`],
    ["Bedrijf", "Company", "Entreprise"],
    [`SCAS GCV · Somers Consulting &amp; Auditing Services<br>Bergstraat 30, 2290 Vorselaar, België`, `SCAS GCV · Somers Consulting &amp; Auditing Services<br>Bergstraat 30, 2290 Vorselaar, Belgium`, `SCAS GCV · Somers Consulting &amp; Auditing Services<br>Bergstraat 30, 2290 Vorselaar, Belgique`],
    ["Open in Google Maps", "Open in Google Maps", "Ouvrir dans Google Maps"],
    ["Telefoon", "Phone", "Téléphone"],
    ["Kopieer", "Copy", "Copier"],
    ["E-mail", "Email", "E-mail"],
    ["Ondernemingsnummer", "Company number", "Numéro d’entreprise"],
    [`Ondernemingsnummer<b>0636.828.853</b>`, `Company number<b>0636.828.853</b>`, `Numéro d’entreprise<b>0636.828.853</b>`],
    ["0 van 14 vragen beantwoord", "0 of 14 questions answered", "0 sur 14 questions répondues"],
    ["Plan een kennismaking", "Schedule an introduction", "Planifier une prise de contact"],
    ["Vertel wat u wenst. Kurt denkt mee aan een pragmatische oplossing.", "Tell us what you need. Kurt thinks along about a pragmatic solution.", "Dites-nous ce que vous souhaitez. Kurt réfléchit avec vous à une solution pragmatique."],
    ["Een vrijblijvend kennismakingsgesprek, bij u ter plaatse of telefonisch.", "A no-obligation introductory conversation, on site or by phone.", "Un premier entretien sans engagement, sur site ou par téléphone."],
    ["Privacy", "Privacy", "Vie privée"],
    ["Privacyverklaring", "Privacy statement", "Déclaration de confidentialité"],
    [`Hoe SCAS omgaat met de gegevens die u via deze website bezorgt. <span class="todo">Ontwerp, te valideren</span>`, `How SCAS handles the data you provide through this website. <span class="todo">Draft, to be validated</span>`, `Comment SCAS traite les données que vous transmettez via ce site. <span class="todo">Projet, à valider</span>`],
    ["Ontwerp, te valideren", "Draft, to be validated", "Projet, à valider"],
    ["Wie is verantwoordelijk?", "Who is responsible?", "Qui est responsable ?"],
    ["SCAS GCV, Bergstraat 30, 2290 Vorselaar, ondernemingsnummer 0636.828.853, e-mail info@scas.be.", "SCAS GCV, Bergstraat 30, 2290 Vorselaar, company number 0636.828.853, email info@scas.be.", "SCAS GCV, Bergstraat 30, 2290 Vorselaar, numéro d’entreprise 0636.828.853, e-mail info@scas.be."],
    ["Welke gegevens?", "Which data?", "Quelles données ?"],
    ["De gegevens die u via het contactformulier of per e-mail bezorgt: naam, organisatie, e-mailadres, telefoonnummer en uw bericht. De zelfscan verwerkt geen persoonsgegevens: uw antwoorden blijven in uw browser.", "The data you provide via the contact form or by email: name, organisation, email address, telephone number and your message. The self-scan does not process personal data: your answers remain in your browser.", "Les données que vous transmettez via le formulaire de contact ou par e-mail : nom, organisation, adresse e-mail, numéro de téléphone et votre message. L’autoscan ne traite aucune donnée à caractère personnel : vos réponses restent dans votre navigateur."],
    ["Waarvoor?", "What for?", "Dans quel but ?"],
    ["Om uw vraag te beantwoorden en, als u dat wenst, een samenwerking voor te bereiden. Rechtsgrond: maatregelen op uw verzoek voorafgaand aan een overeenkomst en het gerechtvaardigd belang om op vragen te antwoorden (artikel 6.1.b en 6.1.f AVG).", "To answer your question and, if you wish, to prepare a collaboration. Legal basis: measures at your request prior to a contract, and the legitimate interest in answering questions (Article 6.1.b and 6.1.f GDPR).", "Pour répondre à votre question et, si vous le souhaitez, préparer une collaboration. Base juridique : mesures prises à votre demande préalablement à un contrat, et intérêt légitime à répondre aux questions (article 6.1.b et 6.1.f RGPD)."],
    ["Hoe lang?", "How long?", "Pendant combien de temps ?"],
    ["Niet langer dan nodig: maximaal twee jaar na het laatste contact, tenzij er een samenwerking volgt.", "No longer than necessary: at most two years after the last contact, unless a collaboration follows.", "Pas plus longtemps que nécessaire : deux ans au maximum après le dernier contact, sauf si une collaboration s’ensuit."],
    ["Met wie worden ze gedeeld?", "With whom are they shared?", "Avec qui sont-elles partagées ?"],
    ["Uw gegevens worden niet verkocht of doorgegeven. Enkel de hosting- en e-maildienstverlener verwerkt ze, als verwerker en binnen de Europese Unie.", "Your data is not sold or passed on. Only the hosting and email service provider processes it, as a processor and within the European Union.", "Vos données ne sont ni vendues ni transmises. Seul le prestataire d’hébergement et de messagerie les traite, en qualité de sous-traitant et au sein de l’Union européenne."],
    ["Cookies", "Cookies", "Cookies"],
    ["Deze website plaatst geen tracking- of advertentiecookies. Bezoekersstatistieken worden, als ze gebruikt worden, zonder cookies en geanonimiseerd verzameld.", "This website places no tracking or advertising cookies. Visitor statistics, if used, are collected without cookies and anonymised.", "Ce site ne place aucun cookie de suivi ni publicitaire. Les statistiques de fréquentation, lorsqu’elles sont utilisées, sont collectées sans cookies et de manière anonymisée."],
    ["Uw rechten", "Your rights", "Vos droits"],
    ["U hebt recht op inzage, verbetering, wissing, beperking, bezwaar en overdraagbaarheid. Stuur hiervoor een e-mail naar info@scas.be of een brief. U kunt ook een klacht indienen bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel.", "You have the right to access, rectification, erasure, restriction, objection and data portability. To exercise these rights, send an email to info@scas.be or a letter. You can also lodge a complaint with the Data Protection Authority, Drukpersstraat 35, 1000 Brussels.", "Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité. Pour l’exercer, envoyez un e-mail à info@scas.be ou un courrier. Vous pouvez également introduire une réclamation auprès de l’Autorité de protection des données, Drukpersstraat 35, 1000 Bruxelles."],
    ["Alle rechten voorbehouden", "All rights reserved", "Tous droits réservés"],
    ["Deze website gebruikt geen tracking cookies", "This website uses no tracking cookies", "Ce site n’utilise aucun cookie de suivi"],
    ["Risk &amp; Compliance", "Risk &amp; Compliance", "Risk &amp; Compliance"],
    ["Informatieveiligheid &amp; privacy", "Information security &amp; privacy", "Sécurité de l’information &amp; vie privée"],
    ["Informatieveiligheid &amp; Privacy", "Information security &amp; Privacy", "Sécurité de l’information &amp; Privacy"],
    ["EHS &amp; Preventie", "EHS &amp; Prevention", "EHS &amp; Prévention"],
    ["Interim Management", "Interim Management", "Management intérimaire"],
    ["Over", "About", "À propos"],
    ["Over SCAS", "About SCAS", "À propos de SCAS"],
    ["SCAS implementeert en auditeert geïntegreerde managementsystemen: ISO 9001, 14001, 27001, 45001 en 50001. Pragmatisch, op maat en met auditervaring sinds 2010.", "SCAS implements and audits integrated management systems: ISO 9001, 14001, 27001, 45001 and 50001. Pragmatic, tailored and with audit experience since 2010.", "SCAS met en place et audite des systèmes de management intégrés : ISO 9001, 14001, 27001, 45001 et 50001. Pragmatique, sur mesure et avec une expérience d’audit depuis 2010."],
    ["ISO 19011 · ISO-managementsystemen · FSMA · FAGG · FAVV · GDP", "ISO 19011 · ISO management systems · FSMA · FAGG · FAVV · GDP", "ISO 19011 · systèmes de management ISO · FSMA · FAGG · FAVV · GDP"],
    ["ISO 45001 · VCA** · EHS Compliance · Welzijn op het werk", "ISO 45001 · VCA** · EHS Compliance · Wellbeing at work", "ISO 45001 · VCA** · EHS Compliance · Bien-être au travail"],
    ["Welzijnswet · VCA** · NIS2 · DORA · GDPR · GDP · FSMA · ISAE 3402 · ISO 31000", "Wellbeing Act · VCA** · NIS2 · DORA · GDPR · GDP · FSMA · ISAE 3402 · ISO 31000", "Loi bien-être · VCA** · NIS2 · DORA · GDPR · GDP · FSMA · ISAE 3402 · ISO 31000"],
    ["Home", "Home", "Accueil"],
    ["VCA** en ISO 45001", "VCA** and ISO 45001", "VCA** et ISO 45001"],
    ["GDP, FAGG en FAVV", "GDP, FAGG and FAVV", "GDP, FAGG et FAVV"],
    ["ISO 31000 en ISO 22301", "ISO 31000 and ISO 22301", "ISO 31000 et ISO 22301"],
    ["Het verhaal", "The story", "Son parcours"],
  ];
  const VERTALING = new Map(VERTALINGEN.map(([nl, ...talen]) => [nl, talen]));
  const TALEN = ['nl', 'en', 'fr'];
  let LANG = 'nl';
  try {
    const gekozen = new URLSearchParams(location.search).get('lang') || localStorage.getItem('scas-taal');
    if (TALEN.includes(gekozen)) LANG = gekozen;
  } catch (err) { /* geen opslag of geen adres: Nederlands */ }
  document.documentElement.lang = LANG;
  const ontdoen = s => s.replace(/­/g, '');
  function vertaling(sleutel) {
    if (LANG === 'nl') return null;
    const talen = VERTALING.get(sleutel);
    return (talen && talen[LANG === 'en' ? 0 : 1]) || null;
  }
  function vertaal(nl, ...args) {
    const v = vertaling(ontdoen(nl));
    const tekst = v ?? nl;
    return args.length ? tekst.replace(/\{(\d+)\}/g, (m, i) => (i < args.length ? args[i] : m)) : tekst;
  }

  /* ---------------------------------------------------------- vaste teksten van de pagina verzamelen */
  const INLINE = new Set(['A', 'ABBR', 'B', 'BDI', 'BR', 'CITE', 'CODE', 'EM', 'I', 'KBD', 'MARK', 'Q', 'S', 'SMALL', 'SPAN', 'STRONG', 'SUB', 'SUP', 'TIME', 'TSPAN', 'U']);
  const OVERSLAAN = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'TEXTAREA']);
  const ENC = s => s.replace(/&/g, '&amp;').replace(/ /g, '&nbsp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const SLEUTEL = s => ontdoen(s).replace(/\s+/g, ' ').trim();
  const UNITS = [];      // elementen met tekst (en eventueel opmaak), bv. <p>Tekst <strong>vet</strong></p>
  const TEKSTEN = [];    // losse tekstknopen naast een icoon of een kind-element, bv. in een knop
  const ATTRIBUTEN = []; // alt, aria-label, placeholder, title en de meta-beschrijving
  function verzamel(bovenliggend) {
    Array.from(bovenliggend.childNodes).forEach(knoop => {
      if (knoop.nodeType === Node.TEXT_NODE) {
        if (knoop.nodeValue.trim()) TEKSTEN.push({ el: knoop, nl: knoop.nodeValue, sleutel: SLEUTEL(ENC(knoop.nodeValue)) });
        return;
      }
      if (knoop.nodeType !== Node.ELEMENT_NODE || OVERSLAAN.has(knoop.tagName.toUpperCase())) return;
      const eigenTekst = Array.from(knoop.childNodes).some(k => k.nodeType === Node.TEXT_NODE && k.nodeValue.trim());
      const alleenOpmaak = Array.from(knoop.children).every(k => INLINE.has(k.tagName.toUpperCase()));
      if (eigenTekst && alleenOpmaak) UNITS.push({ el: knoop, nl: knoop.innerHTML, sleutel: SLEUTEL(knoop.innerHTML) });
      else verzamel(knoop);
    });
  }
  verzamel(document.body);
  document.querySelectorAll('body *').forEach(el => {
    ['alt', 'aria-label', 'placeholder', 'title'].forEach(naam => {
      const waarde = el.getAttribute(naam);
      if (waarde && waarde.trim()) ATTRIBUTEN.push({ el, naam, nl: waarde, sleutel: SLEUTEL(ENC(waarde)) });
    });
  });
  const beschrijving = document.querySelector('meta[name="description"]');
  if (beschrijving) {
    const waarde = beschrijving.getAttribute('content');
    ATTRIBUTEN.push({ el: beschrijving, naam: 'content', nl: waarde, sleutel: SLEUTEL(ENC(waarde)) });
  }
  function pasVasteTekstAan() {
    UNITS.forEach(u => {
      const html = vertaling(u.sleutel) ?? u.nl;
      if (u.el.innerHTML !== html) u.el.innerHTML = html;
    });
    TEKSTEN.forEach(t => {
      const v = vertaling(t.sleutel);
      t.el.nodeValue = v === null ? t.nl : t.nl.match(/^\s*/)[0] + v + t.nl.match(/\s*$/)[0];
    });
    ATTRIBUTEN.forEach(a => a.el.setAttribute(a.naam, vertaling(a.sleutel) ?? a.nl));
  }

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const SVGNS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs, parent) => {
    const el = document.createElementNS(SVGNS, tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (parent) parent.appendChild(el);
    return el;
  };
  /* ---------------------------------------------------------- tooltip */
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.hidden = true;
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  function showTip(lines, x, y) {
    tip.replaceChildren();
    lines.filter(Boolean).forEach((line, i) => {
      const el = document.createElement(i === 0 ? 'b' : 'span');
      el.textContent = line;
      tip.appendChild(el);
    });
    tip.hidden = false;
    const r = tip.getBoundingClientRect();
    let left = x + 14;
    let top = y + 16;
    if (left + r.width > window.innerWidth - 8) left = x - r.width - 14;
    if (top + r.height > window.innerHeight - 8) top = y - r.height - 14;
    tip.style.left = Math.max(8, left) + 'px';
    tip.style.top = Math.max(8, top) + 'px';
  }
  function hideTip() { tip.hidden = true; }
  function attachTip(el, getLines) {
    el.addEventListener('pointerenter', e => showTip(getLines(), e.clientX, e.clientY));
    el.addEventListener('pointermove', e => showTip(getLines(), e.clientX, e.clientY));
    el.addEventListener('pointerleave', hideTip);
    el.addEventListener('focus', () => {
      const r = el.getBoundingClientRect();
      showTip(getLines(), r.left + r.width / 2, r.bottom);
    });
    el.addEventListener('blur', hideTip);
  }
  window.addEventListener('scroll', hideTip, { passive: true });

  /* ---------------------------------------------------------- router */
  const SERVICE_PAGES = ['managementsystemen', 'audits', 'interim', 'ehs', 'informatieveiligheid', 'pensioenfondsen', 'risk-compliance'];
  const NO_CTA_BAND = ['contact', 'privacy', 'zelfscan'];
  const pages = new Map($$('[data-page]').map(p => [p.dataset.page, p]));
  const menuBtn = $('#menu-btn');
  const mobileNav = $('#mobile-nav');
  const ctaBand = $('#cta-band');
  let pendingTarget = null;
  let firstRender = true;

  function closeMenu() {
    if (!mobileNav) return;
    mobileNav.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  menuBtn.addEventListener('click', () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  function currentRoute() {
    const id = decodeURIComponent(location.hash.slice(1));
    return pages.has(id) ? id : 'home';
  }

  function render() {
    const id = currentRoute();
    pages.forEach((el, key) => { el.hidden = key !== id; });
    const group = SERVICE_PAGES.includes(id) ? 'diensten' : id;
    $$('[data-nav]').forEach(a => {
      if (a.dataset.nav === group) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    ctaBand.hidden = NO_CTA_BAND.includes(id);
    closeMenu();
    hideTip();
    const target = pendingTarget ? document.getElementById(pendingTarget) : null;
    pendingTarget = null;
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    } else if (!firstRender) {
      window.scrollTo(0, 0);
    }
    if (!firstRender) {
      const h1 = pages.get(id).querySelector('h1');
      if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    }
    firstRender = false;
    requestAnimationFrame(drawVisibleRadars);
  }
  window.addEventListener('hashchange', render);

  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (link.dataset.target) pendingTarget = link.dataset.target;
    const sameRoute = href.slice(1) === currentRoute() && (location.hash === href || (!location.hash && href === '#home'));
    if (sameRoute) {
      e.preventDefault();
      if (pendingTarget) { render(); }
      else { closeMenu(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    }
  });

  /* ---------------------------------------------------------- copy buttons */
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const label = btn.querySelector('span') || btn;
    const original = label.textContent;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      label.textContent = vertaal('Gekopieerd');
    } catch (err) {
      const sel = btn.parentElement.querySelector('.sel');
      if (sel) {
        const range = document.createRange();
        range.selectNodeContents(sel);
        const s = window.getSelection();
        s.removeAllRanges();
        s.addRange(range);
      }
      label.textContent = vertaal('Geselecteerd');
    }
    setTimeout(() => { label.textContent = original; }, 1600);
  });

  /* ---------------------------------------------------------- radar chart */
  /* de {…}-stukken in de vragen worden per norm ingevuld (zie renderTekst) */
  const CLAUSES = [
    { nr: 4, short: 'Context', long: 'Context van de organisatie',
      q: ['De interne en externe factoren en de eisen van belanghebbenden die uw {thema} beïnvloeden, zijn in kaart gebracht.',
          'De reikwijdte van uw {systeem} en de processen die erbij horen, zijn vastgelegd.'],
      advies: 'Breng context en belanghebbenden in kaart en leg reikwijdte en processen vast, bijvoorbeeld in een contextmatrix en een procesmodel.' },
    { nr: 5, short: 'Leiderschap', long: 'Leiderschap',
      q: ['De directie draagt het {beleid} zichtbaar uit en stelt de nodige middelen ter beschikking.',
          'Rollen, verantwoordelijkheden en bevoegdheden binnen het systeem zijn toegewezen en gekend.'],
      advies: 'Laat de directie het beleid formeel bekrachtigen en wijs rollen en verantwoordelijkheden expliciet toe.' },
    { nr: 6, short: 'Planning', long: 'Planning',
      q: ['{risico} zijn beoordeeld, met acties die worden opgevolgd.',
          'Er zijn meetbare {doelen}, elk met een plan, een verantwoordelijke en een deadline.'],
      advies: 'Werk een risicoanalyse met actieplan uit en vertaal het beleid naar meetbare doelstellingen.' },
    { nr: 7, short: 'Ondersteuning', long: 'Ondersteuning',
      q: ['Medewerkers zijn competent, kennen hun bijdrage aan {thema} en opleidingen worden geregistreerd.',
          'Documenten en registraties zijn actueel, beheerst en vindbaar, zonder overbodige procedures.'],
      advies: 'Breng competenties en opleidingen in kaart en zet een eenvoudig, beheerst documentbeheer op.' },
    { nr: 8, short: 'Uitvoering', long: 'Uitvoering',
      q: ['De kernprocessen verlopen volgens vaste afspraken, ook bij uitbestede activiteiten en leveranciers.',
          'Wijzigingen worden gepland doorgevoerd en hun impact wordt vooraf beoordeeld.'],
      advies: 'Beschrijf de kernprocessen beknopt, bijvoorbeeld in een procesflow met narratives, en beheers wijzigingen en leveranciers.' },
    { nr: 9, short: 'Evaluatie', long: 'Evaluatie van de prestaties',
      q: ["KPI's worden gemeten, geanalyseerd en besproken op het juiste niveau.",
          'Er is een intern auditprogramma dat wordt uitgevoerd, en een jaarlijkse directiebeoordeling met opvolging.'],
      advies: "Stel een driejarig auditprogramma op, meet een beperkte set KPI's en plan de directiebeoordeling." },
    { nr: 10, short: 'Verbetering', long: 'Verbetering',
      q: ['Afwijkingen en klachten worden geregistreerd, met oorzaakanalyse en corrigerende maatregelen.',
          'Verbeteracties worden centraal opgevolgd tot ze aantoonbaar effectief zijn afgesloten.'],
      advies: 'Registreer afwijkingen centraal en volg corrigerende maatregelen op tot ze effectief zijn afgesloten.' }
  ];
  const EXAMPLE = [72, 85, 58, 76, 64, 41, 50];

  const radars = new Map(); // svg -> { values, example }
  const LABEL_GAP = 16;
  const ang = i => -Math.PI / 2 + i * 2 * Math.PI / CLAUSES.length;
  function labelWidths(svg, compact) {
    const g = svgEl('g', { class: 'lbl-measure', 'aria-hidden': 'true' }, svg);
    const widths = CLAUSES.map(c => {
      const t = svgEl('text', { class: 'lbl' }, g);
      t.textContent = compact ? String(c.nr) : `${c.nr} ${vertaal(c.short)}`;
      return t.getComputedTextLength();
    });
    g.remove();
    return widths;
  }
  function fitRadius(W, widths) {
    let R = 135;
    CLAUSES.forEach((_, i) => {
      const cos = Math.abs(Math.cos(ang(i)));
      if (cos > 0.2) R = Math.min(R, (W / 2 - 6 - widths[i]) / cos - LABEL_GAP);
    });
    return R;
  }
  function drawRadar(svg, values, example) {
    radars.set(svg, { values, example });
    const W = Math.round(svg.getBoundingClientRect().width);
    if (!W) return; // hidden: drawn when its page shows
    svg.replaceChildren();
    let compact = false;
    let R = fitRadius(W, labelWidths(svg, false));
    if (R < 80) { compact = true; R = fitRadius(W, labelWidths(svg, true)); }
    R = Math.max(50, R);
    const cx = W / 2;
    const cy = R + LABEL_GAP + 22;
    const H = Math.round(cy + (R + LABEL_GAP) * 0.91 + 20);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    const pt = (i, r) => [cx + r * Math.cos(ang(i)), cy + r * Math.sin(ang(i))];
    const fmt = p => p.map(v => v.toFixed(1)).join(',');

    [25, 50, 75, 100].forEach(v => {
      svgEl('polygon', { points: CLAUSES.map((_, i) => fmt(pt(i, R * v / 100))).join(' '), class: 'ring' }, svg);
    });
    CLAUSES.forEach((_, i) => {
      const [x, y] = pt(i, R);
      svgEl('line', { x1: cx, y1: cy, x2: x.toFixed(1), y2: y.toFixed(1), class: 'axis' }, svg);
    });
    [50, 100].forEach(v => {
      const t = svgEl('text', { x: (cx + 5).toFixed(1), y: (cy - R * v / 100 + 13).toFixed(1), class: 'tick' }, svg);
      t.textContent = v + '%';
    });

    if (values) {
      const pts = values.map((v, i) => pt(i, R * Math.max(0, Math.min(100, v)) / 100));
      svgEl('polygon', { points: pts.map(fmt).join(' '), class: 'area' + (example ? ' example' : '') }, svg);
      pts.forEach((p, i) => {
        const label = `${CLAUSES[i].nr} ${vertaal(CLAUSES[i].long)}`;
        const g = svgEl('g', { class: 'pt-g', tabindex: 0, role: 'img', 'aria-label': vertaal('{0}: {1} procent', label, Math.round(values[i])) }, svg);
        svgEl('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 12, class: 'hit' }, g);
        svgEl('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 4.5, class: 'pt' + (example ? ' example' : '') }, g);
        attachTip(g, () => [`${Math.round(values[i])} %`, label, example ? vertaal('Voorbeeldwaarde') : '']);
      });
    }

    CLAUSES.forEach((c, i) => {
      const a = ang(i);
      const [x, y] = pt(i, R + LABEL_GAP);
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      const anchor = Math.abs(cos) < 0.2 ? 'middle' : (cos > 0 ? 'start' : 'end');
      const dy = sin > 0.5 ? 13 : (sin < -0.5 ? -5 : 4);
      const t = svgEl('text', { x: x.toFixed(1), y: (y + dy).toFixed(1), 'text-anchor': anchor, class: 'lbl' }, svg);
      const nr = svgEl('tspan', { class: 'lbl-n' }, t);
      nr.textContent = String(c.nr);
      if (!compact) {
        const name = svgEl('tspan', {}, t);
        name.textContent = ' ' + vertaal(c.short);
      }
    });
  }
  function drawVisibleRadars() {
    radars.forEach((d, svg) => { if (svg.getBoundingClientRect().width) drawRadar(svg, d.values, d.example); });
  }
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawVisibleRadars, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawVisibleRadars);

  /* ---------------------------------------------------------- zelfscan */
  const NORMS = {
    '9001': { naam: 'ISO 9001', label: 'Kwaliteit', thema: 'kwaliteit', systeem: 'kwaliteitsmanagementsysteem', beleid: 'kwaliteitsbeleid', doelen: 'kwaliteitsdoelstellingen', risico: "Risico's en kansen voor uw kwaliteit" },
    '14001': { naam: 'ISO 14001', label: 'Milieu', thema: 'milieuprestaties',systeem: 'milieumanagementsysteem', beleid: 'milieubeleid', doelen: 'milieudoelstellingen', risico: "Milieuaspecten, risico's en kansen" },
    '27001': { naam: 'ISO 27001', label: 'Informatieveiligheid', thema: 'informatieveiligheid', systeem: 'managementsysteem voor informatieveiligheid', beleid: 'informatieveiligheidsbeleid', doelen: 'doelstellingen voor informatieveiligheid', risico: "Informatieveiligheidsrisico's" },
    '45001': { naam: 'ISO 45001', label: 'Veiligheid', thema: 'veiligheid en gezondheid', systeem: 'managementsysteem voor veiligheid en gezondheid', beleid: 'veiligheidsbeleid', doelen: 'veiligheidsdoelstellingen', risico: "Gevaren, risico's en kansen" },
    '50001': { naam: 'ISO 50001', label: 'Energie', thema: 'energieprestaties', systeem: 'energiemanagementsysteem', beleid: 'energiebeleid', doelen: 'energiedoelstellingen', risico: "Het significante energieverbruik en de bijhorende risico's" }
  };
  const SCALE = ['Nee', 'Deels', 'Grotendeels', 'Ja, aantoonbaar'];
  const LEVELS = [
    { min: 0, name: 'Startfase', text: 'De basis van een managementsysteem ontbreekt nog grotendeels. Een nulmeting en een realistisch implementatieplan geven richting.' },
    { min: 40, name: 'In opbouw', text: 'De fundamenten staan. Een GAP-analyse toont welke stappen nodig zijn op weg naar certificering.' },
    { min: 65, name: 'Bijna certificeerbaar', text: 'Uw systeem werkt. Gerichte acties op de zwakkere hoofdstukken maken het klaar voor de certificatie-audit.' },
    { min: 85, name: 'Volwassen', text: 'Uw systeem staat stevig. Een onafhankelijke interne audit houdt het scherp en brengt verbeterkansen aan het licht.' }
  ];
  const TOTAL_Q = CLAUSES.length * 2;
  const answers = new Array(TOTAL_Q).fill(null);
  let norm = '9001';
  const legends = [];

  const pills = $('#norm-pills');
  Object.entries(NORMS).forEach(([key, n]) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'scan-norm';
    input.value = key;
    input.id = 'norm-' + key;
    input.checked = key === norm;
    const span = document.createElement('span');
    span.textContent = n.naam;
    const small = document.createElement('small');
    small.textContent = n.label;
    span.appendChild(small);
    label.append(input, span);
    pills.appendChild(label);
    input.addEventListener('change', () => { norm = key; renderTekst(); update(); });
  });

  const qHost = $('#scan-questions');
  CLAUSES.forEach((c, ci) => {
    const sec = document.createElement('section');
    sec.className = 'clause';
    const h = document.createElement('h3');
    const nr = document.createElement('span');
    nr.className = 'nr';
    nr.textContent = 'H' + c.nr;
    h.append(nr, document.createTextNode(c.long));
    sec.appendChild(h);
    c.q.forEach((_, qi) => {
      const idx = ci * 2 + qi;
      const fs = document.createElement('fieldset');
      fs.className = 'q';
      const lg = document.createElement('legend');
      legends.push({ el: lg, ci, qi });
      fs.appendChild(lg);
      const seg = document.createElement('div');
      seg.className = 'seg';
      SCALE.forEach((s, v) => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'q' + idx;
        input.id = `q${idx}-${v}`;
        input.value = String(v);
        input.addEventListener('change', () => { answers[idx] = v; update(); });
        const span = document.createElement('span');
        span.textContent = s;
        label.append(input, span);
        seg.appendChild(label);
      });
      fs.appendChild(seg);
      sec.appendChild(fs);
    });
    qHost.appendChild(sec);
  });

  /* vult {naam}-stukken in een vertaalde zin */
  function vul(sjabloon, waarden) {
    return vertaal(sjabloon).replace(/\{(\w+)\}/g, (m, naam) => (naam in waarden ? waarden[naam] : m));
  }
  /* zet alle tekst van de zelfscan in de gekozen taal */
  function renderTekst() {
    const n = NORMS[norm];
    $$('#norm-pills small').forEach((s, i) => { s.textContent = vertaal(NORMS[Object.keys(NORMS)[i]].label); });
    $$('#scan-questions .seg').forEach(seg => $$('label span', seg).forEach((sp, v) => { sp.textContent = vertaal(SCALE[v]); }));
    $$('#scan-questions .clause').forEach((sec, ci) => {
      const h = sec.querySelector('h3');
      h.querySelector('.nr').textContent = vertaal('H{0}', CLAUSES[ci].nr);
      h.lastChild.nodeValue = vertaal(CLAUSES[ci].long);
    });
    const waarden = { thema: vertaal(n.thema), systeem: vertaal(n.systeem), beleid: vertaal(n.beleid), doelen: vertaal(n.doelen), risico: vertaal(n.risico) };
    legends.forEach(({ el, ci, qi }) => { el.textContent = vul(CLAUSES[ci].q[qi], waarden); });
    $('#scan-norm-label').textContent = n.naam;
    $$('#scan-levels > div').forEach((d, i) => { d.lastChild.nodeValue = vertaal(LEVELS[i].name); });
  }

  const levelsHost = $('#scan-levels');
  LEVELS.forEach(l => {
    const d = document.createElement('div');
    d.appendChild(document.createElement('i'));
    d.appendChild(document.createTextNode(l.name));
    levelsHost.appendChild(d);
  });

  function clauseScores() {
    return CLAUSES.map((_, ci) => ((answers[ci * 2] ?? 0) + (answers[ci * 2 + 1] ?? 0)) / 6 * 100);
  }
  let lastSummary = '';

  function update() {
    const answered = answers.filter(v => v !== null).length;
    const scores = clauseScores();
    const total = answers.reduce((s, v) => s + (v ?? 0), 0) / (TOTAL_Q * 3) * 100;
    $('#scan-progress').textContent = vertaal('{0} van {1} vragen beantwoord', answered, TOTAL_Q);
    $('#scan-progress-bar').style.width = (answered / TOTAL_Q * 100) + '%';

    const radarSvg = $('#radar-scan');
    const caption = $('#scan-radar-caption');
    if (answered === 0) {
      drawRadar(radarSvg, EXAMPLE, true);
      caption.textContent = vertaal('Voorbeeldresultaat. Uw eigen profiel verschijnt zodra u antwoordt.');
    } else {
      drawRadar(radarSvg, scores, false);
      caption.textContent = answered < TOTAL_Q
        ? vertaal('Uw profiel tot nu toe. Onbeantwoorde vragen tellen als nul.')
        : vertaal('Uw profiel voor {0}.', NORMS[norm].naam);
    }

    const list = $('#clause-scores');
    list.replaceChildren();
    const shown = answered === 0 ? EXAMPLE : scores;
    const ranked = scores.map((s, i) => ({ s, i })).sort((a, b) => a.s - b.s || a.i - b.i);
    const weakSet = answered === TOTAL_Q ? new Set(ranked.slice(0, 2).map(r => r.i)) : new Set();
    CLAUSES.forEach((c, i) => {
      const li = document.createElement('li');
      if (weakSet.has(i)) li.className = 'weak';
      const a = document.createElement('span'); a.className = 'nr'; a.textContent = String(c.nr);
      const b = document.createElement('span'); b.className = 'name'; b.textContent = vertaal(c.long);
      const d = document.createElement('span'); d.className = 'pct'; d.textContent = Math.round(shown[i]) + ' %';
      li.append(a, b, d);
      list.appendChild(li);
    });

    const result = $('#scan-result');
    const discuss = $('#scan-discuss');
    if (answered < TOTAL_Q) {
      result.hidden = true;
      discuss.disabled = true;
      return;
    }
    const pct = Math.round(total);
    let levelIndex = 0;
    LEVELS.forEach((l, i) => { if (pct >= l.min) levelIndex = i; });
    const level = LEVELS[levelIndex];
    result.hidden = false;
    discuss.disabled = false;
    $('#scan-score').textContent = pct + ' %';
    $('#scan-level').textContent = vertaal(level.name);
    $('#scan-level-text').textContent = vertaal(level.text);
    $$('#scan-levels > div').forEach((d, i) => {
      d.classList.toggle('on', i <= levelIndex);
      d.classList.toggle('cur', i === levelIndex);
    });
    const advice = $('#scan-advice');
    advice.replaceChildren();
    const weakest = ranked.slice(0, 2).filter(r => r.s < 85);
    if (weakest.length === 0) {
      const li = document.createElement('li');
      li.textContent = vertaal('Laat uw systeem onafhankelijk toetsen met een interne audit, zodat het scherp blijft.');
      advice.appendChild(li);
    } else {
      weakest.forEach(r => {
        const li = document.createElement('li');
        const b = document.createElement('b');
        b.textContent = `${CLAUSES[r.i].nr} ${vertaal(CLAUSES[r.i].long)} (${Math.round(r.s)} %). `;
        li.append(b, document.createTextNode(vertaal(CLAUSES[r.i].advies)));
        advice.appendChild(li);
      });
    }
    lastSummary = vertaal('Resultaat zelfscan {0}: {1} % ({2}).', NORMS[norm].naam, pct, vertaal(level.name)) + '\n'
      + vertaal('Score per hoofdstuk: {0}.', CLAUSES.map((c, i) => `${c.nr} ${vertaal(c.short)} ${Math.round(scores[i])} %`).join(', ')) + '\n'
      + (weakest.length ? vertaal('Zwakste hoofdstukken: {0}.', weakest.map(r => `${CLAUSES[r.i].nr} ${vertaal(CLAUSES[r.i].long)}`).join(' ' + vertaal('en') + ' ')) + '\n' : '')
      + '\n' + vertaal('Ik bespreek dit resultaat graag.');
  }

  $('#scan-discuss').addEventListener('click', () => {
    if (!lastSummary) return;
    $('#c-subject').value = 'zelfscan';
    $('#c-message').value = lastSummary;
    location.hash = 'contact';
  });
  $('#scan-reset').addEventListener('click', () => {
    answers.fill(null);
    $$('#scan-questions input[type="radio"]').forEach(i => { i.checked = false; });
    lastSummary = '';
    update();
    const first = $('#scan-questions input');
    if (first) first.focus({ preventScroll: true });
    $('#norm-pills').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  drawRadar($('#radar-home'), EXAMPLE, true);
  update();

  /* ---------------------------------------------------------- contactformulier */
  const form = $('#contact-form');
  const success = $('#form-success');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
  $('#form-again').addEventListener('click', () => {
    form.reset();
    success.hidden = true;
    form.hidden = false;
    $('#c-name').focus();
  });

  /* ---------------------------------------------------------- regelgevingswijzer */
  const sitChips = $$('#sit-chips input');
  const fwRows = $$('#frameworks .fw');
  const fwTagged = fwRows.filter(r => r.dataset.tags);
  const wijzerCount = $('#wijzer-count');
  const wijzerBtn = $('#wijzer-discuss');
  function updateWijzer() {
    const sel = new Set(sitChips.filter(c => c.checked).map(c => c.value));
    let n = 0;
    fwTagged.forEach(r => {
      const on = r.dataset.tags.split(' ').some(t => sel.has(t));
      r.classList.toggle('on', on);
      if (on) n += 1;
    });
    wijzerCount.textContent = sel.size
      ? (n === 1
        ? vertaal('{0} van de {1} wetten en normen is relevant voor uw situatie.', n, fwTagged.length)
        : vertaal('{0} van de {1} wetten en normen zijn relevant voor uw situatie.', n, fwTagged.length))
      : vertaal('Duid aan wat op uw organisatie van toepassing is.');
    wijzerBtn.disabled = sel.size === 0;
  }
  sitChips.forEach(c => c.addEventListener('change', updateWijzer));
  wijzerBtn.addEventListener('click', () => {
    const sits = sitChips.filter(c => c.checked).map(c => c.nextElementSibling.textContent.trim());
    const fws = fwTagged.filter(r => r.classList.contains('on')).map(r => r.querySelector('h3').textContent.trim());
    $('#c-subject').value = 'risk';
    $('#c-message').value = vertaal('Regelgevingswijzer') + '\n'
      + vertaal('Van toepassing op onze organisatie: {0}.', sits.join('; ')) + '\n'
      + (fws.length ? vertaal('Relevante wetten en normen: {0}.', fws.join(', ')) + '\n' : '')
      + '\n' + vertaal('Ik bespreek graag waar we staan.');
    location.hash = 'contact';
  });
  updateWijzer();

  /* ---------------------------------------------------------- risicomatrix */
  const RISKS = [
    { id: 'R1', name: 'Phishing leidt tot een datalek', kader: 'GDPR, NIS2', k: 4, i: 4, maatregel: 'Bewustmaking, meerfactor­authenticatie en een datalek­procedure' },
    { id: 'R2', name: 'Uitval van een kritieke ICT-leverancier', kader: 'DORA, NIS2', k: 2, i: 5, maatregel: 'Contractuele afspraken, exitstrategie en continuïteitsplan' },
    { id: 'R3', name: 'Arbeidsongeval bij een onderaannemer', kader: 'Welzijnswet, VCA**', k: 3, i: 4, maatregel: 'Onthaal, VCA-eisen en werkvergunningen' },
    { id: 'R4', name: 'Incident niet binnen 24 uur gemeld', kader: 'NIS2', k: 2, i: 3, maatregel: 'Meldprocedure en een jaarlijkse oefening' },
    { id: 'R5', name: 'Verouderde risicoanalyse welzijn', kader: 'Welzijnswet', k: 3, i: 2, maatregel: 'Jaarlijkse herziening via het jaaractieplan' },
    { id: 'R6', name: 'Verwerking zonder geldige rechtsgrond', kader: 'GDPR', k: 2, i: 2, maatregel: 'Verwerkings­register actualiseren' }
  ];
  const RISK_LEVELS = [
    { max: 4, name: 'Laag', cls: 'lv-1', range: '1–4' },
    { max: 9, name: 'Middel', cls: 'lv-2', range: '5–9' },
    { max: 16, name: 'Hoog', cls: 'lv-3', range: '10–16' },
    { max: 25, name: 'Kritiek', cls: 'lv-4', range: '20–25' }
  ];
  const riskLevel = score => RISK_LEVELS.find(l => score <= l.max);
  const riskmap = $('#riskmap');
  function bouwRisico() {
    if (!riskmap) return;
    riskmap.replaceChildren();
    $('#rm-legend').replaceChildren();
    $('#risk-table tbody').replaceChildren();
    const div = (cls, text, row, col) => {
      const d = document.createElement('div');
      d.className = cls;
      if (text !== undefined) d.textContent = text;
      if (row) d.style.gridRow = String(row);
      if (col) d.style.gridColumn = String(col);
      riskmap.appendChild(d);
      return d;
    };
    div('rm-ytitle', vertaal('Kans'));
    for (let k = 5; k >= 1; k--) {
      const row = 6 - k;
      div('rm-tick', String(k), row, 2);
      for (let i = 1; i <= 5; i++) {
        const cell = div('rm-cell ' + riskLevel(k * i).cls, undefined, row, i + 2);
        RISKS.filter(r => r.k === k && r.i === i).forEach(r => {
          const score = r.k * r.i;
          const lvl = riskLevel(score);
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'rm-dot';
          b.textContent = r.id;
          b.setAttribute('aria-label', vertaal('{0}, {1}: kans {2}, impact {3}, score {4}, {5}', r.id, vertaal(r.name), r.k, r.i, score, vertaal(lvl.name)));
          attachTip(b, () => [vertaal('{0} · {1} ({2})', r.id, vertaal(lvl.name), score), vertaal(r.name), vertaal('Kans {0} × impact {1}', r.k, r.i), vertaal('Kader: {0}', vertaal(r.kader))]);
          cell.appendChild(b);
        });
      }
    }
    for (let i = 1; i <= 5; i++) div('rm-tick', String(i), 6, i + 2);
    div('rm-xtitle', vertaal('Impact'), 7);

    const legend = $('#rm-legend');
    RISK_LEVELS.forEach(l => {
      const li = document.createElement('li');
      const sw = document.createElement('i');
      sw.className = l.cls;
      li.append(sw, document.createTextNode(vertaal('{0} ({1})', vertaal(l.name), l.range)));
      legend.appendChild(li);
    });

    const rtBody = $('#risk-table tbody');
    [...RISKS].sort((a, b) => b.k * b.i - a.k * a.i).forEach(r => {
      const score = r.k * r.i;
      const lvl = riskLevel(score);
      const tr = document.createElement('tr');
      const id = document.createElement('td'); id.className = 'mono'; id.textContent = r.id;
      const what = document.createElement('td');
      const nb = document.createElement('b'); nb.textContent = vertaal(r.name);
      const sub = document.createElement('span'); sub.className = 'sub'; sub.textContent = vertaal(r.kader);
      what.append(nb, sub);
      const sc = document.createElement('td');
      const chip = document.createElement('span'); chip.className = 'level';
      const sw = document.createElement('i'); sw.className = lvl.cls;
      chip.append(sw, document.createTextNode(vertaal('{0} · {1}', score, vertaal(lvl.name))));
      sc.appendChild(chip);
      const m = document.createElement('td'); m.textContent = vertaal(r.maatregel);
      tr.append(id, what, sc, m);
      rtBody.appendChild(tr);
    });
  }

  /* tabellen: kolomkoppen als labels, zodat rijen op een smal scherm leesbaar blijven */
  function zetTabelLabels() {
    $$('.table-wrap table').forEach(t => {
      const heads = $$('thead th', t).map(th => th.textContent.trim());
      $$('tbody tr', t).forEach(rij => {
        Array.from(rij.children).forEach((cel, i) => {
          if (heads[i]) cel.setAttribute('data-label', heads[i]);
        });
      });
    });
  }

  /* ---------------------------------------------------------- taalkeuze (rechts bovenaan) */
  const taalKeuze = $('#lang-select');
  function zetTaal(taal) {
    LANG = TALEN.includes(taal) ? taal : 'nl';
    try { localStorage.setItem('scas-taal', LANG); } catch (err) { /* niet opgeslagen */ }
    document.documentElement.lang = LANG;
    taalKeuze.value = LANG;
    pasVasteTekstAan();
    renderTekst();
    bouwRisico();
    zetTabelLabels();
    updateWijzer();
    update();
    drawVisibleRadars();
  }
  taalKeuze.addEventListener('change', () => zetTaal(taalKeuze.value));
  zetTaal(LANG);

  render();
})();
