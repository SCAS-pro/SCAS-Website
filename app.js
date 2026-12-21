/* scas.be prototype: taalkeuze, routing, zelfscan, tijdlijn, formulier */
(() => {
  'use strict';

  /* ---------------------------------------------------------- vertalingen: Nederlands, Engels, Frans, Duits, Spaans
     Elke regel is [Nederlandse tekst, Engelse tekst, Franse tekst, Duitse tekst, Spaanse tekst].
     - Vaste tekst in de pagina wordt vervangen als de Nederlandse tekst hier exact in staat
       (zelfde spelling, leestekens en opmaak; zachte koppeltekens tellen niet mee).
     - Tekst die de script zelf opbouwt gaat via vertaal(); {0}, {1} enz. worden ingevuld met de extra argumenten. */
  const VERTALINGEN = [
    ["Gekopieerd", "Copied", "Copié", "Kopiert", "Copiado"],
    ["Geselecteerd", "Selected", "Sélectionné", "Ausgewählt", "Seleccionado"],
    ["Voorbeeldwaarde", "Example value", "Valeur indicative", "Beispielwert", "Valor de ejemplo"],
    ["{0}: {1} procent", "{0}: {1} percent", "{0} : {1} pour cent", "{0}: {1} Prozent", "{0}: {1} por ciento"],
    ["H{0}", "Cl. {0}", "Ch. {0}", "Abs. {0}", "Cl. {0}"],
    ["Context", "Context", "Contexte", "Kontext", "Contexto"],
    ["Leiderschap", "Leadership", "Leadership", "Führung", "Liderazgo"],
    ["Planning", "Planning", "Planification", "Planung", "Planificación"],
    ["Ondersteuning", "Support", "Soutien", "Unterstützung", "Apoyo"],
    ["Uitvoering", "Operation", "Réalisation", "Betrieb", "Operación"],
    ["Evaluatie", "Evaluation", "Évaluation", "Bewertung", "Evaluación"],
    ["Verbetering", "Improvement", "Amélioration", "Verbesserung", "Mejora"],
    ["Context van de organisatie", "Context of the organisation", "Contexte de l’organisme", "Kontext der Organisation", "Contexto de la organización"],
    ["Evaluatie van de prestaties", "Performance evaluation", "Évaluation des performances", "Bewertung der Leistung", "Evaluación del desempeño"],
    ["De interne en externe factoren en de eisen van belanghebbenden die uw {thema} beïnvloeden, zijn in kaart gebracht.", "The internal and external issues and the requirements of interested parties that affect {thema} have been mapped.", "Les enjeux internes et externes ainsi que les exigences des parties intéressées qui influencent {thema} ont été identifiés.", "Die internen und externen Faktoren sowie die Anforderungen der interessierten Parteien, die Ihre {thema} beeinflussen, sind erfasst.", "Se han identificado los factores internos y externos, así como las exigencias de las partes interesadas que afectan a su {thema}."],
    ["De reikwijdte van uw {systeem} en de processen die erbij horen, zijn vastgelegd.", "The scope of {systeem} and the related processes have been documented.", "La portée de {systeem} et les processus associés sont documentés.", "Der Geltungsbereich, für den Ihr {systeem} gilt, und die dazugehörigen Prozesse sind festgelegt.", "El alcance de su {systeem} y los procesos relacionados están definidos."],
    ["De directie draagt het {beleid} zichtbaar uit en stelt de nodige middelen ter beschikking.", "Top management visibly supports {beleid} and provides the necessary resources.", "La direction soutient visiblement {beleid} et met à disposition les ressources nécessaires.", "Die Geschäftsführung macht Ihre {beleid} sichtbar und stellt die nötigen Mittel bereit.", "La dirección comunica de forma visible su {beleid} y pone a disposición los recursos necesarios."],
    ["Rollen, verantwoordelijkheden en bevoegdheden binnen het systeem zijn toegewezen en gekend.", "Roles, responsibilities and authorities within the system are assigned and known.", "Les rôles, responsabilités et autorités au sein du système sont attribués et connus.", "Rollen, Verantwortlichkeiten und Befugnisse innerhalb des Systems sind zugewiesen und bekannt.", "Los roles, las responsabilidades y las autoridades dentro del sistema están asignados y son conocidos."],
    ["{risico} zijn beoordeeld, met acties die worden opgevolgd.", "{risico} have been assessed, with follow-up actions.", "{risico} ont été évalués, avec des actions de suivi.", "{risico} sind bewertet, mit Maßnahmen, die nachverfolgt werden.", "{risico} están evaluados, con acciones de seguimiento."],
    ["Er zijn meetbare {doelen}, elk met een plan, een verantwoordelijke en een deadline.", "There are measurable {doelen}, each with a plan, an owner and a deadline.", "Il existe des {doelen} mesurables, chacun avec un plan, un responsable et une échéance.", "Es gibt messbare {doelen}, jeweils mit einem Plan, einer verantwortlichen Person und einer Frist.", "Hay {doelen} medibles, cada uno con un plan, un responsable y un plazo."],
    ["Medewerkers zijn competent, kennen hun bijdrage aan {thema} en opleidingen worden geregistreerd.", "Employees are competent, know their contribution to {thema} and training is recorded.", "Les collaborateurs sont compétents, connaissent leur contribution à {thema} et les formations sont enregistrées.", "Die Mitarbeitenden sind kompetent, kennen ihren Beitrag zu Ihrer {thema}, und Schulungen werden erfasst.", "Los empleados son competentes, conocen su contribución en materia de {thema} y se registra la formación."],
    ["Documenten en registraties zijn actueel, beheerst en vindbaar, zonder overbodige procedures.", "Documents and records are up to date, controlled and easy to find, without unnecessary procedures.", "Les documents et enregistrements sont à jour, maîtrisés et faciles à retrouver, sans procédures superflues.", "Dokumente und Aufzeichnungen sind aktuell, gelenkt und auffindbar, ohne überflüssige Verfahren.", "Los documentos y los registros están actualizados, controlados y son fáciles de encontrar, sin procedimientos innecesarios."],
    ["De kernprocessen verlopen volgens vaste afspraken, ook bij uitbestede activiteiten en leveranciers.", "The core processes run according to fixed agreements, including for outsourced activities and suppliers.", "Les processus clés se déroulent selon des modalités fixes, y compris pour les activités sous-traitées et les fournisseurs.", "Die Kernprozesse verlaufen nach festen Vereinbarungen, auch bei ausgelagerten Tätigkeiten und Lieferanten.", "Los procesos clave se desarrollan según acuerdos fijos, también en las actividades subcontratadas y con los proveedores."],
    ["Wijzigingen worden gepland doorgevoerd en hun impact wordt vooraf beoordeeld.", "Changes are implemented in a planned way and their impact is assessed in advance.", "Les modifications sont mises en œuvre de manière planifiée et leur impact est évalué au préalable.", "Änderungen werden geplant umgesetzt, und ihre Auswirkungen werden vorab bewertet.", "Los cambios se implantan de forma planificada y su impacto se evalúa de antemano."],
    ["KPI's worden gemeten, geanalyseerd en besproken op het juiste niveau.", "KPIs are measured, analysed and discussed at the right level.", "Les KPI sont mesurés, analysés et discutés au bon niveau.", "KPIs werden gemessen, analysiert und auf der richtigen Ebene besprochen.", "Los KPI se miden, se analizan y se comentan al nivel adecuado."],
    ["Er is een intern auditprogramma dat wordt uitgevoerd, en een jaarlijkse directiebeoordeling met opvolging.", "An internal audit programme is carried out, and an annual management review is held with follow-up.", "Un programme d’audits internes est mis en œuvre, ainsi qu’une revue de direction annuelle avec suivi.", "Es gibt ein internes Auditprogramm, das umgesetzt wird, und eine jährliche Managementbewertung mit Nachverfolgung.", "Existe un programa de auditoría interna que se ejecuta, y una revisión anual por la dirección con seguimiento."],
    ["Afwijkingen en klachten worden geregistreerd, met oorzaakanalyse en corrigerende maatregelen.", "Nonconformities and complaints are recorded, with root cause analysis and corrective actions.", "Les écarts et les réclamations sont enregistrés, avec une analyse des causes et des actions correctives.", "Abweichungen und Beschwerden werden erfasst, mit Ursachenanalyse und Korrekturmaßnahmen.", "Las desviaciones y las quejas se registran, con análisis de causas y acciones correctivas."],
    ["Verbeteracties worden centraal opgevolgd tot ze aantoonbaar effectief zijn afgesloten.", "Improvement actions are tracked centrally until they are demonstrably effective and closed.", "Les actions d’amélioration sont suivies de manière centralisée jusqu’à leur clôture, dont l’efficacité est démontrée.", "Verbesserungsmaßnahmen werden zentral verfolgt, bis ihre Wirksamkeit nachweisbar ist und sie abgeschlossen werden.", "Las acciones de mejora se siguen de forma centralizada hasta que su eficacia queda demostrada y se cierran."],
    ["Breng context en belanghebbenden in kaart en leg reikwijdte en processen vast, bijvoorbeeld in een contextmatrix en een procesmodel.", "Map the context and the interested parties, and document the scope and processes, for example in a context matrix and a process model.", "Cartographiez le contexte et les parties intéressées, et documentez le périmètre et les processus, par exemple dans une matrice de contexte et un modèle de processus.", "Erfassen Sie Kontext und interessierte Parteien und legen Sie Geltungsbereich und Prozesse fest, zum Beispiel in einer Kontextmatrix und einem Prozessmodell.", "Identifique el contexto y las partes interesadas, y defina el alcance y los procesos, por ejemplo en una matriz de contexto y un modelo de procesos."],
    ["Laat de directie het beleid formeel bekrachtigen en wijs rollen en verantwoordelijkheden expliciet toe.", "Have top management formally approve the policy and explicitly assign roles and responsibilities.", "Faites approuver formellement la politique par la direction et attribuez explicitement les rôles et responsabilités.", "Lassen Sie die Geschäftsführung die Politik formell bestätigen und weisen Sie Rollen und Verantwortlichkeiten ausdrücklich zu.", "Haga que la dirección apruebe formalmente la política y asigne de forma explícita los roles y las responsabilidades."],
    ["Werk een risicoanalyse met actieplan uit en vertaal het beleid naar meetbare doelstellingen.", "Draw up a risk analysis with an action plan, and translate the policy into measurable objectives.", "Établissez une analyse des risques avec un plan d’actions et traduisez la politique en objectifs mesurables.", "Erarbeiten Sie eine Risikoanalyse mit Maßnahmenplan und übersetzen Sie die Politik in messbare Ziele.", "Elabore un análisis de riesgos con un plan de acción y traduzca la política en objetivos medibles."],
    ["Breng competenties en opleidingen in kaart en zet een eenvoudig, beheerst documentbeheer op.", "Map competences and training, and set up simple, controlled document management.", "Recensez les compétences et les formations, et mettez en place une gestion documentaire simple et maîtrisée.", "Erfassen Sie Kompetenzen und Schulungen und richten Sie eine einfache, gelenkte Dokumentenverwaltung ein.", "Identifique las competencias y la formación, y establezca una gestión documental sencilla y controlada."],
    ["Beschrijf de kernprocessen beknopt, bijvoorbeeld in een procesflow met narratives, en beheers wijzigingen en leveranciers.", "Describe the core processes concisely, for example in a process flow with narratives, and control changes and suppliers.", "Décrivez les processus clés de façon concise, par exemple dans un logigramme avec des descriptions, et maîtrisez les modifications et les fournisseurs.", "Beschreiben Sie die Kernprozesse knapp, zum Beispiel in einem Prozessablauf mit Narrativen, und steuern Sie Änderungen und Lieferanten.", "Describa los procesos clave de forma concisa, por ejemplo en un flujo de procesos con narrativas, y controle los cambios y los proveedores."],
    ["Stel een driejarig auditprogramma op, meet een beperkte set KPI's en plan de directiebeoordeling.", "Set up a three-year audit programme, measure a limited set of KPIs and plan the management review.", "Établissez un programme d’audits sur trois ans, mesurez un nombre limité de KPI et planifiez la revue de direction.", "Erstellen Sie ein dreijähriges Auditprogramm, messen Sie einen begrenzten Satz von KPIs und planen Sie die Managementbewertung.", "Establezca un programa de auditoría de tres años, mida un conjunto limitado de KPI y planifique la revisión por la dirección."],
    ["Registreer afwijkingen centraal en volg corrigerende maatregelen op tot ze effectief zijn afgesloten.", "Record nonconformities centrally and follow up corrective actions until they are effectively closed.", "Enregistrez les écarts de façon centralisée et suivez les actions correctives jusqu’à leur clôture effective.", "Erfassen Sie Abweichungen zentral und verfolgen Sie Korrekturmaßnahmen nach, bis sie wirksam abgeschlossen sind.", "Registre las desviaciones de forma centralizada y haga seguimiento de las acciones correctivas hasta que se cierren con eficacia."],
    ["Kwaliteit", "Quality", "Qualité", "Qualität", "Calidad"],
    ["Milieu", "Environment", "Environnement", "Umwelt", "Medio ambiente"],
    ["Informatieveiligheid", "Information security", "Sécurité de l’information", "Informationssicherheit", "Seguridad de la información"],
    ["Energie", "Energy", "Énergie", "Energie", "Energía"],
    ["kwaliteit", "your quality", "votre qualité", "Qualität", "calidad"],
    ["milieuprestaties", "your environmental performance", "vos performances environnementales", "Umweltleistung", "desempeño ambiental"],
    ["informatieveiligheid", "your information security", "votre sécurité de l’information", "Informationssicherheit", "seguridad de la información"],
    ["veiligheid en gezondheid", "your health and safety", "votre santé et sécurité au travail", "Sicherheit und Gesundheit", "seguridad y salud"],
    ["energieprestaties", "your energy performance", "vos performances énergétiques", "Energieleistung", "desempeño energético"],
    ["kwaliteitsmanagementsysteem", "your quality management system", "votre système de management de la qualité", "Qualitätsmanagementsystem", "sistema de gestión de la calidad"],
    ["milieumanagementsysteem", "your environmental management system", "votre système de management environnemental", "Umweltmanagementsystem", "sistema de gestión ambiental"],
    ["managementsysteem voor informatieveiligheid", "your information security management system", "votre système de management de la sécurité de l’information", "Managementsystem für Informationssicherheit", "sistema de gestión de la seguridad de la información"],
    ["managementsysteem voor veiligheid en gezondheid", "your health and safety management system", "votre système de management de la santé et de la sécurité au travail", "Managementsystem für Sicherheit und Gesundheit", "sistema de gestión de la seguridad y la salud"],
    ["energiemanagementsysteem", "your energy management system", "votre système de management de l’énergie", "Energiemanagementsystem", "sistema de gestión energética"],
    ["kwaliteitsbeleid", "the quality policy", "la politique qualité", "Qualitätspolitik", "política de calidad"],
    ["milieubeleid", "the environmental policy", "la politique environnementale", "Umweltpolitik", "política ambiental"],
    ["informatieveiligheidsbeleid", "the information security policy", "la politique de sécurité de l’information", "Informationssicherheitspolitik", "política de seguridad de la información"],
    ["veiligheidsbeleid", "the health and safety policy", "la politique de santé et de sécurité au travail", "Sicherheitspolitik", "política de seguridad"],
    ["energiebeleid", "the energy policy", "la politique énergétique", "Energiepolitik", "política energética"],
    ["kwaliteitsdoelstellingen", "quality objectives", "objectifs qualité", "Qualitätsziele", "objetivos de calidad"],
    ["milieudoelstellingen", "environmental objectives", "objectifs environnementaux", "Umweltziele", "objetivos ambientales"],
    ["doelstellingen voor informatieveiligheid", "information security objectives", "objectifs de sécurité de l’information", "Informationssicherheitsziele", "objetivos de seguridad de la información"],
    ["veiligheidsdoelstellingen", "health and safety objectives", "objectifs de santé et de sécurité au travail", "Sicherheitsziele", "objetivos de seguridad"],
    ["energiedoelstellingen", "energy objectives", "objectifs énergétiques", "Energieziele", "objetivos energéticos"],
    ["Risico's en kansen voor uw kwaliteit", "Risks and opportunities for your quality", "Les risques et opportunités pour votre qualité", "Risiken und Chancen für Ihre Qualität", "Riesgos y oportunidades para su calidad"],
    ["Milieuaspecten, risico's en kansen", "Environmental aspects, risks and opportunities", "Aspects environnementaux, risques et opportunités", "Umweltaspekte, Risiken und Chancen", "Aspectos ambientales, riesgos y oportunidades"],
    ["Informatieveiligheidsrisico's", "Information security risks", "Les risques de sécurité de l’information", "Informationssicherheitsrisiken", "Riesgos de seguridad de la información"],
    ["Gevaren, risico's en kansen", "Hazards, risks and opportunities", "Dangers, risques et opportunités", "Gefahren, Risiken und Chancen", "Peligros, riesgos y oportunidades"],
    ["Het significante energieverbruik en de bijhorende risico's", "The significant energy use and the related risks", "La consommation énergétique significative et les risques associés", "Der bedeutende Energieverbrauch und die damit verbundenen Risiken", "El consumo energético significativo y los riesgos asociados"],
    ["Nee", "No", "Non", "Nein", "No"],
    ["Deels", "Partly", "Partiellement", "Teilweise", "Parcialmente"],
    ["Grotendeels", "Largely", "En grande partie", "Großteils", "En gran medida"],
    ["Ja, aantoonbaar", "Yes, demonstrable", "Oui, démontrable", "Ja, nachweisbar", "Sí, demostrable"],
    ["Startfase", "Starting phase", "Phase de démarrage", "Startphase", "Fase inicial"],
    ["In opbouw", "Under development", "En construction", "In Aufbau", "En construcción"],
    ["Bijna certificeerbaar", "Nearly certifiable", "Presque certifiable", "Fast zertifizierbar", "Casi certificable"],
    ["Volwassen", "Mature", "Avancé", "Ausgereift", "Maduro"],
    ["De basis van een managementsysteem ontbreekt nog grotendeels. Een nulmeting en een realistisch implementatieplan geven richting.", "The basis of a management system is still largely missing. A baseline measurement and a realistic implementation plan provide direction.", "Les bases d’un système de management font encore largement défaut. Un état des lieux et un plan de mise en œuvre réaliste donnent une direction.", "Die Grundlage eines Managementsystems fehlt noch weitgehend. Eine Nullmessung und ein realistischer Umsetzungsplan geben die Richtung vor.", "La base de un sistema de gestión todavía falta en gran medida. Una medición inicial y un plan de implantación realista marcan la dirección."],
    ["De fundamenten staan. Een GAP-analyse toont welke stappen nodig zijn op weg naar certificering.", "The foundations are in place. A gap analysis shows which steps are needed on the way to certification.", "Les fondations sont en place. Une analyse des écarts montre les étapes nécessaires pour aboutir à la certification.", "Die Grundlagen stehen. Eine GAP-Analyse zeigt, welche Schritte auf dem Weg zur Zertifizierung nötig sind.", "Los cimientos están. Un análisis GAP muestra qué pasos son necesarios para llegar a la certificación."],
    ["Uw systeem werkt. Gerichte acties op de zwakkere hoofdstukken maken het klaar voor de certificatie-audit.", "Your system works. Targeted actions on the weaker chapters prepare it for the certification audit.", "Votre système fonctionne. Des actions ciblées sur les chapitres les plus faibles le préparent à l’audit de certification.", "Ihr System funktioniert. Gezielte Maßnahmen zu den schwächeren Abschnitten machen es bereit für das Zertifizierungsaudit.", "Su sistema funciona. Las acciones específicas sobre las cláusulas más débiles lo preparan para la auditoría de certificación."],
    ["Uw systeem staat stevig. Een onafhankelijke interne audit houdt het scherp en brengt verbeterkansen aan het licht.", "Your system is solid. An independent internal audit keeps it sharp and reveals opportunities for improvement.", "Votre système est solide. Un audit interne indépendant le maintient à un bon niveau et met en évidence des pistes d’amélioration.", "Ihr System steht stabil. Ein unabhängiges internes Audit hält es auf Kurs und deckt Verbesserungschancen auf.", "Su sistema está bien asentado. Una auditoría interna independiente lo mantiene en forma y saca a la luz oportunidades de mejora."],
    ["{0} van {1} vragen beantwoord", "{0} of {1} questions answered", "{0} sur {1} questions répondues", "{0} von {1} Fragen beantwortet", "{0} de {1} preguntas respondidas"],
    ["Uw profiel tot nu toe. Onbeantwoorde vragen tellen als nul.", "Your profile so far. Unanswered questions count as zero.", "Votre profil à ce stade. Les questions sans réponse comptent pour zéro.", "Ihr bisheriges Profil. Unbeantwortete Fragen zählen als null.", "Su perfil hasta ahora. Las preguntas sin responder cuentan como cero."],
    ["Uw profiel voor {0}.", "Your profile for {0}.", "Votre profil pour {0}.", "Ihr Profil für {0}.", "Su perfil para {0}."],
    ["Laat uw systeem onafhankelijk toetsen met een interne audit, zodat het scherp blijft.", "Have your system independently tested through an internal audit, so that it stays sharp.", "Faites évaluer votre système de manière indépendante par un audit interne, afin qu’il reste performant.", "Lassen Sie Ihr System durch ein internes Audit unabhängig prüfen, damit es auf Kurs bleibt.", "Haga que su sistema sea evaluado de forma independiente mediante una auditoría interna, para que se mantenga en forma."],
    ["Resultaat zelfscan {0}: {1} % ({2}).", "Self-scan result {0}: {1} % ({2}).", "Résultat de l’autoscan {0} : {1} % ({2}).", "Ergebnis des Selbstchecks {0}: {1} % ({2}).", "Resultado de la autoevaluación {0}: {1} % ({2})."],
    ["Score per hoofdstuk: {0}.", "Score per chapter: {0}.", "Score par chapitre : {0}.", "Punktzahl pro Abschnitt: {0}.", "Puntuación por cláusula: {0}."],
    ["Zwakste hoofdstukken: {0}.", "Weakest chapters: {0}.", "Chapitres les plus faibles : {0}.", "Schwächste Abschnitte: {0}.", "Cláusulas más débiles: {0}."],
    ["en", "and", "et", "und", "y"],
    ["Ik bespreek dit resultaat graag.", "I would like to discuss this result.", "J’aimerais discuter de ce résultat.", "Ich möchte dieses Ergebnis gern besprechen.", "Me gustaría comentar este resultado."],
    ["Kans", "Likelihood", "Probabilité", "Wahrscheinlichkeit", "Probabilidad"],
    ["Impact", "Impact", "Impact", "Auswirkung", "Impacto"],
    ["{0}, {1}: kans {2}, impact {3}, score {4}, {5}", "{0}, {1}: likelihood {2}, impact {3}, score {4}, {5}", "{0}, {1} : probabilité {2}, impact {3}, score {4}, {5}", "{0}, {1}: Wahrscheinlichkeit {2}, Auswirkung {3}, Score {4}, {5}", "{0}, {1}: probabilidad {2}, impacto {3}, puntuación {4}, {5}"],
    ["{0} · {1} ({2})", "{0} · {1} ({2})", "{0} · {1} ({2})", "{0} · {1} ({2})", "{0} · {1} ({2})"],
    ["{0} · {1}", "{0} · {1}", "{0} · {1}", "{0} · {1}", "{0} · {1}"],
    ["{0} ({1})", "{0} ({1})", "{0} ({1})", "{0} ({1})", "{0} ({1})"],
    ["Kans {0} × impact {1}", "Likelihood {0} × impact {1}", "Probabilité {0} × impact {1}", "Wahrscheinlichkeit {0} × Auswirkung {1}", "Probabilidad {0} × impacto {1}"],
    ["Kader: {0}", "Framework: {0}", "Cadre : {0}", "Rahmen: {0}", "Marco: {0}"],
    ["Laag", "Low", "Faible", "Niedrig", "Bajo"],
    ["Middel", "Medium", "Moyen", "Mittel", "Medio"],
    ["Hoog", "High", "Élevé", "Hoch", "Alto"],
    ["Kritiek", "Critical", "Critique", "Kritisch", "Crítico"],
    ["Phishing leidt tot een datalek", "Phishing leads to a data breach", "Le hameçonnage entraîne une fuite de données", "Phishing führt zu einem Datenleck", "El phishing provoca una fuga de datos"],
    ["Uitval van een kritieke ICT-leverancier", "Failure of a critical ICT supplier", "Défaillance d’un fournisseur TIC critique", "Ausfall eines kritischen IKT-Lieferanten", "Fallo de un proveedor TIC crítico"],
    ["Arbeidsongeval bij een onderaannemer", "Workplace accident at a subcontractor", "Accident du travail chez un sous-traitant", "Arbeitsunfall bei einem Subunternehmer", "Accidente laboral en un subcontratista"],
    ["Incident niet binnen 24 uur gemeld", "Incident not reported within 24 hours", "Incident non signalé dans les 24 heures", "Vorfall nicht innerhalb von 24 Stunden gemeldet", "Incidente no notificado en 24 horas"],
    ["Verouderde risicoanalyse welzijn", "Outdated wellbeing risk analysis", "Analyse des risques bien-être obsolète", "Veraltete Risikoanalyse Arbeitsschutz", "Análisis de riesgos laborales desactualizado"],
    ["Verwerking zonder geldige rechtsgrond", "Processing without a valid legal basis", "Traitement sans base juridique valable", "Verarbeitung ohne gültige Rechtsgrundlage", "Tratamiento sin base jurídica válida"],
    ["Bewustmaking, meerfactorauthenticatie en een datalekprocedure", "Awareness training, multi-factor authentication and a data breach procedure", "Sensibilisation, authentification multifactorielle et procédure de fuite de données", "Sensibilisierung, Multi-Faktor-Authentifizierung und ein Verfahren für Datenlecks", "Concienciación, autenticación multifactor y un procedimiento para fugas de datos"],
    ["Contractuele afspraken, exitstrategie en continuïteitsplan", "Contractual agreements, exit strategy and continuity plan", "Accords contractuels, stratégie de sortie et plan de continuité", "Vertragliche Vereinbarungen, Ausstiegsstrategie und Kontinuitätsplan", "Acuerdos contractuales, estrategia de salida y plan de continuidad"],
    ["Onthaal, VCA-eisen en werkvergunningen", "Induction, VCA requirements and work permits", "Accueil, exigences VCA et permis de travail", "Einweisung, VCA-Anforderungen und Arbeitserlaubnisse", "Acogida, requisitos VCA y permisos de trabajo"],
    ["Meldprocedure en een jaarlijkse oefening", "Reporting procedure and an annual exercise", "Procédure de signalement et exercice annuel", "Meldeverfahren und eine jährliche Übung", "Procedimiento de notificación y un simulacro anual"],
    ["Jaarlijkse herziening via het jaaractieplan", "Annual review through the yearly action plan", "Révision annuelle via le plan d’actions annuel", "Jährliche Überprüfung über den Jahresaktionsplan", "Revisión anual mediante el plan de acción anual"],
    ["Verwerkingsregister actualiseren", "Update the processing register", "Mettre à jour le registre des traitements", "Verarbeitungsverzeichnis aktualisieren", "Actualizar el registro de tratamientos"],
    ["GDPR, NIS2", "GDPR, NIS2", "RGPD, NIS2", "DSGVO, NIS2", "RGPD, NIS2"],
    ["DORA, NIS2", "DORA, NIS2", "DORA, NIS2", "DORA, NIS2", "DORA, NIS2"],
    ["Welzijnswet, VCA**", "Wellbeing Act, VCA**", "Loi bien-être, VCA**", "Gesetz über das Wohlbefinden bei der Arbeit, VCA**", "Ley belga sobre el bienestar en el trabajo, VCA**"],
    ["NIS2", "NIS2", "NIS2", "NIS2", "NIS2"],
    ["Welzijnswet", "Wellbeing Act", "Loi bien-être", "Gesetz über das Wohlbefinden bei der Arbeit", "Ley belga sobre el bienestar en el trabajo"],
    ["GDPR", "GDPR", "RGPD", "DSGVO", "RGPD"],
    ["{0} van de {1} wetten en normen is relevant voor uw situatie.", "{0} of the {1} laws and standards is relevant to your situation.", "{0} des {1} lois et normes est pertinent pour votre situation.", "{0} von den {1} Gesetzen und Normen ist für Ihre Situation relevant.", "{0} de las {1} leyes y normas es relevante para su situación."],
    ["{0} van de {1} wetten en normen zijn relevant voor uw situatie.", "{0} of the {1} laws and standards are relevant to your situation.", "{0} des {1} lois et normes sont pertinentes pour votre situation.", "{0} von den {1} Gesetzen und Normen sind für Ihre Situation relevant.", "{0} de las {1} leyes y normas son relevantes para su situación."],
    ["Duid aan wat op uw organisatie van toepassing is.", "Select what applies to your organisation.", "Cochez ce qui s’applique à votre organisation.", "Markieren Sie, was auf Ihre Organisation zutrifft.", "Marque lo que es aplicable a su organización."],
    ["Regelgevingswijzer", "Regulatory finder", "Outil réglementaire", "Regelungs-Wegweiser", "Guía normativa"],
    ["Van toepassing op onze organisatie: {0}.", "Applicable to our organisation: {0}.", "Applicable à notre organisation : {0}.", "Anwendbar auf unsere Organisation: {0}.", "Aplicable a nuestra organización: {0}."],
    ["Relevante wetten en normen: {0}.", "Relevant laws and standards: {0}.", "Lois et normes pertinentes : {0}.", "Relevante Gesetze und Normen: {0}.", "Leyes y normas relevantes: {0}."],
    ["Ik bespreek graag waar we staan.", "I would like to discuss where we stand.", "J’aimerais discuter de notre situation actuelle.", "Ich möchte gern besprechen, wo wir stehen.", "Me gustaría comentar en qué punto nos encontramos."],
    ["Zelfscan", "Self-scan", "Autoscan", "Selbstcheck", "Autoevaluación"],
    ["Diensten", "Services", "Services", "Leistungen", "Servicios"],
    ["Werkwijze", "Approach", "Méthode", "Vorgehensweise", "Metodología"],
    ["Over Kurt", "About Kurt", "À propos de Kurt", "Über Kurt", "Sobre Kurt"],
    ["Plan een gesprek", "Schedule a call", "Planifier un échange", "Vereinbaren Sie ein Gespräch", "Concierte una conversación"],
    [`Over Kurt <span class="arrow"></span>`, `About Kurt <span class="arrow"></span>`, `À propos de Kurt <span class="arrow"></span>`, "Über Kurt <span class=\"arrow\"></span>", "Sobre Kurt <span class=\"arrow\"></span>"],
    [`Zelfscan <span class="arrow"></span>`, `Self-scan <span class="arrow"></span>`, `Autoscan <span class="arrow"></span>`, "Selbstcheck <span class=\"arrow\"></span>", "Autoevaluación <span class=\"arrow\"></span>"],
    [`Diensten <span class="arrow"></span>`, `Services <span class="arrow"></span>`, `Services <span class="arrow"></span>`, "Leistungen <span class=\"arrow\"></span>", "Servicios <span class=\"arrow\"></span>"],
    [`Werkwijze <span class="arrow"></span>`, `Approach <span class="arrow"></span>`, `Méthode <span class="arrow"></span>`, "Vorgehensweise <span class=\"arrow\"></span>", "Metodología <span class=\"arrow\"></span>"],
    ["SCAS, naar de homepagina", "SCAS, go to the homepage", "SCAS, retour à l’accueil", "SCAS, zur Startseite", "SCAS, a la página de inicio"],
    ["Hoofdmenu", "Main menu", "Menu principal", "Hauptmenü", "Menú principal"],
    ["Taal", "Language", "Langue", "Sprache", "Idioma"],
    ["Van compliance naar excellence.", "From compliance to excellence.", "De la conformité à l’excellence.", "Von Compliance zu Exzellenz.", "De la conformidad a la excelencia."],
    ["Meer gemoedsrust. Betere processen. Sterkere bedrijfsresultaten.", "More peace of mind. Better processes. Stronger business results.", "Plus de sérénité. De meilleurs processus. Des résultats d’entreprise plus solides.", "Mehr Gelassenheit. Bessere Prozesse. Stärkere Geschäftsergebnisse.", "Más tranquilidad. Mejores procesos. Mejores resultados empresariales."],
    ["SCAS vertaalt internationale normen en wettelijke vereisten naar praktische, geïntegreerde managementsystemen die daadwerkelijk bijdragen aan het succes van uw organisatie.", "SCAS translates international standards and legal requirements into practical, integrated management systems that truly contribute to the success of your organisation.", "SCAS traduit les normes internationales et les exigences légales en systèmes de management pratiques et intégrés qui contribuent réellement au succès de votre organisation.", "SCAS übersetzt internationale Normen und gesetzliche Anforderungen in praktische, integrierte Managementsysteme, die tatsächlich zum Erfolg Ihrer Organisation beitragen.", "SCAS traduce las normas internacionales y los requisitos legales en sistemas de gestión prácticos e integrados que realmente contribuyen al éxito de su organización."],
    ["Door risico's beheersbaar te maken, processen te optimaliseren en prestaties continu te verbeteren, creëren we ruimte voor wat echt telt: uw onderneming.", "By keeping risks under control, optimising processes and continuously improving performance, we create room for what really matters: your business.", "En maîtrisant les risques, en optimisant les processus et en améliorant continuellement les performances, nous créons de l’espace pour l’essentiel : votre entreprise.", "Indem wir Risiken beherrschbar machen, Prozesse optimieren und die Leistung kontinuierlich verbessern, schaffen wir Raum für das, was wirklich zählt: Ihr Unternehmen.", "Al hacer manejables los riesgos, optimizar los procesos y mejorar el desempeño de forma continua, creamos espacio para lo que realmente importa: su empresa."],
    [`Doe de ISO-zelfscan <span class="chip">3 min</span>`, `Take the ISO self-scan <span class="chip">3 min</span>`, `Faites l’autoscan ISO <span class="chip">3 min</span>`, "Machen Sie den ISO-Selbstcheck <span class=\"chip\">3 Min.</span>", "Haga la autoevaluación ISO <span class=\"chip\">3 min</span>"],
    ["Overkoepelende dienstverlening", "Overarching services", "Services transversaux", "Übergreifende Dienstleistungen", "Servicios transversales"],
    ["Eén partner. Zeven expertises. Duurzame resultaten.", "One partner. Seven areas of expertise. Lasting results.", "Un seul partenaire. Sept expertises. Des résultats durables.", "Ein Partner. Sieben Fachgebiete. Nachhaltige Ergebnisse.", "Un socio. Siete especialidades. Resultados sostenibles."],
    ["SCAS ondersteunt multinationals, kmo's en pensioenfondsen bij het realiseren van hun strategische en operationele doelstellingen, het beheersen van bedrijfsrisico's en het aantoonbaar voldoen aan wettelijke en normatieve vereisten.", "SCAS supports multinationals, SMEs and pension funds in achieving their strategic and operational objectives, managing business risks and demonstrably meeting legal and normative requirements.", "SCAS accompagne les multinationales, les PME et les fonds de pension dans la réalisation de leurs objectifs stratégiques et opérationnels, la maîtrise de leurs risques d’entreprise et le respect démontré des exigences légales et normatives.", "SCAS unterstützt Multinationals, KMU und Pensionsfonds bei der Umsetzung ihrer strategischen und operativen Ziele, der Beherrschung von Geschäftsrisiken und dem nachweisbaren Erfüllen gesetzlicher und normativer Anforderungen.", "SCAS apoya a multinacionales, pymes y fondos de pensiones en la consecución de sus objetivos estratégicos y operativos, el control de los riesgos empresariales y el cumplimiento demostrable de los requisitos legales y normativos."],
    ["Met zeven complementaire expertisedomeinen bieden wij een geïntegreerde aanpak, afgestemd op de uitdagingen, ambities en maturiteit van uw organisatie.", "With seven complementary areas of expertise, we offer an integrated approach, tailored to the challenges, ambitions and maturity of your organisation.", "Avec sept domaines d’expertise complémentaires, nous proposons une approche intégrée, adaptée aux défis, ambitions et maturité de votre organisation.", "Mit sieben sich ergänzenden Fachgebieten bieten wir einen integrierten Ansatz, der auf die Herausforderungen, Ambitionen und Reife Ihrer Organisation abgestimmt ist.", "Con siete ámbitos de especialización complementarios, ofrecemos un enfoque integrado, adaptado a los retos, las ambiciones y la madurez de su organización."],
    ["Uw ambities zijn ons vertrekpunt. Uw bedrijfsresultaten onze drijfveer.", "Your ambitions are our starting point. Your business results, our driving force.", "Vos ambitions sont notre point de départ. Vos résultats, notre moteur.", "Ihre Ambitionen sind unser Ausgangspunkt. Ihre Geschäftsergebnisse unser Antrieb.", "Sus ambiciones son nuestro punto de partida. Sus resultados empresariales, nuestra motivación."],
    ["Managementsystemen die renderen", "Management systems that deliver", "Des systèmes de management qui font la différence", "Managementsysteme, die sich auszahlen", "Sistemas de gestión que dan resultado"],
    ["Wij ontwikkelen, implementeren en optimaliseren geïntegreerde managementsystemen die uw strategische doelstellingen vertalen naar beheersbare bedrijfsprocessen, duidelijke verantwoordelijkheden en meetbare resultaten.", "We develop, implement and optimise integrated management systems that translate your strategic objectives into manageable business processes, clear responsibilities and measurable results.", "Nous développons, mettons en œuvre et optimisons des systèmes de management intégrés qui traduisent vos objectifs stratégiques en processus maîtrisés, responsabilités claires et résultats mesurables.", "Wir entwickeln, implementieren und optimieren integrierte Managementsysteme, die Ihre strategischen Ziele in beherrschbare Geschäftsprozesse, klare Verantwortlichkeiten und messbare Ergebnisse übersetzen.", "Desarrollamos, implantamos y optimizamos sistemas de gestión integrados que traducen sus objetivos estratégicos en procesos empresariales controlables, responsabilidades claras y resultados medibles."],
    ["Van initiële GAP-analyse tot succesvolle certificatie en duurzame verankering binnen uw organisatie.", "From initial gap analysis to successful certification and lasting embedding within your organisation.", "De l’analyse des écarts initiale à la certification réussie et à l’ancrage durable au sein de votre organisation.", "Von der ersten GAP-Analyse bis zur erfolgreichen Zertifizierung und nachhaltigen Verankerung in Ihrer Organisation.", "Desde el análisis GAP inicial hasta la certificación con éxito y la consolidación duradera en su organización."],
    ["Pragmatisch, toekomstgericht en op maat van uw onderneming.", "Pragmatic, future-oriented and tailored to your business.", "Pragmatique, tourné vers l’avenir et sur mesure pour votre entreprise.", "Pragmatisch, zukunftsorientiert und maßgeschneidert für Ihr Unternehmen.", "Pragmático, orientado al futuro y a medida de su empresa."],
    ["Meer over onze managementsystemen", "More about our management systems", "En savoir plus sur nos systèmes de management", "Mehr zu unseren Managementsystemen", "Más sobre nuestros sistemas de gestión"],
    ["Consulting", "Consulting", "Consulting", "Consulting", "Consultoría"],
    ["Auditing", "Auditing", "Audit", "Auditing", "Auditoría"],
    ["Audits die waarde creëren", "Audits that create value", "Des audits qui créent de la valeur", "Audits, die Mehrwert schaffen", "Auditorías que generan valor"],
    ["Onafhankelijke en deskundige audits die verder gaan dan het toetsen van conformiteit. We identificeren risico's, verbeterpotentieel en opportuniteiten om de efficiëntie, effectiviteit en prestaties van uw organisatie te versterken.", "Independent, expert audits that go beyond checking conformity. We identify risks, improvement potential and opportunities to strengthen the efficiency, effectiveness and performance of your organisation.", "Des audits indépendants et experts qui vont au-delà de la vérification de la conformité. Nous identifions les risques, le potentiel d’amélioration et les opportunités pour renforcer l’efficacité, l’efficience et les performances de votre organisation.", "Unabhängige und fachkundige Audits, die über die reine Konformitätsprüfung hinausgehen. Wir identifizieren Risiken, Verbesserungspotenziale und Chancen, um Effizienz, Wirksamkeit und Leistung Ihrer Organisation zu stärken.", "Auditorías independientes y expertas que van más allá de la comprobación de conformidad. Identificamos riesgos, potencial de mejora y oportunidades para reforzar la eficiencia, la eficacia y el desempeño de su organización."],
    ["Interne, geïntegreerde en compliance-audits, zowel nationaal als internationaal, binnen uiteenlopende sectoren.", "Internal, integrated and compliance audits, both national and international, across a wide range of sectors.", "Audits internes, intégrés et de conformité, tant nationaux qu’internationaux, dans des secteurs variés.", "Interne, integrierte und Compliance-Audits, national wie international, in unterschiedlichsten Branchen.", "Auditorías internas, integradas y de cumplimiento, tanto nacionales como internacionales, en sectores muy diversos."],
    ["Ontdek de meerwaarde van onze audits", "Discover the added value of our audits", "Découvrez la valeur ajoutée de nos audits", "Entdecken Sie den Mehrwert unserer Audits", "Descubra el valor añadido de nuestras auditorías"],
    ["Interim", "Interim", "Intérim", "Interim", "Interim"],
    ["Expertise wanneer het ertoe doet", "Expertise when it matters", "L’expertise là où elle compte", "Expertise, wenn es darauf ankommt", "Experiencia cuando más importa"],
    ["Tijdelijke versterking van uw organisatie met ervaren managementexpertise op het gebied van kwaliteit, informatiebeveiliging, milieu en arbeidsveiligheid.", "Temporary reinforcement of your organisation with experienced management expertise in quality, information security, environment and occupational safety.", "Renfort temporaire de votre organisation avec une expertise de management éprouvée en qualité, sécurité de l’information, environnement et sécurité au travail.", "Befristete Verstärkung Ihrer Organisation mit erfahrener Managementexpertise in den Bereichen Qualität, Informationssicherheit, Umwelt und Arbeitssicherheit.", "Refuerzo temporal de su organización con experiencia directiva en calidad, seguridad de la información, medio ambiente y seguridad laboral."],
    ["Wij nemen verantwoordelijkheid, waarborgen de continuïteit van uw managementsystemen en ondersteunen uw organisatie tijdens verandertrajecten, capaciteitsproblemen of strategische projecten.", "We take responsibility, safeguard the continuity of your management systems and support your organisation during change programmes, capacity issues or strategic projects.", "Nous prenons la responsabilité, assurons la continuité de vos systèmes de management et soutenons votre organisation lors de changements, de problèmes de capacité ou de projets stratégiques.", "Wir übernehmen Verantwortung, sichern die Kontinuität Ihrer Managementsysteme und unterstützen Ihre Organisation bei Veränderungsprozessen, Kapazitätsengpässen oder strategischen Projekten.", "Asumimos responsabilidades, garantizamos la continuidad de sus sistemas de gestión y apoyamos a su organización en procesos de cambio, problemas de capacidad o proyectos estratégicos."],
    ["Direct inzetbaar. Daadkrachtig. Resultaatgericht.", "Ready to deploy. Decisive. Results-driven.", "Immédiatement opérationnel. Déterminé. Orienté résultats.", "Sofort einsatzbereit. Entschlossen. Ergebnisorientiert.", "Disponible de inmediato. Decidido. Orientado a resultados."],
    ["Ontdek onze interim managementdiensten", "Discover our interim management services", "Découvrez nos services de management intérimaire", "Entdecken Sie unsere Interim-Management-Dienstleistungen", "Descubra nuestros servicios de gestión interina"],
    ["Veiligheid", "Safety", "Sécurité", "Sicherheit", "Seguridad"],
    ["Veiligheid als fundament voor succes", "Safety as the foundation for success", "La sécurité, fondement du succès", "Sicherheit als Fundament für Erfolg", "La seguridad como base del éxito"],
    ["Wij ondersteunen uw organisatie bij het creëren van een veilige, gezonde en duurzame werkomgeving.", "We support your organisation in creating a safe, healthy and sustainable working environment.", "Nous accompagnons votre organisation dans la création d’un environnement de travail sûr, sain et durable.", "Wir unterstützen Ihre Organisation dabei, ein sicheres, gesundes und nachhaltiges Arbeitsumfeld zu schaffen.", "Apoyamos a su organización en la creación de un entorno de trabajo seguro, saludable y sostenible."],
    ["Van wettelijke compliance, risicoanalyses en preventieplanning tot de implementatie van veiligheidsmanagementsystemen en de ontwikkeling van een proactieve veiligheidscultuur.", "From legal compliance, risk analyses and prevention planning to implementing safety management systems and developing a proactive safety culture.", "De la conformité légale, des analyses de risques et de la planification de la prévention à la mise en place de systèmes de management de la sécurité et au développement d’une culture de sécurité proactive.", "Von der gesetzlichen Compliance, Risikoanalysen und Präventionsplanung bis zur Einführung von Arbeitsschutzmanagementsystemen und der Entwicklung einer proaktiven Sicherheitskultur.", "Desde el cumplimiento legal, los análisis de riesgos y la planificación de la prevención hasta la implantación de sistemas de gestión de la seguridad y el desarrollo de una cultura de seguridad proactiva."],
    ["Praktische oplossingen die veiligheid structureel verankeren in uw dagelijkse bedrijfsvoering.", "Practical solutions that structurally embed safety in your day-to-day operations.", "Des solutions pratiques qui ancrent durablement la sécurité dans votre fonctionnement quotidien.", "Praktische Lösungen, die Sicherheit dauerhaft in Ihrem täglichen Betrieb verankern.", "Soluciones prácticas que consolidan la seguridad de forma estructural en su día a día."],
    ["Ontdek onze EHS- en preventiediensten", "Discover our EHS and prevention services", "Découvrez nos services EHS et de prévention", "Entdecken Sie unsere EHS- und Präventionsdienstleistungen", "Descubra nuestros servicios EHS y de prevención"],
    ["Digitale weerbaarheid. Duurzaam vertrouwen.", "Digital resilience. Lasting trust.", "Résilience numérique. Confiance durable.", "Digitale Resilienz. Nachhaltiges Vertrauen.", "Resiliencia digital. Confianza sostenible."],
    ["Wij ondersteunen uw organisatie bij het beschermen van bedrijfskritische informatie, persoonsgegevens en digitale bedrijfsprocessen.", "We support your organisation in protecting business-critical information, personal data and digital business processes.", "Nous accompagnons votre organisation dans la protection des informations critiques pour l’entreprise, des données personnelles et des processus numériques.", "Wir unterstützen Ihre Organisation beim Schutz geschäftskritischer Informationen, personenbezogener Daten und digitaler Geschäftsprozesse.", "Apoyamos a su organización en la protección de la información crítica para el negocio, de los datos personales y de los procesos empresariales digitales."],
    ["Van cybersecurityrisicoanalyses en wettelijke compliance tot de implementatie en het beheer van informatieveiligheidsmanagementsystemen.", "From cybersecurity risk analyses and legal compliance to the implementation and management of information security management systems.", "Des analyses de risques de cybersécurité et de la conformité légale à la mise en œuvre et à la gestion de systèmes de management de la sécurité de l’information.", "Von Cybersicherheits-Risikoanalysen und gesetzlicher Compliance bis zur Einführung und Verwaltung von Managementsystemen für Informationssicherheit.", "Desde los análisis de riesgos de ciberseguridad y el cumplimiento legal hasta la implantación y gestión de sistemas de gestión de la seguridad de la información."],
    ["Een risicogebaseerde aanpak die uw digitale weerbaarheid versterkt, uw bedrijfscontinuïteit ondersteunt en het vertrouwen van uw stakeholders vergroot.", "A risk-based approach that strengthens your digital resilience, supports business continuity and increases the trust of your stakeholders.", "Une approche basée sur les risques qui renforce votre résilience numérique, soutient la continuité de vos activités et accroît la confiance de vos parties prenantes.", "Ein risikobasierter Ansatz, der Ihre digitale Resilienz stärkt, Ihre Geschäftskontinuität unterstützt und das Vertrauen Ihrer Stakeholder erhöht.", "Un enfoque basado en riesgos que refuerza su resiliencia digital, apoya la continuidad de su negocio y aumenta la confianza de sus partes interesadas."],
    ["Ontdek onze informatieveiligheids- en privacydiensten", "Discover our information security and privacy services", "Découvrez nos services de sécurité de l’information et de protection de la vie privée", "Entdecken Sie unsere Dienstleistungen für Informationssicherheit und Datenschutz", "Descubra nuestros servicios de seguridad de la información y privacidad"],
    ["Pensioenfondsen", "Pension funds", "Fonds de pension", "Pensionsfonds", "Fondos de pensiones"],
    ["Deugdelijk bestuur. Duurzame zekerheid.", "Sound governance. Lasting security.", "Une gouvernance saine. Une sécurité durable.", "Solide Governance. Nachhaltige Sicherheit.", "Buena gobernanza. Seguridad duradera."],
    ["SCAS ondersteunt pensioenfondsen bij het versterken van hun governance, interne beheersing en wettelijke conformiteit.", "SCAS supports pension funds in strengthening their governance, internal control and legal compliance.", "SCAS accompagne les fonds de pension dans le renforcement de leur gouvernance, de leur contrôle interne et de leur conformité légale.", "SCAS unterstützt Pensionsfonds bei der Stärkung ihrer Governance, internen Kontrolle und gesetzlichen Konformität.", "SCAS apoya a los fondos de pensiones en el refuerzo de su gobernanza, su control interno y su conformidad legal."],
    ["Onafhankelijke expertise op het gebied van interne audit, risicobeheer, gegevensbescherming en informatieveiligheid, met bijzondere aandacht voor de verantwoordelijkheden van de raad van bestuur en de bescherming van de belangen van de aangeslotenen en begunstigden.", "Independent expertise in internal audit, risk management, data protection and information security, with special attention to the responsibilities of the board and the protection of the interests of members and beneficiaries.", "Une expertise indépendante en audit interne, gestion des risques, protection des données et sécurité de l’information, avec une attention particulière aux responsabilités du conseil d’administration et à la protection des intérêts des affiliés et bénéficiaires.", "Unabhängige Expertise in den Bereichen internes Audit, Risikomanagement, Datenschutz und Informationssicherheit, mit besonderer Aufmerksamkeit für die Verantwortung des Verwaltungsrats und den Schutz der Interessen der Angeschlossenen und Begünstigten.", "Experiencia independiente en auditoría interna, gestión de riesgos, protección de datos y seguridad de la información, con especial atención a las responsabilidades del consejo de administración y a la protección de los intereses de los afiliados y beneficiarios."],
    ["Ontdek onze dienstverlening voor pensioenfondsen", "Discover our services for pension funds", "Découvrez nos services pour les fonds de pension", "Entdecken Sie unsere Dienstleistungen für Pensionsfonds", "Descubra nuestros servicios para fondos de pensiones"],
    ["Beheerste risico's. Ondernemen met vertrouwen.", "Controlled risks. Doing business with confidence.", "Des risques maîtrisés. Entreprendre en toute confiance.", "Beherrschte Risiken. Unternehmerisch mit Zuversicht handeln.", "Riesgos controlados. Emprender con confianza."],
    ["SCAS vertaalt complexe wetgeving, normvereisten en contractuele verplichtingen naar concrete, beheersbare bedrijfsvereisten.", "SCAS translates complex legislation, standard requirements and contractual obligations into concrete, manageable business requirements.", "SCAS traduit une législation complexe, des exigences normatives et des obligations contractuelles en exigences métier concrètes et maîtrisables.", "SCAS übersetzt komplexe Gesetzgebung, Normanforderungen und vertragliche Verpflichtungen in konkrete, beherrschbare betriebliche Anforderungen.", "SCAS traduce la legislación compleja, los requisitos normativos y las obligaciones contractuales en exigencias empresariales concretas y controlables."],
    ["Door toepasselijke verplichtingen systematisch in kaart te brengen, risico's te beoordelen, verantwoordelijkheden vast te leggen en gerichte beheersmaatregelen te implementeren, ondersteunen wij uw organisatie bij het aantoonbaar voldoen aan haar verplichtingen.", "By systematically mapping applicable obligations, assessing risks, defining responsibilities and implementing targeted control measures, we help your organisation demonstrably meet its obligations.", "En recensant systématiquement les obligations applicables, en évaluant les risques, en définissant les responsabilités et en mettant en œuvre des mesures de maîtrise ciblées, nous aidons votre organisation à respecter démontrablement ses obligations.", "Indem wir anwendbare Verpflichtungen systematisch erfassen, Risiken bewerten, Verantwortlichkeiten festlegen und gezielte Steuerungsmaßnahmen umsetzen, unterstützen wir Ihre Organisation dabei, ihre Verpflichtungen nachweislich zu erfüllen.", "Mediante la identificación sistemática de las obligaciones aplicables, la evaluación de riesgos, la asignación de responsabilidades y la implantación de medidas de control específicas, apoyamos a su organización en el cumplimiento demostrable de sus obligaciones."],
    ["Van reactieve compliance naar proactieve risicobeheersing, zodat u zich met meer gemoedsrust kunt concentreren op uw kernactiviteiten.", "From reactive compliance to proactive risk management, so that you can focus on your core activities with greater peace of mind.", "De la conformité réactive à la maîtrise proactive des risques, pour vous concentrer sur vos activités clés avec davantage de sérénité.", "Von reaktiver Compliance zu proaktivem Risikomanagement, damit Sie sich mit mehr Gelassenheit auf Ihre Kerntätigkeiten konzentrieren können.", "De una compliance reactiva a una gestión de riesgos proactiva, para que pueda concentrarse con más tranquilidad en su actividad principal."],
    ["Ontdek hoe wij uw risico's en compliance beheersbaar maken", "Discover how we make your risks and compliance manageable", "Découvrez comment nous rendons vos risques et votre conformité maîtrisables", "Entdecken Sie, wie wir Ihre Risiken und Ihre Compliance beherrschbar machen", "Descubra cómo hacemos manejables sus riesgos y su cumplimiento"],
    ["Geïntegreerd management", "Integrated management", "Management intégré", "Integriertes Management", "Gestión integrada"],
    ["Verschillende normen. Eén organisatie. Eén managementsysteem.", "Different standards. One organisation. One management system.", "Différentes normes. Une organisation. Un seul système de management.", "Verschiedene Normen. Eine Organisation. Ein Managementsystem.", "Varias normas. Una organización. Un sistema de gestión."],
    ["Kwaliteit, milieu, informatiebeveiliging, veiligheid en energie zijn geen afzonderlijke bedrijfsactiviteiten, maar maken integraal deel uit van uw dagelijkse bedrijfsvoering.", "Quality, environment, information security, safety and energy are not separate business activities, but form an integral part of your day-to-day operations.", "La qualité, l’environnement, la sécurité de l’information, la sécurité et l’énergie ne sont pas des activités distinctes, mais font partie intégrante de votre fonctionnement quotidien.", "Qualität, Umwelt, Informationssicherheit, Sicherheit und Energie sind keine getrennten Geschäftsaktivitäten, sondern integraler Bestandteil Ihres täglichen Betriebs.", "La calidad, el medio ambiente, la seguridad de la información, la seguridad y la energía no son actividades empresariales separadas, sino parte integral de su día a día."],
    ["Normen", "Standards", "Normes", "Normen", "Normas"],
    ["Voordelen", "Benefits", "Avantages", "Vorteile", "Ventajas"],
    ["De PDCA-cyclus Plan, Do, Check en Act rond één geïntegreerd managementsysteem", "The PDCA cycle Plan, Do, Check and Act around one integrated management system", "Le cycle PDCA Plan, Do, Check et Act autour d’un seul système de management intégré", "Der PDCA-Zyklus Plan, Do, Check und Act rund um ein integriertes Managementsystem", "El ciclo PDCA Plan, Do, Check y Act en torno a un sistema de gestión integrado"],
    ["Plan", "Plan", "Plan", "Plan", "Planificar"],
    ["Beleid &amp;", "Policy &amp;", "Politique &amp;", "Politik &amp;", "Política &amp;"],
    ["doelstellingen", "objectives", "objectifs", "Ziele", "objetivos"],
    ["Geïntegreerd", "Integrated", "Système", "Integriertes", "Sistema"],
    ["management-", "management", "de management", "Management-", "integrado de"],
    ["systeem", "system", "intégré", "system", "gestión"],
    [`<b>ISO 9001</b>Kwaliteit`, `<b>ISO 9001</b>Quality`, `<b>ISO 9001</b>Qualité`, "<b>ISO 9001</b>Qualität", "<b>ISO 9001</b>Calidad"],
    [`<b>ISO 14001</b>Milieu`, `<b>ISO 14001</b>Environment`, `<b>ISO 14001</b>Environnement`, "<b>ISO 14001</b>Umwelt", "<b>ISO 14001</b>Medio ambiente"],
    [`<b>ISO 27001</b>Informatiebeveiliging`, `<b>ISO 27001</b>Information security`, `<b>ISO 27001</b>Sécurité de l’information`, "<b>ISO 27001</b>Informationssicherheit", "<b>ISO 27001</b>Seguridad de la información"],
    [`<b>ISO 45001</b>Veiligheid &amp; gezondheid`, `<b>ISO 45001</b>Health &amp; safety`, `<b>ISO 45001</b>Santé &amp; sécurité`, "<b>ISO 45001</b>Sicherheit &amp; Gesundheit", "<b>ISO 45001</b>Seguridad y salud"],
    [`<b>ISO 50001</b>Energie`, `<b>ISO 50001</b>Energy`, `<b>ISO 50001</b>Énergie`, "<b>ISO 50001</b>Energie", "<b>ISO 50001</b>Energía"],
    [`<b>Kostenoptimalisatie</b>Minder dubbel werk en een optimale inzet van middelen.`, `<b>Cost optimisation</b>Less duplicated work and optimal use of resources.`, `<b>Optimisation des coûts</b>Moins de travail en double et une utilisation optimale des moyens.`, "<b>Kostenoptimierung</b>Weniger Doppelarbeit und ein optimaler Einsatz der Mittel.", "<b>Optimización de costes</b>Menos trabajo duplicado y un uso óptimo de los recursos."],
    [`<b>Uniforme bedrijfsvoering</b>Consistente processen, procedures en verantwoordelijkheden.`, `<b>Uniform operations</b>Consistent processes, procedures and responsibilities.`, `<b>Fonctionnement uniforme</b>Processus, procédures et responsabilités cohérents.`, "<b>Einheitliche Betriebsführung</b>Konsistente Prozesse, Verfahren und Verantwortlichkeiten.", "<b>Gestión uniforme</b>Procesos, procedimientos y responsabilidades coherentes."],
    [`<b>Geïntegreerd risicobeheer</b>Overkoepelend inzicht in bedrijfsrisico's en opportuniteiten.`, `<b>Integrated risk management</b>Overarching insight into business risks and opportunities.`, `<b>Gestion des risques intégrée</b>Vision globale des risques et opportunités de l’entreprise.`, "<b>Integriertes Risikomanagement</b>Übergreifender Überblick über Geschäftsrisiken und Chancen.", "<b>Gestión integrada de riesgos</b>Visión global de los riesgos empresariales y las oportunidades."],
    [`<b>Geoptimaliseerde audits</b>Gecombineerde interne audits en, waar mogelijk, geïntegreerde certificatie-audits.`, `<b>Optimised audits</b>Combined internal audits and, where possible, integrated certification audits.`, `<b>Audits optimisés</b>Audits internes combinés et, si possible, audits de certification intégrés.`, "<b>Optimierte Audits</b>Kombinierte interne Audits und, wo möglich, integrierte Zertifizierungsaudits.", "<b>Auditorías optimizadas</b>Auditorías internas combinadas y, cuando sea posible, auditorías de certificación integradas."],
    [`<b>Strategische besluitvorming</b>Samenhangend inzicht in de prestaties van de organisatie.`, `<b>Strategic decision-making</b>Coherent insight into the organisation’s performance.`, `<b>Prise de décision stratégique</b>Vision cohérente des performances de l’organisation.`, "<b>Strategische Entscheidungsfindung</b>Zusammenhängende Einsicht in die Leistung der Organisation.", "<b>Toma de decisiones estratégica</b>Visión coherente del desempeño de la organización."],
    [`<b>Schaalbaarheid</b>Nieuwe normen, wettelijke vereisten en klanteneisen kunnen gemakkelijker worden geïntegreerd.`, `<b>Scalability</b>New standards, legal requirements and customer requirements can be integrated more easily.`, `<b>Évolutivité</b>De nouvelles normes, exigences légales et exigences clients s’intègrent plus facilement.`, "<b>Skalierbarkeit</b>Neue Normen, gesetzliche Anforderungen und Kundenanforderungen lassen sich leichter integrieren.", "<b>Escalabilidad</b>Las nuevas normas, los requisitos legales y las exigencias de los clientes se integran con mayor facilidad."],
    ["Eén geïntegreerd systeem", "One integrated system", "Un système intégré", "Ein integriertes System", "Un sistema integrado"],
    ["Eén beleid", "One policy", "Une seule politique", "Eine Politik", "Una política"],
    ["Geïntegreerd risicobeheer", "Integrated risk management", "Gestion des risques intégrée", "Integriertes Risikomanagement", "Gestión integrada de riesgos"],
    ["Gestroomlijnde processen", "Streamlined processes", "Processus rationalisés", "Optimierte Prozesse", "Procesos optimizados"],
    ["Centraal documentbeheer", "Central document management", "Gestion documentaire centralisée", "Zentrale Dokumentenverwaltung", "Gestión documental centralizada"],
    ["Eén auditprogramma", "One audit programme", "Un seul programme d’audit", "Ein Auditprogramm", "Un programa de auditoría"],
    ["Geïntegreerde directiebeoordeling", "Integrated management review", "Revue de direction intégrée", "Integrierte Managementbewertung", "Revisión por la dirección integrada"],
    ["Minder complexiteit, optimale inzet van middelen en een betere beheersing van uw organisatie.", "Less complexity, optimal use of resources and better control of your organisation.", "Moins de complexité, une utilisation optimale des moyens et une meilleure maîtrise de votre organisation.", "Weniger Komplexität, optimaler Mitteleinsatz und eine bessere Steuerung Ihrer Organisation.", "Menos complejidad, uso óptimo de los recursos y un mejor control de su organización."],
    [`Op maat<i>.</i> Pragmatisch<i>.</i> Betrokken<i>.</i>`, `Tailored<i>.</i> Pragmatic<i>.</i> Committed<i>.</i>`, `Sur mesure<i>.</i> Pragmatique<i>.</i> Engagé<i>.</i>`, "Maßgeschneidert<i>.</i> Pragmatisch<i>.</i> Engagiert<i>.</i>", "A medida<i>.</i> Pragmático<i>.</i> Comprometido<i>.</i>"],
    ["Op maat", "Tailored", "Sur mesure", "Maßgeschneidert", "A medida"],
    ["Pragmatisch", "Pragmatic", "Pragmatique", "Pragmatisch", "Pragmático"],
    ["Betrokken", "Committed", "Engagé", "Engagiert", "Comprometido"],
    ["Zo werkt SCAS", "How SCAS works", "Comment SCAS travaille", "So arbeitet SCAS", "Así trabaja SCAS"],
    ["Stap 1", "Step 1", "Étape 1", "Schritt 1", "Paso 1"],
    ["Opdracht overlopen", "Review the brief", "Revue de la mission", "Auftrag durchgehen", "Repasar el encargo"],
    ["Taken en verwachtingen scherpstellen.", "Clarify tasks and expectations.", "Préciser les tâches et les attentes.", "Aufgaben und Erwartungen präzisieren.", "Precisar tareas y expectativas."],
    ["Stap 2", "Step 2", "Étape 2", "Schritt 2", "Paso 2"],
    ["Actieplan", "Action plan", "Plan d’actions", "Maßnahmenplan", "Plan de acción"],
    ["Met een statusdashboard dat iedereen kan volgen.", "With a status dashboard that everyone can follow.", "Avec un tableau de bord d’état que chacun peut suivre.", "Mit einem Statusdashboard, das alle verfolgen können.", "Con un panel de estado que todos pueden seguir."],
    ["Stap 3", "Step 3", "Étape 3", "Schritt 3", "Paso 3"],
    ["De afgesproken taken, op kantoor en ter plaatse.", "The agreed tasks, in the office and on site.", "Les tâches convenues, au bureau et sur site.", "Die vereinbarten Aufgaben, im Büro und vor Ort.", "Las tareas acordadas, en la oficina y en el lugar de trabajo."],
    ["Stap 4", "Step 4", "Étape 4", "Schritt 4", "Paso 4"],
    ["Terugkoppeling", "Feedback", "Retour d’information", "Rückmeldung", "Retroalimentación"],
    ["Via het actieplan en vaste overlegmomenten.", "Through the action plan and regular consultation moments.", "Via le plan d’actions et des moments de concertation réguliers.", "Über den Maßnahmenplan und feste Besprechungstermine.", "A través del plan de acción y de reuniones de seguimiento periódicas."],
    [`Meer over onze werkwijze <span class="arrow"></span>`, `More about our approach <span class="arrow"></span>`, `En savoir plus sur notre méthode <span class="arrow"></span>`, "Mehr über unsere Vorgehensweise <span class=\"arrow\"></span>", "Más sobre nuestra metodología <span class=\"arrow\"></span>"],
    ["Hoe volwassen is uw managementsysteem?", "How mature is your management system?", "Quel est le degré de maturité de votre système de management ?", "Wie ausgereift ist Ihr Managementsystem?", "¿Qué madurez tiene su sistema de gestión?"],
    ["Beantwoord veertien vragen over de zeven hoofdstukken van de ISO-hoofdstructuur. U ziet meteen waar uw systeem sterk staat en waar de grootste winst ligt. Indicatief, anoniem en klaar in drie minuten.", "Answer fourteen questions about the seven chapters of the ISO high-level structure. You immediately see where your system is strong and where the greatest gains lie. Indicative, anonymous and done in three minutes.", "Répondez à quatorze questions sur les sept chapitres de la structure de haut niveau ISO. Vous voyez immédiatement où votre système est solide et où se trouvent les plus grands gains. Indicatif, anonyme et prêt en trois minutes.", "Beantworten Sie vierzehn Fragen zu den sieben Abschnitten der ISO-Grundstruktur. Sie sehen sofort, wo Ihr System stark ist und wo der größte Gewinn liegt. Unverbindlich, anonym und in drei Minuten erledigt.", "Responda catorce preguntas sobre las siete cláusulas de la estructura de alto nivel de ISO. Verá al instante dónde es fuerte su sistema y dónde está la mayor mejora. Orientativo, anónimo y listo en tres minutos."],
    [`Start de zelfscan <span class="arrow"></span>`, `Start the self-scan <span class="arrow"></span>`, `Lancez l’autoscan <span class="arrow"></span>`, "Starten Sie den Selbstcheck <span class=\"arrow\"></span>", "Inicie la autoevaluación <span class=\"arrow\"></span>"],
    ["Voorbeeldresultaat · ISO 9001", "Example result · ISO 9001", "Résultat indicatif · ISO 9001", "Beispielergebnis · ISO 9001", "Resultado de ejemplo · ISO 9001"],
    ["Gemiddeld 64 %, niveau ‘In opbouw’", "Average 64 %, level ‘Under development’", "Moyenne de 64 %, niveau ‘En construction’", "Durchschnitt 64 %, Stufe ‘In Aufbau’", "Media del 64 %, nivel ‘En construcción’"],
    ["Voorbeeldresultaat van de zelfscan als radargrafiek per hoofdstuk", "Example result of the self-scan as a radar chart per chapter", "Résultat indicatif de l’autoscan sous forme de graphique radar par chapitre", "Beispielergebnis des Selbstchecks als Radardiagramm pro Abschnitt", "Resultado de ejemplo de la autoevaluación como gráfico radar por cláusula"],
    ["Portret van Kurt Somers", "Portrait of Kurt Somers", "Portrait de Kurt Somers", "Porträt von Kurt Somers", "Retrato de Kurt Somers"],
    ["Bestuurder van SCAS", "Director of SCAS", "Administrateur de SCAS", "Geschäftsführer von SCAS", "Administrador de SCAS"],
    ["Kurt Somers combineert een master handelswetenschappen (IT-management) met meer dan vijftien jaar ervaring als auditor, kwaliteitsmanager en EHS-adviseur. Als certificatie-auditor kent hij beide kanten van de audittafel: hij weet waar een auditor op let, en hoe u dat in de praktijk organiseert.", "Kurt Somers combines a master’s degree in business sciences (IT management) with more than fifteen years of experience as an auditor, quality manager and EHS advisor. As a certification auditor, he knows both sides of the audit table: he knows what an auditor looks for, and how you organise that in practice.", "Kurt Somers allie un master en sciences commerciales (management informatique) à plus de quinze ans d’expérience comme auditeur, responsable qualité et conseiller EHS. En tant qu’auditeur de certification, il connaît les deux côtés de la table d’audit : il sait ce qu’un auditeur examine et comment vous l’organisez concrètement.", "Kurt Somers verbindet einen Master in Handelswissenschaften (IT-Management) mit mehr als fünfzehn Jahren Erfahrung als Auditor, Qualitätsmanager und EHS-Berater. Als Zertifizierungsauditor kennt er beide Seiten des Audittisches: Er weiß, worauf ein Auditor achtet, und wie Sie das in der Praxis organisieren.", "Kurt Somers combina un máster en Ciencias Empresariales (gestión de TI) con más de quince años de experiencia como auditor, responsable de calidad y consultor EHS. Como auditor de certificación, conoce ambos lados de la mesa de auditoría: sabe qué busca un auditor y cómo lo organiza usted en la práctica."],
    ["Opleiding", "Education", "Formation", "Ausbildung", "Formación"],
    ["Master Handelswetenschappen (IT-management)", "Master of Business Sciences (IT management)", "Master en sciences commerciales (management informatique)", "Master in Handelswissenschaften (IT-Management)", "Máster en Ciencias Empresariales (gestión de TI)"],
    ["&gt; 15 jaar ervaring", "&gt; 15 years of experience", "&gt; 15 ans d’expérience", "&gt; 15 Jahre Erfahrung", "&gt; 15 años de experiencia"],
    ["Auditor, kwaliteitsmanager en EHS-adviseur", "Auditor, quality manager and EHS advisor", "Auditeur, responsable qualité et conseiller EHS", "Auditor, Qualitätsmanager und EHS-Berater", "Auditor, responsable de calidad y consultor EHS"],
    ["&gt; 6 jaar certificatie-auditor", "&gt; 6 years as certification auditor", "&gt; 6 ans d’expérience comme auditeur de certification", "&gt; 6 Jahre Zertifizierungsauditor", "&gt; 6 años como auditor de certificación"],
    ["Onafhankelijke beoordeling en praktische implementatie", "Independent assessment and practical implementation", "Évaluation indépendante et mise en œuvre pratique", "Unabhängige Beurteilung und praktische Umsetzung", "Evaluación independiente e implementación práctica"],
    ["Expertise", "Expertise", "Expertise", "Expertise", "Especialidades"],
    ["ISO 9001 · ISO 14001 · ISO 45001 · ISO 27001 · geïntegreerde managementsystemen", "ISO 9001 · ISO 14001 · ISO 45001 · ISO 27001 · integrated management systems", "ISO 9001 · ISO 14001 · ISO 45001 · ISO 27001 · systèmes de management intégrés", "ISO 9001 · ISO 14001 · ISO 45001 · ISO 27001 · integrierte Managementsysteme", "ISO 9001 · ISO 14001 · ISO 45001 · ISO 27001 · sistemas de gestión integrados"],
    ["Een praktische implementator, geen papieren tijger.", "A practical implementer, not a paper tiger.", "Un implémenteur pragmatique, pas un tigre de papier.", "Ein praxisorientierter Umsetzer, kein Papiertiger.", "Un implantador práctico, no un tigre de papel."],
    ["Kurt Somers over zijn aanpak", "Kurt Somers on his approach", "Kurt Somers sur son approche", "Kurt Somers über seine Herangehensweise", "Kurt Somers sobre su enfoque"],
    [`Meer over Kurt <span class="arrow"></span>`, `More about Kurt <span class="arrow"></span>`, `En savoir plus sur Kurt <span class="arrow"></span>`, "Mehr über Kurt <span class=\"arrow\"></span>", "Más sobre Kurt <span class=\"arrow\"></span>"],
    ["Managementsystemen", "Management systems", "Systèmes de management", "Managementsysteme", "Sistemas de gestión"],
    ["Welke expertise past bij u?", "Which expertise suits you?", "Quelle expertise vous convient ?", "Welche Expertise passt zu Ihnen?", "¿Qué especialidad se adapta a usted?"],
    ["Ontdek met de ISO-zelfscan hoe volwassen uw managementsysteem is, of bekijk met de regelgevingswijzer welke wetten en normen voor u gelden.", "Discover with the ISO self-scan how mature your management system is, or use the regulatory finder to see which laws and standards apply to you.", "Découvrez avec l’autoscan ISO le degré de maturité de votre système de management, ou consultez l’outil réglementaire pour savoir quelles lois et normes vous concernent.", "Finden Sie mit dem ISO-Selbstcheck heraus, wie ausgereift Ihr Managementsystem ist, oder sehen Sie mit dem Regelungs-Wegweiser nach, welche Gesetze und Normen für Sie gelten.", "Descubra con la autoevaluación ISO qué madurez tiene su sistema de gestión, o consulte con la guía normativa qué leyes y normas le afectan."],
    ["Doe de zelfscan", "Take the self-scan", "Faites l’autoscan", "Machen Sie den Selbstcheck", "Haga la autoevaluación"],
    ["Normen en kaders", "Standards and frameworks", "Normes et référentiels", "Normen und Rahmenwerke", "Normas y marcos"],
    [`In welke normen en kaders is <span class="rb-accent">SCAS</span> gespecialiseerd?`, `Which standards and frameworks does <span class="rb-accent">SCAS</span> specialise in?`, `Quelles normes et quels référentiels font l’objet de l’expertise de <span class="rb-accent">SCAS</span> ?`, "Auf welche Normen und Rahmenwerke hat sich <span class=\"rb-accent\">SCAS</span> spezialisiert?", "¿En qué normas y marcos se especializa <span class=\"rb-accent\">SCAS</span>?"],
    ["SCAS ondersteunt organisaties bij de implementatie, auditing en continue verbetering van managementsystemen en compliancekaders op basis van internationale normen en relevante Europese regelgeving.", "SCAS supports organisations with the implementation, auditing and continuous improvement of management systems and compliance frameworks based on international standards and relevant European regulations.", "SCAS accompagne les organisations dans la mise en œuvre, l’audit et l’amélioration continue de systèmes de management et de référentiels de conformité, sur la base de normes internationales et de la réglementation européenne pertinente.", "SCAS unterstützt Organisationen bei der Einführung, Auditierung und kontinuierlichen Verbesserung von Managementsystemen und Compliance-Rahmenwerken auf Basis internationaler Normen und der relevanten europäischen Vorschriften.", "SCAS apoya a las organizaciones en la implantación, la auditoría y la mejora continua de sistemas de gestión y marcos de cumplimiento, sobre la base de normas internacionales y la normativa europea pertinente."],
    ["Kwaliteitsmanagement", "Quality management", "Management de la qualité", "Qualitätsmanagement", "Gestión de la calidad"],
    ["Borgt klantgerichte processen, consistente kwaliteit, klanttevredenheid en continue verbetering.", "Ensures customer-oriented processes, consistent quality, customer satisfaction and continuous improvement.", "Garantit des processus orientés client, une qualité constante, la satisfaction client et l’amélioration continue.", "Sichert kundenorientierte Prozesse, gleichbleibende Qualität, Kundenzufriedenheit und kontinuierliche Verbesserung.", "Garantiza procesos orientados al cliente, calidad constante, satisfacción del cliente y mejora continua."],
    ["Milieumanagement", "Environmental management", "Management environnemental", "Umweltmanagement", "Gestión ambiental"],
    ["Beheerst milieu-impact, waarborgt naleving van milieuwetgeving en versterkt duurzame prestaties (incl. EMAS).", "Controls environmental impact, ensures compliance with environmental legislation and strengthens sustainable performance (incl. EMAS).", "Maîtrise l’impact environnemental, garantit le respect de la législation environnementale et renforce les performances durables (y compris EMAS).", "Steuert die Umweltauswirkungen, sichert die Einhaltung des Umweltrechts und stärkt nachhaltige Leistungen (inkl. EMAS).", "Controla el impacto ambiental, garantiza el cumplimiento de la legislación medioambiental y refuerza el desempeño sostenible (incl. EMAS)."],
    ["Informatiebeveiliging", "Information security", "Sécurité de l’information", "Informationssicherheit", "Seguridad de la información"],
    ["Beschermt de vertrouwelijkheid, integriteit en beschikbaarheid van informatie en verlaagt cyberrisico's.", "Protects the confidentiality, integrity and availability of information and reduces cyber risks.", "Protège la confidentialité, l’intégrité et la disponibilité de l’information et réduit les cyberrisques.", "Schützt die Vertraulichkeit, Integrität und Verfügbarkeit von Informationen und senkt Cyberrisiken.", "Protege la confidencialidad, la integridad y la disponibilidad de la información y reduce los riesgos cibernéticos."],
    ["Veiligheid en gezondheid op het werk", "Health and safety at work", "Santé et sécurité au travail", "Sicherheit und Gesundheit am Arbeitsplatz", "Seguridad y salud en el trabajo"],
    ["Voorkomt arbeidsongevallen, beperkt gezondheidsrisico's en versterkt een veilige en gezonde werkcultuur (incl. VCA**).", "Prevents workplace accidents, limits health risks and strengthens a safe and healthy working culture (incl. VCA**).", "Prévient les accidents du travail, limite les risques pour la santé et renforce une culture de travail sûre et saine (y compris VCA**).", "Verhindert Arbeitsunfälle, begrenzt Gesundheitsrisiken und stärkt eine sichere und gesunde Arbeitskultur (inkl. VCA**).", "Previene los accidentes laborales, limita los riesgos para la salud y refuerza una cultura de trabajo segura y saludable (incl. VCA**)."],
    ["Energiemanagement", "Energy management", "Management de l’énergie", "Energiemanagement", "Gestión energética"],
    ["Optimaliseert energiegebruik, reduceert energiekosten en CO₂-uitstoot en verhoogt de energie-efficiëntie.", "Optimises energy use, reduces energy costs and CO₂ emissions and increases energy efficiency.", "Optimise la consommation d’énergie, réduit les coûts énergétiques et les émissions de CO₂ et améliore l’efficacité énergétique.", "Optimiert den Energieverbrauch, senkt Energiekosten und CO₂-Emissionen und erhöht die Energieeffizienz.", "Optimiza el consumo energético, reduce los costes energéticos y las emisiones de CO₂ y aumenta la eficiencia energética."],
    ["Auditen van managementsystemen", "Auditing management systems", "Audit des systèmes de management", "Auditierung von Managementsystemen", "Auditoría de sistemas de gestión"],
    ["Richtlijnen voor het plannen, uitvoeren en rapporteren van interne en externe audits van managementsystemen.", "Guidelines for planning, carrying out and reporting internal and external audits of management systems.", "Lignes directrices pour planifier, réaliser et rapporter les audits internes et externes des systèmes de management.", "Leitlinien für die Planung, Durchführung und Berichterstattung interner und externer Audits von Managementsystemen.", "Directrices para planificar, ejecutar e informar de auditorías internas y externas de sistemas de gestión."],
    ["Logistieke dienstverleners in de chemie", "Logistics service providers in the chemical sector", "Prestataires logistiques dans le secteur chimique", "Logistikdienstleister in der Chemie", "Proveedores logísticos en el sector químico"],
    ["Beoordeling van HSE-, kwaliteits- en veiligheidsprestaties bij logistieke diensten: Core, Transport Service, Tank Cleaning en Warehouse.", "Assessment of HSE, quality and safety performance of logistics services: Core, Transport Service, Tank Cleaning and Warehouse.", "Évaluation des performances HSE, qualité et sécurité des services logistiques : Core, Transport Service, Tank Cleaning et Warehouse.", "Bewertung der HSE-, Qualitäts- und Sicherheitsleistung bei Logistikdienstleistungen: Core, Transport Service, Tank Cleaning und Warehouse.", "Evaluación del desempeño en HSE, calidad y seguridad de los servicios logísticos: Core, Transport Service, Tank Cleaning y Warehouse."],
    ["Kwaliteitskader voor de correcte distributie, opslag en transport van geneesmiddelen, in lijn met de Europese GDP-richtlijnen.", "Quality framework for the correct distribution, storage and transport of medicinal products, in line with the European GDP guidelines.", "Référentiel qualité pour la distribution, le stockage et le transport corrects des médicaments, conformément aux lignes directrices européennes GDP.", "Qualitätsrahmen für die korrekte Distribution, Lagerung und den Transport von Arzneimitteln, im Einklang mit den europäischen GDP-Leitlinien.", "Marco de calidad para la correcta distribución, almacenamiento y transporte de medicamentos, en línea con las directrices europeas de GDP."],
    ["Assurance over dienstverlening", "Assurance on service delivery", "Assurance sur les prestations de services", "Assurance über Dienstleistungen", "Aseguramiento sobre servicios"],
    ["Onafhankelijk assurance-rapport over de opzet, het bestaan en de werking van interne beheersing bij een dienstverlener (Type I en Type II).", "Independent assurance report on the design, existence and operation of internal control at a service provider (Type I and Type II).", "Rapport d’assurance indépendant sur la conception, l’existence et le fonctionnement du contrôle interne chez un prestataire de services (Type I et Type II).", "Unabhängiger Assurance-Bericht über Gestaltung, Bestehen und Wirksamkeit der internen Kontrollen bei einem Dienstleister (Typ I und Typ II).", "Informe de aseguramiento independiente sobre el diseño, la existencia y el funcionamiento del control interno de un proveedor de servicios (Tipo I y Tipo II)."],
    ["Cyberbeveiligingsrichtlijn (EU)", "Cybersecurity Directive (EU)", "Directive sur la cybersécurité (UE)", "Cybersicherheitsrichtlinie (EU)", "Directiva de ciberseguridad (UE)"],
    ["Europese richtlijn voor een hoger niveau van cybersecurity en weerbaarheid van essentiële en belangrijke sectoren (van kracht in België sinds 18 oktober 2024).", "European directive for a higher level of cybersecurity and resilience in essential and important sectors (in force in Belgium since 18 October 2024).", "Directive européenne visant un niveau plus élevé de cybersécurité et de résilience dans les secteurs essentiels et importants (en vigueur en Belgique depuis le 18 octobre 2024).", "Europäische Richtlinie für ein höheres Niveau der Cybersicherheit und Resilienz wesentlicher und wichtiger Sektoren (in Belgien in Kraft seit dem 18. Oktober 2024).", "Directiva europea para un mayor nivel de ciberseguridad y resiliencia de los sectores esenciales e importantes (en vigor en Bélgica desde el 18 de octubre de 2024)."],
    ["Digitale operationele weerbaarheid", "Digital operational resilience", "Résilience opérationnelle numérique", "Digitale operationale Resilienz", "Resiliencia operativa digital"],
    ["EU-verordening voor de financiële sector die de ICT-weerbaarheid, continuïteit en het beheer van digitale risico's versterkt (van toepassing sinds 17 januari 2025).", "EU regulation for the financial sector that strengthens ICT resilience, continuity and the management of digital risks (applicable since 17 January 2025).", "Règlement européen pour le secteur financier qui renforce la résilience TIC, la continuité et la gestion des risques numériques (applicable depuis le 17 janvier 2025).", "EU-Verordnung für den Finanzsektor, die die IKT-Resilienz, die Kontinuität und das Management digitaler Risiken stärkt (anwendbar seit dem 17. Januar 2025).", "Reglamento de la UE para el sector financiero que refuerza la resiliencia TIC, la continuidad y la gestión de los riesgos digitales (aplicable desde el 17 de enero de 2025)."],
    ["Algemene verordening gegevensbescherming", "General Data Protection Regulation", "Règlement général sur la protection des données", "Datenschutz-Grundverordnung", "Reglamento General de Protección de Datos"],
    ["EU-regelgeving voor de bescherming van persoonsgegevens, met eisen voor rechtmatigheid, beveiliging, transparantie en verantwoording (accountability).", "EU regulation on the protection of personal data, with requirements for lawfulness, security, transparency and accountability.", "Réglementation européenne sur la protection des données à caractère personnel, avec des exigences de licéité, de sécurité, de transparence et de responsabilité (accountability).", "EU-Verordnung zum Schutz personenbezogener Daten mit Anforderungen an Rechtmäßigkeit, Sicherheit, Transparenz und Rechenschaftspflicht (Accountability).", "Normativa de la UE para la protección de datos personales, con requisitos de licitud, seguridad, transparencia y responsabilidad proactiva (accountability)."],
    ["Europese AI Act (EU) 2024/1689", "EU AI Act (EU) 2024/1689", "Règlement européen sur l’IA (UE) 2024/1689", "Europäischer AI Act (EU) 2024/1689", "AI Act europeo (UE) 2024/1689"],
    ["Regelgeving voor betrouwbare en verantwoorde AI", "Rules for trustworthy and responsible AI", "Réglementation pour une IA fiable et responsable", "Vorschriften für vertrauenswürdige und verantwortungsvolle KI", "Normativa para una IA fiable y responsable"],
    ["EU-kader voor de ontwikkeling, het op de markt brengen en het gebruik van AI-systemen, met risicoclassificatie, governance, risicobeheersing, transparantie, data-kwaliteit, menselijk toezicht en conformiteitsbeoordeling.", "EU framework for the development, placing on the market and use of AI systems, with risk classification, governance, risk control, transparency, data quality, human oversight and conformity assessment.", "Cadre européen pour le développement, la mise sur le marché et l’utilisation des systèmes d’IA, comprenant la classification des risques, la gouvernance, la maîtrise des risques, la transparence, la qualité des données, la supervision humaine et l’évaluation de conformité.", "EU-Rahmen für die Entwicklung, das Inverkehrbringen und die Nutzung von KI-Systemen, mit Risikoklassifizierung, Governance, Risikosteuerung, Transparenz, Datenqualität, menschlicher Aufsicht und Konformitätsbewertung.", "Marco de la UE para el desarrollo, la comercialización y el uso de sistemas de IA, con clasificación de riesgos, gobernanza, gestión de riesgos, transparencia, calidad de los datos, supervisión humana y evaluación de la conformidad."],
    [`Een managementsysteem dat uw organisatie <span class="rb-accent">echt aanstuurt</span>`, `A management system that truly <span class="rb-accent">steers</span> your organisation`, `Un système de management qui <span class="rb-accent">pilote réellement</span> votre organisation`, "Ein Managementsystem, das Ihre Organisation <span class=\"rb-accent\">wirklich steuert</span>", "Un sistema de gestión que <span class=\"rb-accent\">realmente dirige</span> su organización"],
    ["SCAS ondersteunt uw organisatie bij de implementatie, het beheer en de optimalisatie van managementsystemen op basis van internationale ISO-normen en relevante sector- en regelgeving. Praktisch, doeltreffend en afgestemd op uw activiteiten, met een slanke en werkbare documentatie.", "SCAS supports your organisation with the implementation, management and optimisation of management systems based on international ISO standards and relevant sector and regulatory requirements. Practical, effective and tailored to your activities, with lean and workable documentation.", "SCAS accompagne votre organisation dans la mise en œuvre, la gestion et l’optimisation de systèmes de management fondés sur les normes ISO internationales et la réglementation sectorielle pertinente. Pratique, efficace et adapté à vos activités, avec une documentation légère et fonctionnelle.", "SCAS unterstützt Ihre Organisation bei der Einführung, Verwaltung und Optimierung von Managementsystemen auf Basis internationaler ISO-Normen und der relevanten Branchen- und Rechtsvorschriften. Praktisch, wirksam und auf Ihre Tätigkeiten abgestimmt, mit einer schlanken und praxistauglichen Dokumentation.", "SCAS apoya a su organización en la implantación, la gestión y la optimización de sistemas de gestión basados en las normas ISO internacionales y en la normativa sectorial y legal pertinente. Práctico, eficaz y adaptado a sus actividades, con una documentación ligera y manejable."],
    ["Conformiteit en risicobeheersing", "Compliance and risk control", "Conformité et maîtrise des risques", "Konformität und Risikosteuerung", "Cumplimiento y control de riesgos"],
    ["Efficiëntere processen", "More efficient processes", "Processus plus efficaces", "Effizientere Prozesse", "Procesos más eficientes"],
    ["Betere prestaties en continuïteit", "Better performance and continuity", "Meilleures performances et continuité", "Bessere Leistung und Kontinuität", "Mejores resultados y continuidad"],
    ["Betrokken medewerkers en een sterke cultuur", "Engaged employees and a strong culture", "Collaborateurs impliqués et une culture forte", "Engagierte Mitarbeitende und eine starke Kultur", "Empleados comprometidos y una cultura sólida"],
    [`Plan een gesprek <span class="arrow"></span>`, `Schedule a call <span class="arrow"></span>`, `Planifier un échange <span class="arrow"></span>`, "Vereinbaren Sie ein Gespräch <span class=\"arrow\"></span>", "Concierte una conversación <span class=\"arrow\"></span>"],
    ["Aanpak", "Approach", "Méthode", "Vorgehen", "Enfoque"],
    ["Nulmeting, GAP-analyse, implementatie en certificatie", "Baseline measurement, gap analysis, implementation and certification", "État des lieux, analyse des écarts, mise en œuvre et certification", "Nullmessung, GAP-Analyse, Umsetzung und Zertifizierung", "Medición inicial, análisis GAP, implantación y certificación"],
    ["Deliverables", "Deliverables", "Livrables", "Ergebnisse", "Entregables"],
    ["Procesmodellen, pragmatische documentatie, beheer in SharePoint en KPI-dashboards", "Process models, pragmatic documentation, management in SharePoint and KPI dashboards", "Modèles de processus, documentation pragmatique, gestion dans SharePoint et tableaux de bord KPI", "Prozessmodelle, pragmatische Dokumentation, Verwaltung in SharePoint und KPI-Dashboards", "Modelos de procesos, documentación pragmática, gestión en SharePoint y paneles de KPI"],
    [`Wat een managementsysteem u <span class="rb-accent">oplevert</span>`, `What a management system <span class="rb-accent">delivers</span> for you`, `Ce qu’un système de management <span class="rb-accent">vous apporte</span>`, "Was ein Managementsystem Ihnen <span class=\"rb-accent\">bringt</span>", "Lo que <span class=\"rb-accent\">le aporta</span> un sistema de gestión"],
    ["Een managementsysteem is het geheel van beleid, doelstellingen, processen en werkinstructies waarmee u uw bedrijfsdoelstellingen op een gestructureerde en beheersbare manier realiseert.", "A management system is the whole of policy, objectives, processes and work instructions with which you achieve your business objectives in a structured and controllable way.", "Un système de management est l’ensemble de la politique, des objectifs, des processus et des instructions de travail qui vous permettent d’atteindre vos objectifs d’entreprise de manière structurée et maîtrisée.", "Ein Managementsystem ist das Gesamtpaket aus Politik, Zielen, Prozessen und Arbeitsanweisungen, mit dem Sie Ihre Unternehmensziele strukturiert und beherrschbar erreichen.", "Un sistema de gestión es el conjunto de política, objetivos, procesos e instrucciones de trabajo con el que usted alcanza sus objetivos empresariales de forma estructurada y controlable."],
    [`Een raamwerk om uw organisatie <b>gericht te sturen</b>`, `A framework for <b>steering your organisation in a focused way</b>`, `Un cadre pour <b>piloter votre organisation de façon ciblée</b>`, "Ein Rahmen, um Ihre Organisation <b>gezielt zu steuern</b>", "Un marco para dirigir su organización <b>con precisión</b>"],
    [`Continue verbetering en <b>professionalisering</b>`, `Continuous improvement and <b>professionalisation</b>`, `Amélioration continue et <b>professionnalisation</b>`, "Kontinuierliche Verbesserung und <b>Professionalisierung</b>", "Mejora continua y <b>profesionalización</b>"],
    [`<b>Meer vertrouwen</b> bij klanten, partners en toezichthouders`, `<b>More trust</b> among customers, partners and regulators`, `<b>Davantage de confiance</b> auprès des clients, partenaires et autorités de contrôle`, "<b>Mehr Vertrauen</b> bei Kunden, Partnern und Aufsichtsbehörden", "<b>Más confianza</b> de clientes, socios y supervisores"],
    [`Een <b>constante kwaliteit</b> van uw producten en diensten`, `A <b>consistent quality</b> of your products and services`, `Une <b>qualité constante</b> de vos produits et services`, "Eine <b>gleichbleibende Qualität</b> Ihrer Produkte und Dienstleistungen", "Una <b>calidad constante</b> de sus productos y servicios"],
    ["Maturiteitsmeting", "Maturity assessment", "Évaluation de la maturité", "Reifegradmessung", "Medición de madurez"],
    ["We evalueren uw huidige situatie ten opzichte van de norm(en) en bepalen de gaps en prioriteiten met een heldere actieaanpak.", "We assess your current situation against the standard(s) and determine the gaps and priorities with a clear action approach.", "Nous évaluons votre situation actuelle par rapport à la ou aux normes et déterminons les écarts et les priorités grâce à une approche d’actions claire.", "Wir bewerten Ihre aktuelle Situation im Verhältnis zur Norm bzw. zu den Normen und bestimmen mit einem klaren Vorgehen die Lücken und Prioritäten.", "Evaluamos su situación actual con respecto a la(s) norma(s) y determinamos las brechas y prioridades con un enfoque de actuación claro."],
    ["GAP-analyse en actieplan", "Gap analysis and action plan", "Analyse des écarts et plan d’actions", "GAP-Analyse und Maßnahmenplan", "Análisis GAP y plan de acción"],
    ["We toetsen de huidige werkwijze aan de normvereisten, vertalen de bevindingen naar concrete acties en een realistische planning.", "We check the current way of working against the requirements of the standard, translate the findings into concrete actions and a realistic schedule.", "Nous confrontons les pratiques actuelles aux exigences de la norme, traduisons les constats en actions concrètes et en un planning réaliste.", "Wir prüfen die aktuelle Vorgehensweise anhand der Normanforderungen, übersetzen die Feststellungen in konkrete Maßnahmen und eine realistische Planung.", "Contrastamos la forma de trabajo actual con los requisitos de la norma, traducimos los hallazgos en acciones concretas y en una planificación realista."],
    ["Implementatie", "Implementation", "Mise en œuvre", "Umsetzung", "Implantación"],
    ["We (her)ontwerpen processen, stellen de nodige documentatie op en begeleiden de implementatie, in nauwe samenwerking met uw team.", "We (re)design processes, prepare the necessary documentation and guide the implementation, in close collaboration with your team.", "Nous (re)concevons les processus, établissons la documentation nécessaire et accompagnons la mise en œuvre, en étroite collaboration avec votre équipe.", "Wir gestalten Prozesse (neu), erstellen die nötige Dokumentation und begleiten die Umsetzung in enger Zusammenarbeit mit Ihrem Team.", "Diseñamos (o rediseñamos) procesos, elaboramos la documentación necesaria y acompañamos la implantación, en estrecha colaboración con su equipo."],
    ["Certificatie", "Certification", "Certification", "Zertifizierung", "Certificación"],
    ["We bereiden u voor op de externe audit, ondersteunen tijdens de audit en begeleiden de opvolging van bevindingen, tot en met certificatie.", "We prepare you for the external audit, support you during the audit and guide the follow-up of findings, up to and including certification.", "Nous vous préparons à l’audit externe, vous accompagnons pendant l’audit et suivons le traitement des constats, jusqu’à la certification.", "Wir bereiten Sie auf das externe Audit vor, unterstützen Sie während des Audits und begleiten die Nachverfolgung der Feststellungen bis zur Zertifizierung.", "Le preparamos para la auditoría externa, le apoyamos durante la auditoría y acompañamos el seguimiento de los hallazgos hasta la certificación."],
    ["Takenpakket", "Scope of work", "Périmètre de la mission", "Aufgabenpaket", "Paquete de tareas"],
    [`Wat SCAS <span class="rb-accent">opzet en onderhoudt</span>`, `What SCAS <span class="rb-accent">sets up and maintains</span>`, `Ce que SCAS <span class="rb-accent">met en place et entretient</span>`, "Was SCAS <span class=\"rb-accent\">aufbaut und pflegt</span>", "Lo que SCAS <span class=\"rb-accent\">diseña y mantiene</span>"],
    [`Praktische en resultaatgerichte <b>ondersteuning</b> voor de opbouw, uitrol en duurzame werking van uw managementsysteem(en).`, `Practical, results-driven <b>support</b> for the set-up, roll-out and lasting operation of your management system(s).`, `Un <b>accompagnement</b> pratique et orienté résultats pour la mise en place, le déploiement et le fonctionnement durable de vos systèmes de management.`, "Praktische und ergebnisorientierte <b>Unterstützung</b> beim Aufbau, bei der Einführung und dem dauerhaften Betrieb Ihres Managementsystems bzw. Ihrer Managementsysteme.", "<b>Apoyo</b> práctico y orientado a resultados para la creación, el despliegue y el funcionamiento sostenible de su(s) sistema(s) de gestión."],
    ["Systeemopbouw", "System set-up", "Mise en place du système", "Systemaufbau", "Diseño del sistema"],
    ["Een solide en praktisch managementsysteem.", "A solid and practical management system.", "Un système de management solide et pratique.", "Ein solides und praxisnahes Managementsystem.", "Un sistema de gestión sólido y práctico."],
    ["Geïntegreerd managementsysteem conform de geldende norm(en)", "Integrated management system in line with the applicable standard(s)", "Système de management intégré conforme à la ou aux normes applicables", "Integriertes Managementsystem gemäß der geltenden Norm(en)", "Sistema de gestión integrado conforme a la(s) norma(s) vigente(s)"],
    ["Bedrijfsprocessen in Visio, contextmatrix en risicoanalyse", "Business processes in Visio, context matrix and risk analysis", "Processus métier dans Visio, matrice de contexte et analyse des risques", "Geschäftsprozesse in Visio, Kontextmatrix und Risikoanalyse", "Procesos empresariales en Visio, matriz de contexto y análisis de riesgos"],
    ["Documentbeheer met autorisatieregels in SharePoint", "Document management with authorisation rules in SharePoint", "Gestion documentaire avec règles d’autorisation dans SharePoint", "Dokumentenverwaltung mit Freigaberegeln in SharePoint", "Gestión documental con reglas de autorización en SharePoint"],
    ["Uitbreiding", "Expansion", "Extension", "Erweiterung", "Ampliación"],
    ["Evolueren naar een breder of geïntegreerd systeem.", "Evolving to a broader or integrated system.", "Évoluer vers un système plus large ou intégré.", "Weiterentwicklung zu einem breiteren oder integrierten System.", "Evolución hacia un sistema más amplio o integrado."],
    ["Milieu (ISO 14001, EMAS)", "Environment (ISO 14001, EMAS)", "Environnement (ISO 14001, EMAS)", "Umwelt (ISO 14001, EMAS)", "Medio ambiente (ISO 14001, EMAS)"],
    ["Informatieveiligheid (ISO 27001)", "Information security (ISO 27001)", "Sécurité de l’information (ISO 27001)", "Informationssicherheit (ISO 27001)", "Seguridad de la información (ISO 27001)"],
    ["Veiligheid en gezondheid (ISO 45001, VCA**)", "Health and safety (ISO 45001, VCA**)", "Santé et sécurité (ISO 45001, VCA**)", "Sicherheit und Gesundheit (ISO 45001, VCA**)", "Seguridad y salud (ISO 45001, VCA**)"],
    ["Risico's en kansen", "Risks and opportunities", "Risques et opportunités", "Risiken und Chancen", "Riesgos y oportunidades"],
    ["Beheersen van risico's en benutten van opportuniteiten.", "Controlling risks and seizing opportunities.", "Maîtriser les risques et saisir les opportunités.", "Risiken beherrschen und Chancen nutzen.", "Controlar los riesgos y aprovechar las oportunidades."],
    ["Opzet, actualisatie en opvolging van procesrisico's en kansen (incl. risicomatrix en maatregelen)", "Design, updating and follow-up of process risks and opportunities (incl. risk matrix and measures)", "Conception, actualisation et suivi des risques et opportunités des processus (y compris matrice des risques et mesures)", "Aufbau, Aktualisierung und Nachverfolgung von Prozessrisiken und Chancen (inkl. Risikomatrix und Maßnahmen)", "Diseño, actualización y seguimiento de los riesgos y oportunidades de los procesos (incl. matriz de riesgos y medidas)"],
    ["Audits", "Audits", "Audits", "Audits", "Auditorías"],
    ["Bewaken van conformiteit en effectiviteit.", "Monitoring conformity and effectiveness.", "Surveiller la conformité et l’efficacité.", "Überwachung von Konformität und Wirksamkeit.", "Vigilancia de la conformidad y la eficacia."],
    ["Driejarig auditplan en opvolging", "Three-year audit plan and follow-up", "Plan d’audit sur trois ans et suivi", "Dreijähriger Auditplan und Nachverfolgung", "Plan de auditoría trienal y seguimiento"],
    ["Opleiding en coaching van interne auditoren", "Training and coaching of internal auditors", "Formation et coaching des auditeurs internes", "Schulung und Coaching interner Auditoren", "Formación y coaching de auditores internos"],
    ["Gecombineerde multisite interne audits", "Combined multi-site internal audits", "Audits internes combinés multisites", "Kombinierte interne Multisite-Audits", "Auditorías internas combinadas multisede"],
    ["Afspraken en coördinatie met certificatie-instellingen", "Arrangements and coordination with certification bodies", "Accords et coordination avec les organismes de certification", "Absprachen und Koordination mit Zertifizierungsstellen", "Acuerdos y coordinación con los organismos de certificación"],
    ["Continue verbetering", "Continuous improvement", "Amélioration continue", "Kontinuierliche Verbesserung", "Mejora continua"],
    ["Van bevindingen naar duurzame resultaten.", "From findings to lasting results.", "Des constats aux résultats durables.", "Von Feststellungen zu nachhaltigen Ergebnissen.", "De los hallazgos a resultados sostenibles."],
    ["Opvolging van afwijkingen, corrigerende maatregelen en verbeteracties (CAPA)", "Follow-up of nonconformities, corrective actions and improvement actions (CAPA)", "Suivi des écarts, actions correctives et actions d’amélioration (CAPA)", "Nachverfolgung von Abweichungen, Korrekturmaßnahmen und Verbesserungsmaßnahmen (CAPA)", "Seguimiento de desviaciones, acciones correctivas y acciones de mejora (CAPA)"],
    ["Registratie- en rapporteringssysteem (bv. KPI's, acties en status)", "Recording and reporting system (e.g. KPIs, actions and status)", "Système d’enregistrement et de reporting (p. ex. KPI, actions et statut)", "Erfassungs- und Berichtssystem (z. B. KPIs, Maßnahmen und Status)", "Sistema de registro e información (p. ej. KPI, acciones y estado)"],
    ["Bewaken van consistentie en effectiviteit van processen en maatregelen", "Monitoring the consistency and effectiveness of processes and measures", "Surveillance de la cohérence et de l’efficacité des processus et des mesures", "Überwachung der Konsistenz und Wirksamkeit von Prozessen und Maßnahmen", "Vigilancia de la coherencia y la eficacia de los procesos y las medidas"],
    ["Directiebeoordeling", "Management review", "Revue de direction", "Managementbewertung", "Revisión por la dirección"],
    ["Sturen op prestaties en verbetering.", "Steering on performance and improvement.", "Piloter la performance et l’amélioration.", "Steuerung von Leistung und Verbesserung.", "Dirigir el desempeño y la mejora."],
    ["Jaarlijkse directiebeoordeling en opvolging", "Annual management review and follow-up", "Revue de direction annuelle et suivi", "Jährliche Managementbewertung und Nachverfolgung", "Revisión anual por la dirección y seguimiento"],
    ["KPI's afgestemd op de bedrijfsstrategie en doelstellingen", "KPIs aligned with business strategy and objectives", "KPI alignés sur la stratégie et les objectifs de l’entreprise", "KPIs, abgestimmt auf die Unternehmensstrategie und die Ziele", "KPI alineados con la estrategia empresarial y los objetivos"],
    ["Periodieke Q-EHS-raden (kwaliteit, milieu, veiligheid en gezondheid)", "Periodic Q-EHS councils (quality, environment, safety and health)", "Conseils Q-EHS périodiques (qualité, environnement, sécurité et santé)", "Regelmäßige Q-EHS-Gremien (Qualität, Umwelt, Sicherheit und Gesundheit)", "Comités periódicos Q-EHS (calidad, medio ambiente, seguridad y salud)"],
    ["Business process management", "Business process management", "Gestion des processus métier", "Business Process Management", "Gestión de procesos de negocio"],
    [`Bedrijfsprocessen <span class="rb-accent">helder in kaart gebracht</span>`, `Business processes <span class="rb-accent">clearly mapped</span>`, `Processus métier <span class="rb-accent">clairement cartographiés</span>`, "Geschäftsprozesse <span class=\"rb-accent\">klar abgebildet</span>", "Procesos empresariales <span class=\"rb-accent\">claramente representados</span>"],
    ["SCAS vertaalt uw bedrijfsprocessen naar heldere, beheersbare workflows in Microsoft Visio, afgestemd op de dagelijkse praktijk van uw organisatie.", "SCAS translates your business processes into clear, manageable workflows in Microsoft Visio, tailored to the day-to-day practice of your organisation.", "SCAS traduit vos processus métier en workflows clairs et maîtrisables dans Microsoft Visio, adaptés à la pratique quotidienne de votre organisation.", "SCAS übersetzt Ihre Geschäftsprozesse in klare, beherrschbare Workflows in Microsoft Visio, abgestimmt auf die tägliche Praxis Ihrer Organisation.", "SCAS traduce sus procesos empresariales en flujos de trabajo claros y controlables en Microsoft Visio, adaptados a la práctica diaria de su organización."],
    ["Onderhoudsvriendelijke procesmodellen in Visio", "Easy-to-maintain process models in Visio", "Modèles de processus faciles à maintenir dans Visio", "Wartungsfreundliche Prozessmodelle in Visio", "Modelos de procesos fáciles de mantener en Visio"],
    ["Duidelijke symbolenlegende en procestoelichtingen", "Clear symbol legend and process explanations", "Légende des symboles claire et explications de processus", "Klare Symbollegende und Prozesserläuterungen", "Leyenda de símbolos clara y explicaciones de los procesos"],
    ["Inzicht in risico's en beheersmaatregelen", "Insight into risks and control measures", "Vision des risques et des mesures de maîtrise", "Einblick in Risiken und Steuerungsmaßnahmen", "Visión de los riesgos y las medidas de control"],
    ["Heldere rollen en procesverantwoordelijkheden via swimlanes", "Clear roles and process responsibilities via swimlanes", "Rôles et responsabilités de processus clairs grâce aux swimlanes", "Klare Rollen und Prozessverantwortlichkeiten über Swimlanes", "Roles y responsabilidades de proceso claros mediante swimlanes"],
    ["Procesvoorbeeld – Transportplanning", "Process example – Transport planning", "Exemple de processus – Planification du transport", "Prozessbeispiel – Transportplanung", "Ejemplo de proceso – Planificación del transporte"],
    ["Vereenvoudigd procesvoorbeeld transportplanning in vier swimlanes: Input klant, Customer Service, Transportplanner en Output.", "Simplified process example transport planning in four swimlanes: Customer input, Customer Service, Transport planner and Output.", "Exemple simplifié de processus de planification du transport en quatre swimlanes : entrée client, Customer Service, planificateur de transport et sortie.", "Vereinfachtes Prozessbeispiel Transportplanung in vier Swimlanes: Kundeninput, Customer Service, Transportplaner und Output.", "Ejemplo simplificado de planificación del transporte en cuatro swimlanes: entrada del cliente, Customer Service, planificador de transporte y salida."],
    ["INPUT: Klant", "INPUT: Customer", "ENTRÉE : client", "INPUT: Kunde", "INPUT: Cliente"],
    ["Transportplanner", "Transport planner", "Planificateur de transport", "Transportplaner", "Planificador de transporte"],
    ["OUTPUT", "OUTPUT", "SORTIE", "OUTPUT", "OUTPUT"],
    ["Neen", "No", "Non", "Nein", "No"],
    ["Ja", "Yes", "Oui", "Ja", "Sí"],
    ["Transportaanvraag", "Transport request", "Demande de transport", "Transportanfrage", "Solicitud de transporte"],
    ["Aanvraag", "Request", "Demande", "Anfrage", "Solicitud"],
    ["registreren", "register", "enregistrer", "erfassen", "registrar"],
    ["Capaciteit", "Capacity", "Capacité", "Kapazität", "Capacidad"],
    ["verifiëren", "verify", "vérifier", "prüfen", "verificar"],
    ["beschikbaar?", "available?", "disponible ?", "verfügbar?", "¿disponible?"],
    ["Alternatief", "Alternative", "Alternative", "Alternative", "Alternativa"],
    ["afstemmen", "arrange", "convenir", "abstimmen", "coordinar"],
    ["Overleg met klant", "Consult the customer", "Concertation avec le client", "Abstimmung mit dem Kunden", "Consulta con el cliente"],
    ["Opdracht", "Order", "Commande", "Auftrag", "Encargo"],
    ["aanmaken", "create", "créer", "anlegen", "crear"],
    ["Orderbevestiging", "Order confirmation", "Confirmation de commande", "Auftragsbestätigung", "Confirmación de pedido"],
    ["Processtap / activiteit", "Process step / activity", "Étape de processus / activité", "Prozessschritt / Aktivität", "Paso del proceso / actividad"],
    ["Beslissing (vraag)", "Decision (question)", "Décision (question)", "Entscheidung (Frage)", "Decisión (pregunta)"],
    ["Gegevens / registratie", "Data / record", "Données / enregistrement", "Daten / Erfassung", "Datos / registro"],
    ["Document / output", "Document / output", "Document / sortie", "Dokument / Output", "Documento / salida"],
    ["Genummerde cirkel: procestoelichting", "Numbered circle: process explanation", "Cercle numéroté : explication du processus", "Nummerierter Kreis: Prozesserläuterung", "Círculo numerado: explicación del proceso"],
    ["Rode achthoek: significant risico of controlepunt", "Red octagon: significant risk or control point", "Octogone rouge : risque significatif ou point de contrôle", "Rotes Achteck: bedeutendes Risiko oder Kontrollpunkt", "Octógono rojo: riesgo significativo o punto de control"],
    ["Procestoelichtingen", "Process notes", "Explications du processus", "Prozesserläuterungen", "Explicaciones del proceso"],
    ["Registreer de aanvraag en controleer de ordergegevens.", "Register the request and check the order details.", "Enregistrez la demande et contrôlez les données de la commande.", "Erfassen Sie die Anfrage und prüfen Sie die Auftragsdaten.", "Registre la solicitud y compruebe los datos del pedido."],
    ["Toets de aanvraag aan de beschikbare transportcapaciteit.", "Check the request against the available transport capacity.", "Vérifiez la demande par rapport à la capacité de transport disponible.", "Gleichen Sie die Anfrage mit der verfügbaren Transportkapazität ab.", "Compruebe la solicitud frente a la capacidad de transporte disponible."],
    ["Risico: onvolledige orderinformatie.", "Risk: incomplete order information.", "Risque : informations de commande incomplètes.", "Risiko: unvollständige Auftragsinformationen.", "Riesgo: información del pedido incompleta."],
    ["Geanonimiseerd en vereenvoudigd procesvoorbeeld.", "Anonymised and simplified process example.", "Exemple de processus anonymisé et simplifié.", "Anonymisiertes und vereinfachtes Prozessbeispiel.", "Ejemplo de proceso anonimizado y simplificado."],
    [`Audits die zekerheid geven en <span class="rb-accent">verbetering stimuleren</span>`, `Audits that provide assurance and <span class="rb-accent">drive improvement</span>`, `Des audits qui apportent de la confiance et <span class="rb-accent">stimulent l’amélioration</span>`, "Audits, die Sicherheit geben und <span class=\"rb-accent\">Verbesserung anstoßen</span>", "Auditorías que dan seguridad y <span class=\"rb-accent\">impulsan la mejora</span>"],
    ["Met audits krijgt u een objectieve beoordeling van de werking, conformiteit en doeltreffendheid van uw managementsystemen. SCAS voert audits uit volgens ISO 19011 en de vereisten van FSMA, FAGG en FAVV, bij multinationals, kmo's en pensioenfondsen.", "Audits give you an objective assessment of the operation, conformity and effectiveness of your management systems. SCAS carries out audits in line with ISO 19011 and the requirements of FSMA, FAGG and FAVV, for multinationals, SMEs and pension funds.", "Les audits vous fournissent une évaluation objective du fonctionnement, de la conformité et de l’efficacité de vos systèmes de management. SCAS réalise des audits selon la norme ISO 19011 et les exigences de la FSMA, du FAGG et du FAVV, pour des multinationales, des PME et des fonds de pension.", "Mit Audits erhalten Sie eine objektive Bewertung der Funktionsweise, Konformität und Wirksamkeit Ihrer Managementsysteme. SCAS führt Audits gemäß ISO 19011 sowie den Anforderungen von FSMA, FAGG und FAVV durch, bei Multinationals, KMU und Pensionsfonds.", "Con las auditorías obtiene una evaluación objetiva del funcionamiento, la conformidad y la eficacia de sus sistemas de gestión. SCAS realiza auditorías según ISO 19011 y los requisitos de FSMA, FAGG y FAVV, para multinacionales, pymes y fondos de pensiones."],
    [`Plan een audit <span class="arrow"></span>`, `Schedule an audit <span class="arrow"></span>`, `Planifier un audit <span class="arrow"></span>`, "Planen Sie ein Audit <span class=\"arrow\"></span>", "Planifique una auditoría <span class=\"arrow\"></span>"],
    ["Kwalificaties", "Qualifications", "Qualifications", "Qualifikationen", "Cualificaciones"],
    ["Lead auditor ISO 9001, 14001, 27001 en VCA-auditor", "Lead auditor ISO 9001, 14001, 27001 and VCA auditor", "Lead auditor ISO 9001, 14001, 27001 et auditeur VCA", "Lead Auditor ISO 9001, 14001, 27001 und VCA-Auditor", "Auditor jefe ISO 9001, 14001, 27001 y auditor VCA"],
    ["Ervaring", "Experience", "Expérience", "Erfahrung", "Experiencia"],
    ["Auditor voor een certificatie-instelling sinds 2020", "Auditor for a certification body since 2020", "Auditeur pour un organisme de certification depuis 2020", "Auditor bei einer Zertifizierungsstelle seit 2020", "Auditor de un organismo de certificación desde 2020"],
    ["Interne audit", "Internal audit", "Audit interne", "Internes Audit", "Auditoría interna"],
    ["Interne auditor sinds 2010", "Internal auditor since 2010", "Auditeur interne depuis 2010", "Interner Auditor seit 2010", "Auditor interno desde 2010"],
    ["Soorten audits", "Types of audit", "Types d’audits", "Auditarten", "Tipos de auditoría"],
    ["Van ISO-audit tot audit op maat", "From ISO audit to tailor-made audit", "De l’audit ISO à l’audit sur mesure", "Vom ISO-Audit bis zum maßgeschneiderten Audit", "Desde la auditoría ISO hasta la auditoría a medida"],
    ["Interne ISO-audits", "Internal ISO audits", "Audits internes ISO", "Interne ISO-Audits", "Auditorías internas ISO"],
    ["Gecombineerde audits van ISO 9001, 14001, 27001, 45001, 50001 en EMAS, ook over meerdere sites en landen.", "Combined audits of ISO 9001, 14001, 27001, 45001, 50001 and EMAS, also across multiple sites and countries.", "Audits combinés ISO 9001, 14001, 27001, 45001, 50001 et EMAS, y compris sur plusieurs sites et pays.", "Kombinierte Audits nach ISO 9001, 14001, 27001, 45001, 50001 und EMAS, auch über mehrere Standorte und Länder hinweg.", "Auditorías combinadas de ISO 9001, 14001, 27001, 45001, 50001 y EMAS, también en varias sedes y países."],
    ["Certificatie-audits", "Certification audits", "Audits de certification", "Zertifizierungsaudits", "Auditorías de certificación"],
    ["Audits voor een certificatie-instelling (IC).", "Audits for a certification body (IC).", "Audits pour un organisme de certification (IC).", "Audits für eine Zertifizierungsstelle (IC).", "Auditorías para un organismo de certificación (IC)."],
    ["Compliance-audits", "Compliance audits", "Audits de conformité", "Compliance-Audits", "Auditorías de cumplimiento"],
    ["Toetsing aan wet- en regelgeving: FSMA voor pensioenfondsen, FAGG en FAVV voor apotheken, en GDP voor de distributie van geneesmiddelen.", "Assessment against laws and regulations: FSMA for pension funds, FAGG and FAVV for pharmacies, and GDP for the distribution of medicines.", "Contrôle du respect des lois et réglementations : FSMA pour les fonds de pension, FAGG et FAVV pour les pharmacies, et GDP pour la distribution des médicaments.", "Prüfung anhand von Gesetzen und Vorschriften: FSMA für Pensionsfonds, FAGG und FAVV für Apotheken und GDP für die Distribution von Arzneimitteln.", "Verificación del cumplimiento legal y normativo: FSMA para fondos de pensiones, FAGG y FAVV para farmacias y GDP para la distribución de medicamentos."],
    ["ICT en informatieveiligheid", "ICT and information security", "TIC et sécurité de l’information", "IKT und Informationssicherheit", "TIC y seguridad de la información"],
    ["ISO 27001-, NIS2- en GDPR-audits van uw organisatie of van uw dienstverleners.", "ISO 27001, NIS2 and GDPR audits of your organisation or of your service providers.", "Audits ISO 27001, NIS2 et RGPD de votre organisation ou de vos prestataires.", "ISO 27001-, NIS2- und DSGVO-Audits Ihrer Organisation oder Ihrer Dienstleister.", "Auditorías ISO 27001, NIS2 y RGPD de su organización o de sus proveedores de servicios."],
    ["Operationeel en financieel", "Operational and financial", "Opérationnel et financier", "Operativ und finanziell", "Operativo y financiero"],
    ["Doorlichting van processen, interne controles, uitbesteding en de toepassing van beleggingsbeginselen.", "Review of processes, internal controls, outsourcing and the application of investment principles.", "Examen des processus, des contrôles internes, de la sous-traitance et de l’application des principes d’investissement.", "Durchleuchtung von Prozessen, internen Kontrollen, Auslagerung und der Anwendung der Anlagegrundsätze.", "Revisión de procesos, controles internos, externalización y aplicación de los principios de inversión."],
    ["Audit op maat", "Tailor-made audit", "Audit sur mesure", "Maßgeschneidertes Audit", "Auditoría a medida"],
    ["Een afdelings-, proces- of bedrijfsspecifieke audit, afgestemd op uw activiteiten, risico's en scope.", "A department-, process- or company-specific audit, tailored to your activities, risks and scope.", "Un audit spécifique à un service, un processus ou une entreprise, adapté à vos activités, risques et périmètre.", "Ein abteilungs-, prozess- oder unternehmensspezifisches Audit, abgestimmt auf Ihre Tätigkeiten, Risiken und Ihren Geltungsbereich.", "Una auditoría específica de departamento, de proceso o de empresa, adaptada a sus actividades, riesgos y alcance."],
    ["Auditproces", "Audit process", "Processus d’audit", "Auditprozess", "Proceso de auditoría"],
    ["Zo verloopt een audit", "How an audit works", "Le déroulement d’un audit", "So verläuft ein Audit", "Así se desarrolla una auditoría"],
    ["Elke audit volgt duidelijke fasen, van kennismaking tot opvolging van de verbeteringen.", "Every audit follows clear phases, from introduction to follow-up of improvements.", "Chaque audit suit des phases claires, de la prise de contact au suivi des améliorations.", "Jedes Audit folgt klaren Phasen, vom Kennenlernen bis zur Nachverfolgung der Verbesserungen.", "Cada auditoría sigue fases claras, desde el primer contacto hasta el seguimiento de las mejoras."],
    ["Fase 0", "Phase 0", "Phase 0", "Phase 0", "Fase 0"],
    ["Fase 1", "Phase 1", "Phase 1", "Phase 1", "Fase 1"],
    ["Fase 2", "Phase 2", "Phase 2", "Phase 2", "Fase 2"],
    ["Fase 3", "Phase 3", "Phase 3", "Phase 3", "Fase 3"],
    ["Fase 4", "Phase 4", "Phase 4", "Phase 4", "Fase 4"],
    ["Fase 5", "Phase 5", "Phase 5", "Phase 5", "Fase 5"],
    ["Kennismaking", "Introduction", "Prise de contact", "Kennenlernen", "Primer contacto"],
    ["Samen de context, behoeften, gewenste aanpak en aandachtspunten afstemmen.", "Jointly align the context, needs, desired approach and points of attention.", "Aligner ensemble le contexte, les besoins, l’approche souhaitée et les points d’attention.", "Gemeinsam Kontext, Bedürfnisse, gewünschtes Vorgehen und Schwerpunkte abstimmen.", "Acordar juntos el contexto, las necesidades, el enfoque deseado y los puntos de atención."],
    ["Voorbereiding", "Preparation", "Préparation", "Vorbereitung", "Preparación"],
    ["Het auditprogramma opstellen, documentatie opvragen en doornemen.", "Draw up the audit programme, request and review documentation.", "Établir le programme d’audit, demander et examiner la documentation.", "Das Auditprogramm erstellen, Dokumentation anfordern und durchgehen.", "Elaborar el programa de auditoría, solicitar la documentación y revisarla."],
    ["Audit", "Audit", "Audit", "Audit", "Auditoría"],
    ["Interviews met medewerkers, observaties en verificatie van processen, procedures en bewijsmateriaal.", "Interviews with employees, observations and verification of processes, procedures and evidence.", "Entretiens avec les collaborateurs, observations et vérification des processus, procédures et preuves.", "Interviews mit Mitarbeitenden, Beobachtungen und Überprüfung von Prozessen, Verfahren und Nachweisen.", "Entrevistas con empleados, observaciones y verificación de procesos, procedimientos y evidencias."],
    ["Rapportering", "Reporting", "Rapport", "Berichterstattung", "Informe"],
    ["De bevindingen, conclusies en verbeterpunten duidelijk vastleggen.", "Clearly record the findings, conclusions and points for improvement.", "Consigner clairement les constats, conclusions et points d’amélioration.", "Feststellungen, Schlussfolgerungen und Verbesserungspunkte klar festhalten.", "Registrar con claridad los hallazgos, las conclusiones y los puntos de mejora."],
    ["Presentatie", "Presentation", "Présentation", "Präsentation", "Presentación"],
    ["Toelichting van de resultaten en de afspraken over acties met de directie.", "Explanation of the results and agreements on actions with management.", "Présentation des résultats et accords sur les actions avec la direction.", "Erläuterung der Ergebnisse und der Vereinbarungen über Maßnahmen mit der Geschäftsführung.", "Explicación de los resultados y de los acuerdos sobre acciones con la dirección."],
    ["Opvolging", "Follow-up", "Suivi", "Nachverfolgung", "Seguimiento"],
    ["Opvolging van de auditbevindingen en implementatie van CAPA's.", "Follow-up of audit findings and implementation of CAPAs.", "Suivi des constats d’audit et mise en œuvre des CAPA.", "Nachverfolgung der Auditfeststellungen und Umsetzung der CAPAs.", "Seguimiento de los hallazgos de la auditoría e implantación de las CAPA."],
    ["Het auditrapport", "The audit report", "Le rapport d’audit", "Der Auditbericht", "El informe de auditoría"],
    ["Een vaste structuur, en per bevinding een classificatie, een verwijzing naar de norm en een opvolgactie.", "A fixed structure, with a classification, a reference to the standard and a follow-up action for each finding.", "Une structure fixe, avec pour chaque constat une classification, une référence à la norme et une action de suivi.", "Eine feste Struktur sowie je Feststellung eine Einstufung, ein Verweis auf die Norm und eine Folgemaßnahme.", "Una estructura fija y, para cada hallazgo, una clasificación, una referencia a la norma y una acción de seguimiento."],
    ["Structuur van het auditrapport", "Structure of the audit report", "Structure du rapport d’audit", "Aufbau des Auditberichts", "Estructura del informe de auditoría"],
    ["Inleiding en scope", "Introduction and scope", "Introduction et périmètre", "Einleitung und Geltungsbereich", "Introducción y alcance"],
    ["Werkwijze en doelstelling", "Method and objective", "Méthode et objectif", "Vorgehensweise und Zielsetzung", "Método y objetivo"],
    ["Locatie, geauditeerden en auditoren", "Location, auditees and auditors", "Lieu, audités et auditeurs", "Standort, Auditierte und Auditoren", "Ubicación, auditados y auditores"],
    ["Uitgevoerde activiteiten en beoordeelde documenten", "Activities performed and documents reviewed", "Activités réalisées et documents examinés", "Durchgeführte Tätigkeiten und geprüfte Dokumente", "Actividades realizadas y documentos evaluados"],
    ["Bevindingen", "Findings", "Constats", "Feststellungen", "Hallazgos"],
    ["Besluit", "Conclusion", "Conclusion", "Schlussfolgerung", "Conclusión"],
    ["Bijlagen", "Appendices", "Annexes", "Anlagen", "Anexos"],
    ["Nr", "No.", "N°", "Nr.", "N.º"],
    ["Bevinding", "Finding", "Constat", "Feststellung", "Hallazgo"],
    ["Clausule", "Clause", "Clause", "Abschnitt", "Cláusula"],
    ["Classificatie", "Classification", "Classification", "Einstufung", "Clasificación"],
    ["Documentbeheer in SharePoint is actueel en goed beheerst", "Document management in SharePoint is up to date and well controlled", "La gestion documentaire dans SharePoint est à jour et bien maîtrisée", "Dokumentenverwaltung in SharePoint ist aktuell und gut gesteuert", "La gestión documental en SharePoint está actualizada y bien controlada"],
    ["Twee geplande interne audits van dit jaar zijn niet uitgevoerd", "Two planned internal audits for this year have not been carried out", "Deux audits internes planifiés cette année n’ont pas été réalisés", "Zwei geplante interne Audits dieses Jahres wurden nicht durchgeführt", "Dos auditorías internas previstas este año no se han realizado"],
    ["Kalibratie van meetmiddelen is niet aantoonbaar", "Calibration of measuring equipment is not demonstrable", "L’étalonnage des moyens de mesure n’est pas démontrable", "Die Kalibrierung der Messmittel ist nicht nachweisbar", "La calibración de los equipos de medición no es demostrable"],
    ["Leveranciersevaluatie kan geautomatiseerd worden", "Supplier evaluation can be automated", "L’évaluation des fournisseurs peut être automatisée", "Die Lieferantenbewertung kann automatisiert werden", "La evaluación de proveedores puede automatizarse"],
    ["Directiebeoordeling werd niet uitgevoerd", "Management review was not carried out", "La revue de direction n’a pas été réalisée", "Die Managementbewertung wurde nicht durchgeführt", "No se ha realizado la revisión por la dirección"],
    ["Conform", "Compliant", "Conforme", "Konform", "Conforme"],
    ["Kleine afwijking", "Minor nonconformity", "Écart mineur", "Geringfügige Abweichung", "Desviación menor"],
    ["Kleine afwijking (cat 2)", "Minor nonconformity (cat 2)", "Écart mineur (cat 2)", "Geringfügige Abweichung (Kat. 2)", "Desviación menor (cat. 2)"],
    ["Verbeterpunt", "Improvement point", "Point d’amélioration", "Verbesserungspunkt", "Punto de mejora"],
    ["Grote afwijking (cat 1)", "Major nonconformity (cat 1)", "Écart majeur (cat 1)", "Schwerwiegende Abweichung (Kat. 1)", "Desviación mayor (cat. 1)"],
    ["Fictief voorbeeld, ISO 9001.", "Fictitious example, ISO 9001.", "Exemple fictif, ISO 9001.", "Fiktives Beispiel, ISO 9001.", "Ejemplo ficticio, ISO 9001."],
    ["Interne audits", "Internal audits", "Audits internes", "Interne Audits", "Auditorías internas"],
    ["Uw interne auditafdeling sterker", "Strengthen your internal audit function", "Renforcer votre fonction d’audit interne", "Ihre interne Auditabteilung stärker machen", "Refuerce su función de auditoría interna"],
    ["Opbouw, begeleiding en optimalisatie van uw interne auditproces.", "Set-up, guidance and optimisation of your internal audit process.", "Mise en place, accompagnement et optimisation de votre processus d’audit interne.", "Aufbau, Begleitung und Optimierung Ihres internen Auditprozesses.", "Diseño, acompañamiento y optimización de su proceso de auditoría interna."],
    ["Praktische ondersteuning bij de opzet.", "Practical support in the set-up.", "Accompagnement pratique dans la mise en place.", "Praktische Unterstützung beim Aufbau.", "Apoyo práctico en el diseño."],
    ["Opleiding, coaching en competentieontwikkeling.", "Training, coaching and competence development.", "Formation, coaching et développement des compétences.", "Schulung, Coaching und Kompetenzentwicklung.", "Formación, coaching y desarrollo de competencias."],
    ["Risicogebaseerde planning en uitvoering.", "Risk-based planning and execution.", "Planification et réalisation basées sur les risques.", "Risikobasierte Planung und Durchführung.", "Planificación y ejecución basadas en riesgos."],
    ["Heldere rapportering en opvolging van verbeteringen.", "Clear reporting and follow-up of improvements.", "Reporting clair et suivi des améliorations.", "Klare Berichterstattung und Nachverfolgung von Verbesserungen.", "Informes claros y seguimiento de las mejoras."],
    ["Versterking van de continue verbetering.", "Strengthening continuous improvement.", "Renforcement de l’amélioration continue.", "Stärkung der kontinuierlichen Verbesserung.", "Refuerzo de la mejora continua."],
    ["Een ervaren kwaliteitsmanager, meteen inzetbaar", "An experienced quality manager, ready to deploy", "Un responsable qualité expérimenté, immédiatement opérationnel", "Ein erfahrener Qualitätsmanager, sofort einsatzbereit", "Un responsable de calidad con experiencia, disponible de inmediato"],
    ["Bij een openstaande vacature, tijdelijke onderbezetting, een hercertificering of een geschorst certificaat neemt SCAS de rol op van kwaliteitsmanager, ISMS-manager of EHS-officer. Op kantoor, op site en op de werkvloer.", "For an open vacancy, temporary understaffing, a recertification or a suspended certificate, SCAS takes on the role of quality manager, ISMS manager or EHS officer. In the office, on site and on the shop floor.", "En cas de poste vacant, de sous-effectif temporaire, de recertification ou de certificat suspendu, SCAS assume le rôle de responsable qualité, de responsable SMSI ou d’officier EHS. Au bureau, sur site et sur le terrain.", "Bei einer offenen Stelle, einer vorübergehenden Unterbesetzung, einer Rezertifizierung oder einem ausgesetzten Zertifikat übernimmt SCAS die Rolle des Qualitätsmanagers, ISMS-Managers oder EHS-Verantwortlichen. Im Büro, vor Ort und im Betrieb.", "Ante una vacante, una falta temporal de personal, una recertificación o un certificado suspendido, SCAS asume el papel de responsable de calidad, responsable del SGSI o responsable EHS. En la oficina, en la planta y en el puesto de trabajo."],
    [`Bespreek uw situatie <span class="arrow"></span>`, `Discuss your situation <span class="arrow"></span>`, `Parlons de votre situation <span class="arrow"></span>`, "Besprechen Sie Ihre Situation <span class=\"arrow\"></span>", "Comente su situación <span class=\"arrow\"></span>"],
    ["Wanneer", "When", "Quand", "Wann", "Cuándo"],
    ["Wanneer schakelt u SCAS in?", "When do you call in SCAS?", "Quand faites-vous appel à SCAS ?", "Wann ziehen Sie SCAS hinzu?", "¿Cuándo recurre a SCAS?"],
    ["Een kwaliteitsmanager of een EHS-verantwoordelijke is tijdelijk afwezig.", "A quality manager or EHS officer is temporarily absent.", "Un responsable qualité ou un responsable EHS est temporairement absent.", "Ein Qualitätsmanager oder ein EHS-Verantwortlicher ist vorübergehend abwesend.", "Un responsable de calidad o un responsable EHS está temporalmente ausente."],
    ["U heeft ondersteuning nodig bij de implementatie of het onderhoud van een managementsysteem (bv. ISO 9001, ISO 14001, ISO 27001, ISO 45001).", "You need support with the implementation or maintenance of a management system (e.g. ISO 9001, ISO 14001, ISO 27001, ISO 45001).", "Vous avez besoin d’un accompagnement pour la mise en œuvre ou le maintien d’un système de management (p. ex. ISO 9001, ISO 14001, ISO 27001, ISO 45001).", "Sie benötigen Unterstützung bei der Einführung oder Pflege eines Managementsystems (z. B. ISO 9001, ISO 14001, ISO 27001, ISO 45001).", "Necesita apoyo para implantar o mantener un sistema de gestión (p. ej. ISO 9001, ISO 14001, ISO 27001, ISO 45001)."],
    ["Een hercertificering, audits of een geschorst certificaat staan op de planning.", "A recertification, audits or a suspended certificate are on the schedule.", "Une recertification, des audits ou un certificat suspendu sont prévus au planning.", "Eine Rezertifizierung, Audits oder ein ausgesetztes Zertifikat stehen an.", "Una recertificación, auditorías o un certificado suspendido están previstos."],
    ["U heeft een gespecialiseerd en ervaren profiel nodig voor een (tijdelijk) project of business unit.", "You need a specialised and experienced profile for a (temporary) project or business unit.", "Vous avez besoin d’un profil spécialisé et expérimenté pour un projet (temporaire) ou une business unit.", "Sie benötigen ein spezialisiertes, erfahrenes Profil für ein (zeitlich begrenztes) Projekt oder eine Business Unit.", "Necesita un perfil especializado y con experiencia para un proyecto (temporal) o una unidad de negocio."],
    ["Uw QEHSE-management vereist extra capaciteit of onafhankelijke expertise.", "Your QEHSE management requires extra capacity or independent expertise.", "Votre management QEHSE requiert une capacité supplémentaire ou une expertise indépendante.", "Ihr QEHSE-Management erfordert zusätzliche Kapazität oder unabhängige Expertise.", "Su gestión QEHSE requiere capacidad adicional o experiencia independiente."],
    ["Vanaf dag één een helder plan: aanpak in vier fasen, van analyse en startpunt via aanpak en uitvoering naar resultaat en opvolging.", "From day one a clear plan: approach in four phases, from analysis and starting point through approach and execution to results and follow-up.", "Un plan clair dès le premier jour : une approche en quatre phases, de l’analyse et du point de départ à la mise en œuvre, jusqu’aux résultats et au suivi.", "Vom ersten Tag an ein klarer Plan: Vorgehen in vier Phasen, von Analyse und Ausgangspunkt über Vorgehen und Umsetzung bis zu Ergebnis und Nachverfolgung.", "Desde el primer día, un plan claro: un enfoque en cuatro fases, desde el análisis y el punto de partida, pasando por la actuación y la ejecución, hasta el resultado y el seguimiento."],
    ["EHS &amp; preventie", "EHS &amp; prevention", "EHS &amp; prévention", "EHS &amp; Prävention", "EHS y prevención"],
    ["Veiligheid, gezondheid en milieu", "Safety, health and environment", "Sécurité, santé et environnement", "Sicherheit, Gesundheit und Umwelt", "Seguridad, salud y medio ambiente"],
    ["Veiligheid en welzijn, aantoonbaar onder controle", "Safety and wellbeing, demonstrably under control", "Sécurité et bien-être, sous contrôle démontré", "Sicherheit und Wohlbefinden, nachweisbar unter Kontrolle", "Seguridad y bienestar, demostrablemente bajo control"],
    ["Als preventieadviseur en VCA-auditor helpt SCAS u te voldoen aan de welzijnswetgeving, VCA** en ISO 45001. Met een preventieplan dat leeft en risicoanalyses die gedragen worden op de werkvloer.", "As a prevention advisor and VCA auditor, SCAS helps you comply with wellbeing legislation, VCA** and ISO 45001. With a living prevention plan and risk analyses that are supported on the shop floor.", "En tant que conseiller en prévention et auditeur VCA, SCAS vous aide à respecter la législation sur le bien-être, le VCA** et l’ISO 45001. Avec un plan de prévention vivant et des analyses de risques soutenues sur le terrain.", "Als Präventionsberater und VCA-Auditor hilft SCAS Ihnen, die Anforderungen der Welzijnswet, VCA** und ISO 45001 zu erfüllen. Mit einem lebendigen Präventionsplan und Risikoanalysen, die vom Betrieb mitgetragen werden.", "Como consejero de prevención y auditor VCA, SCAS le ayuda a cumplir la Welzijnswet, el VCA** y la ISO 45001. Con un plan de prevención vivo y análisis de riesgos que cuentan con el apoyo de quienes trabajan en planta."],
    ["Preventie", "Prevention", "Prévention", "Prävention", "Prevención"],
    ["Preventieadviseur niveau 3 (2024)", "Prevention advisor level 3 (2024)", "Conseiller en prévention niveau 3 (2024)", "Präventionsberater Stufe 3 (2024)", "Consejero de prevención nivel 3 (2024)"],
    ["VCA VOL, VCA-auditor en -coördinator", "VCA VOL, VCA auditor and coordinator", "VCA VOL, auditeur et coordinateur VCA", "VCA VOL, VCA-Auditor und -Koordinator", "VCA VOL, auditor y coordinador VCA"],
    ["Gedrag", "Behaviour", "Comportement", "Verhalten", "Comportamiento"],
    ["Wat SCAS voor uw EHS doet: compliance en planning, risico's en opleiding, audits, continue verbetering, directiebeoordeling en prestaties.", "What SCAS does for your EHS: compliance and planning, risks and training, audits, continuous improvement, management review and performance.", "Ce que SCAS fait pour votre EHS : conformité et planification, risques et formation, audits, amélioration continue, revue de direction et performances.", "Was SCAS für Ihr EHS leistet: Compliance und Planung, Risiken und Schulung, Audits, kontinuierliche Verbesserung, Managementbewertung und Leistung.", "Lo que SCAS hace por su EHS: cumplimiento y planificación, riesgos y formación, auditorías, mejora continua, revisión por la dirección y desempeño."],
    ["Opleidingen", "Training", "Formations", "Ausbildungen", "Formaciones"],
    ["Preventieadviseur niveau 3 (Syntra, 2024)", "Prevention advisor level 3 (Syntra, 2024)", "Conseiller en prévention niveau 3 (Syntra, 2024)", "Präventionsberater Stufe 3 (Syntra, 2024)", "Consejero de prevención nivel 3 (Syntra, 2024)"],
    ["VCA VOL (G4S, 2024, geldig tot 02/2034)", "VCA VOL (G4S, 2024, valid until 02/2034)", "VCA VOL (G4S, 2024, valable jusqu’au 02/2034)", "VCA VOL (G4S, 2024, gültig bis 02/2034)", "VCA VOL (G4S, 2024, válido hasta 02/2034)"],
    ["VCA-auditor en coördinator (Contractor Safety Management, 2026)", "VCA auditor and coordinator (Contractor Safety Management, 2026)", "Auditeur et coordinateur VCA (Contractor Safety Management, 2026)", "VCA-Auditor und -Koordinator (Contractor Safety Management, 2026)", "Auditor y coordinador VCA (Contractor Safety Management, 2026)"],
    ["Informatieveiligheid en privacy", "Information security and privacy", "Sécurité de l’information et vie privée", "Informationssicherheit und Datenschutz", "Seguridad de la información y privacidad"],
    ["Informatieveiligheid die standhoudt bij een audit", "Information security that holds up under audit", "Une sécurité de l’information qui tient lors d’un audit", "Informationssicherheit, die einem Audit standhält", "Seguridad de la información que resiste una auditoría"],
    ["Van ISO 27001 en NIS2 tot GDPR en DORA: SCAS brengt uw informatieveiligheid op orde, toetst ze onafhankelijk en neemt waar nodig de rol op van DPO of informatieveiligheidsconsulent.", "From ISO 27001 and NIS2 to GDPR and DORA: SCAS puts your information security in order, tests it independently and, where necessary, takes on the role of DPO or information security consultant.", "De l’ISO 27001 et de NIS2 au RGPD et à DORA : SCAS met votre sécurité de l’information en ordre, la teste de manière indépendante et assume si nécessaire le rôle de DPO ou de consultant en sécurité de l’information.", "Von ISO 27001 und NIS2 bis DSGVO und DORA: SCAS bringt Ihre Informationssicherheit in Ordnung, prüft sie unabhängig und übernimmt bei Bedarf die Rolle des Datenschutzbeauftragten oder des Informationssicherheitsberaters.", "Desde ISO 27001 y NIS2 hasta RGPD y DORA: SCAS pone en orden su seguridad de la información, la evalúa de forma independiente y, si es necesario, asume el papel de DPO o de consultor de seguridad de la información."],
    ["Informatieveiligheidsconsulent en DPO (KSZ, Smals)", "Information security consultant and DPO (KSZ, Smals)", "Consultant en sécurité de l’information et DPO (KSZ, Smals)", "Informationssicherheitsberater und Datenschutzbeauftragter (KSZ, Smals)", "Consultor de seguridad de la información y DPO (KSZ, Smals)"],
    ["Zes kaders, één aanpak: ISO 27001, NIS2, GDPR, SOX, ISO 22301 en CSR.", "Six frameworks, one approach: ISO 27001, NIS2, GDPR, SOX, ISO 22301 and CSR.", "Six référentiels, une seule approche : ISO 27001, NIS2, RGPD, SOX, ISO 22301 et RSE.", "Sechs Rahmenwerke, ein Ansatz: ISO 27001, NIS2, DSGVO, SOX, ISO 22301 und CSR.", "Seis marcos, un enfoque: ISO 27001, NIS2, RGPD, SOX, ISO 22301 y RSC."],
    ["Onafhankelijke sleutelfuncties voor uw pensioenfonds: interne auditor, risicobeheerder, DPO en informatieveiligheidsconsulent, met een knop naar het contactformulier.", "Independent key functions for your pension fund: internal auditor, risk manager, DPO and information security consultant, with a button to the contact form.", "Fonctions clés indépendantes pour votre fonds de pension : auditeur interne, gestionnaire des risques, DPO et consultant en sécurité de l’information, avec un bouton vers le formulaire de contact.", "Unabhängige Schlüsselfunktionen für Ihren Pensionsfonds: interner Auditor, Risikomanager, Datenschutzbeauftragter und Informationssicherheitsberater, mit einem Button zum Kontaktformular.", "Funciones clave independientes para su fondo de pensiones: auditor interno, responsable de riesgos, DPO y consultor de seguridad de la información, con un botón al formulario de contacto."],
    ["Vier functies, één onafhankelijke partner: interne auditfunctie, risicobeheerfunctie, gegevensbeschermingsfunctie (DPO) en compliancefunctie.", "Four functions, one independent partner: internal audit function, risk management function, data protection function (DPO) and compliance function.", "Quatre fonctions, un seul partenaire indépendant : fonction d’audit interne, fonction de gestion des risques, fonction de protection des données (DPO) et fonction de conformité.", "Vier Funktionen, ein unabhängiger Partner: interne Auditfunktion, Risikomanagementfunktion, Datenschutzfunktion (DSB) und Compliance-Funktion.", "Cuatro funciones, un solo socio independiente: función de auditoría interna, función de gestión de riesgos, función de protección de datos (DPO) y función de cumplimiento."],
    ["Waarom een externe sleutelfunctie: onafhankelijk en objectief toezicht, gespecialiseerde expertise, direct inzetbaar, een pragmatische aanpak, en continuïteit en zekerheid.", "Why an external key function: independent and objective oversight, specialised expertise, immediately deployable, a pragmatic approach, and continuity and assurance.", "Pourquoi une fonction clé externe : un contrôle indépendant et objectif, une expertise spécialisée, une mise en œuvre immédiate, une approche pragmatique, ainsi que la continuité et la sécurité.", "Warum eine externe Schlüsselfunktion: unabhängige und objektive Überwachung, spezialisierte Expertise, sofort einsatzbereit, ein pragmatischer Ansatz sowie Kontinuität und Sicherheit.", "Por qué una función clave externa: supervisión independiente y objetiva, experiencia especializada, disponibilidad inmediata, un enfoque pragmático, y continuidad y seguridad."],
    ["Hoe SCAS uw EHS optimaliseert: pragmatische ondersteuning om uw EHS-systeem conform, veilig en performanter te maken, met compliance en planning, risico's en opleiding, audits, continue verbetering, directiebeoordeling en prestaties.", "How SCAS optimises your EHS: practical support to make your EHS system compliant, safe and more effective, with compliance and planning, risks and training, audits, continual improvement, management review and performance.", "Comment SCAS optimise votre EHS : un soutien pragmatique pour rendre votre système EHS conforme, sûr et plus performant, avec conformité et planification, risques et formation, audits, amélioration continue, revue de direction et performance.", "Wie SCAS Ihr EHS optimiert: praxisnahe Unterstützung für ein konformes, sicheres und leistungsfähigeres EHS-System, mit Compliance und Planung, Risiken und Schulungen, Audits, kontinuierlicher Verbesserung, Managementbewertung und Leistung.", "Cómo SCAS optimiza su EHS: apoyo práctico para que su sistema EHS sea conforme, seguro y más eficaz, con cumplimiento y planificación, riesgos y formación, auditorías, mejora continua, revisión por la dirección y desempeño."],
    ["Onafhankelijke sleutelfuncties voor uw pensioenfonds", "Independent key functions for your pension fund", "Fonctions clés indépendantes pour votre fonds de pension", "Unabhängige Schlüsselfunktionen für Ihren Pensionsfonds", "Funciones clave independientes para su fondo de pensiones"],
    ["SCAS vervult de controlefuncties voor instellingen voor bedrijfspensioenvoorzieningen: interne auditor, risicobeheerder, DPO en informatieveiligheidsconsulent, conform de vereisten van de FSMA en de KSZ.", "SCAS fulfils the control functions for institutions for occupational retirement provision: internal auditor, risk manager, DPO and information security consultant, in line with the requirements of the FSMA and the KSZ.", "SCAS assure les fonctions de contrôle pour les institutions de retraite professionnelle : auditeur interne, gestionnaire des risques, DPO et consultant en sécurité de l’information, conformément aux exigences de la FSMA et de la KSZ.", "SCAS übernimmt die Kontrollfunktionen für Einrichtungen der betrieblichen Altersversorgung: interner Auditor, Risikomanager, Datenschutzbeauftragter und Informationssicherheitsberater, gemäß den Anforderungen der FSMA und der KSZ.", "SCAS desempeña las funciones de control para instituciones de previsión para la jubilación de empresa: auditor interno, responsable de riesgos, DPO y consultor de seguridad de la información, conforme a los requisitos de la FSMA y de la KSZ."],
    ["Alle verplichtingen in beeld, de risico's onder controle", "All obligations in view, risks under control", "Toutes les obligations en vue, les risques sous contrôle", "Alle Verpflichtungen im Blick, die Risiken unter Kontrolle", "Todas las obligaciones a la vista, los riesgos bajo control"],
    ["Welzijnswetgeving, NIS2, DORA, GDPR, GDP of de eisen van de FSMA: het aantal regels groeit. SCAS brengt ze samen in één overzicht, toetst waar u staat en helpt de risico's beheersen, met één aanpak voor alle kaders.", "Wellbeing legislation, NIS2, DORA, GDPR, GDP or the requirements of the FSMA: the number of rules keeps growing. SCAS brings them together in one overview, checks where you stand and helps you control risks, with one approach for all frameworks.", "Législation sur le bien-être, NIS2, DORA, RGPD, GDP ou les exigences de la FSMA : le nombre de règles ne cesse de croître. SCAS les rassemble dans une vue d’ensemble, vérifie votre situation et vous aide à maîtriser les risques, avec une approche unique pour tous les référentiels.", "Vorschriften zum Wohlbefinden bei der Arbeit, NIS2, DORA, DSGVO, GDP oder die Anforderungen der FSMA: Die Zahl der Regeln wächst. SCAS bringt sie in einer Übersicht zusammen, prüft, wo Sie stehen, und hilft, die Risiken zu beherrschen, mit einem Ansatz für alle Rahmenwerke.", "Legislación de bienestar laboral, NIS2, DORA, RGPD, GDP o los requisitos de la FSMA: el número de normas crece. SCAS las reúne en una sola visión, comprueba en qué punto se encuentra usted y ayuda a controlar los riesgos, con un enfoque único para todos los marcos."],
    ["Plan een compliancecheck", "Schedule a compliance check", "Planifier un contrôle de conformité", "Vereinbaren Sie einen Compliance-Check", "Planifique una revisión de cumplimiento"],
    ["Welke wetten en normen gelden voor u?", "Which laws and standards apply to you?", "Quelles lois et normes vous concernent ?", "Welche Gesetze und Normen gelten für Sie?", "¿Qué leyes y normas le afectan?"],
    ["Kaders", "Frameworks", "Référentiels", "Rahmenwerke", "Marcos"],
    ["Welzijnswet, VCA**, NIS2, DORA, GDPR, GDP, FSMA, ISAE 3402", "Wellbeing Act, VCA**, NIS2, DORA, GDPR, GDP, FSMA, ISAE 3402", "Loi bien-être, VCA**, NIS2, DORA, RGPD, GDP, FSMA, ISAE 3402", "Gesetz über das Wohlbefinden bei der Arbeit, VCA**, NIS2, DORA, DSGVO, GDP, FSMA, ISAE 3402", "Ley belga sobre el bienestar en el trabajo, VCA**, NIS2, DORA, RGPD, GDP, FSMA, ISAE 3402"],
    ["Register, risicoanalyse, actieplan, toetsing", "Register, risk analysis, action plan, testing", "Registre, analyse des risques, plan d’actions, contrôle", "Register, Risikoanalyse, Maßnahmenplan, Prüfung", "Registro, análisis de riesgos, plan de acción, verificación"],
    ["Rollen", "Roles", "Rôles", "Rollen", "Roles"],
    ["Risk manager, DPO, preventieadviseur, interne auditor", "Risk manager, DPO, prevention advisor, internal auditor", "Risk manager, DPO, conseiller en prévention, auditeur interne", "Risk Manager, DSB, Präventionsberater, interner Auditor", "Risk manager, DPO, consejero de prevención, auditor interno"],
    ["Duid aan wat op uw organisatie van toepassing is. De wijzer toont welke wetten en normen relevant zijn, en wat SCAS daarin voor u doet.", "Select what applies to your organisation. The finder shows which laws and standards are relevant, and what SCAS does for you in that context.", "Cochez ce qui s’applique à votre organisation. L’outil indique quelles lois et normes sont pertinentes et ce que SCAS fait pour vous dans ce cadre.", "Markieren Sie, was auf Ihre Organisation zutrifft. Der Wegweiser zeigt, welche Gesetze und Normen relevant sind und was SCAS dabei für Sie tut.", "Marque lo que es aplicable a su organización. La guía muestra qué leyes y normas son relevantes y lo que SCAS hace al respecto por usted."],
    ["Wat is van toepassing op uw organisatie?", "What applies to your organisation?", "Qu’est-ce qui s’applique à votre organisation ?", "Was trifft auf Ihre Organisation zu?", "¿Qué es aplicable a su organización?"],
    ["Werknemers in België", "Employees in Belgium", "Salariés en Belgique", "Beschäftigte in Belgien", "Trabajadores en Bélgica"],
    ["Verwerking van persoonsgegevens", "Processing of personal data", "Traitement de données à caractère personnel", "Verarbeitung personenbezogener Daten", "Tratamiento de datos personales"],
    ["Aannemers of risicovolle sites", "Contractors or high-risk sites", "Sous-traitants ou sites à risques", "Auftragnehmer oder risikoreiche Standorte", "Contratistas o centros de alto riesgo"],
    ["Energie, transport, zorg, ICT of industrie", "Energy, transport, healthcare, ICT or industry", "Énergie, transport, soins de santé, TIC ou industrie", "Energie, Transport, Pflege, IKT oder Industrie", "Energía, transporte, sanidad, TIC o industria"],
    ["Financiële sector", "Financial sector", "Secteur financier", "Finanzsektor", "Sector financiero"],
    ["Pensioenfonds (IBP)", "Pension fund (IBP)", "Fonds de pension (IRP)", "Pensionsfonds (IBP)", "Fondo de pensiones (IBP)"],
    ["Geneesmiddelen of apotheek", "Medicines or pharmacy", "Médicaments ou pharmacie", "Arzneimittel oder Apotheke", "Medicamentos o farmacia"],
    ["Processen uitvoeren voor klanten", "Carrying out processes for customers", "Exécution de processus pour des clients", "Prozesse für Kunden ausführen", "Ejecución de procesos para clientes"],
    ["Chemische logistiek", "Chemical logistics", "Logistique chimique", "Chemielogistik", "Logística química"],
    ["Relevant voor u", "Relevant to you", "Pertinent pour vous", "Relevant für Sie", "Relevante para usted"],
    ["Welzijnswetgeving", "Wellbeing legislation", "Législation sur le bien-être", "Vorschriften zum Wohlbefinden bei der Arbeit", "Legislación de bienestar laboral"],
    ["Welzijnswet van 4 augustus 1996 en Codex over het welzijn op het werk", "Wellbeing Act of 4 August 1996 and Codex on wellbeing at work", "Loi du 4 août 1996 relative au bien-être et Code sur le bien-être au travail", "Gesetz vom 4. August 1996 über das Wohlbefinden bei der Arbeit und Codex über das Wohlbefinden am Arbeitsplatz", "Ley belga de 4 de agosto de 1996 sobre el bienestar en el trabajo y Código sobre el bienestar en el trabajo"],
    ["Voor elke werkgever in België: risicoanalyse, een globaal preventieplan voor vijf jaar, een jaaractieplan en een interne dienst voor preventie en bescherming.", "For every employer in Belgium: risk analysis, a global prevention plan for five years, an annual action plan and an internal service for prevention and protection.", "Pour chaque employeur en Belgique : analyse des risques, un plan global de prévention sur cinq ans, un plan d’action annuel et un service interne pour la prévention et la protection.", "Für jeden Arbeitgeber in Belgien gilt: Risikoanalyse, ein globaler Präventionsplan für fünf Jahre, ein Jahresaktionsplan und ein interner Dienst für Prävention und Schutz.", "Para todo empleador en Bélgica: análisis de riesgos, un plan global de prevención a cinco años, un plan de acción anual y un servicio interno de prevención y protección."],
    [`<b>SCAS:</b> wetgevingscheck met 204 vereisten, GPP en JAP, risicoanalyses en de rol van preventieadviseur niveau 3.`, `<b>SCAS:</b> legislation check with 204 requirements, GPP and JAP, risk analyses and the role of prevention advisor level 3.`, `<b>SCAS :</b> contrôle légal de 204 exigences, GPP et JAP, analyses de risques et rôle de conseiller en prévention niveau 3.`, "<b>SCAS:</b> Gesetzescheck mit 204 Anforderungen, GPP und JAP, Risikoanalysen und die Rolle des Präventionsberaters Stufe 3.", "<b>SCAS:</b> verificación legal con 204 requisitos, GPP y JAP, análisis de riesgos y el papel de consejero de prevención nivel 3."],
    [`EHS &amp; preventie <span class="arrow"></span>`, `EHS &amp; prevention <span class="arrow"></span>`, `EHS &amp; prévention <span class="arrow"></span>`, "EHS &amp; Prävention <span class=\"arrow\"></span>", "EHS y prevención <span class=\"arrow\"></span>"],
    ["Veiligheid bij aannemers en op risicovolle sites", "Safety with contractors and at high-risk sites", "Sécurité chez les sous-traitants et sur les sites à risques", "Sicherheit bei Auftragnehmern und auf risikoreichen Standorten", "Seguridad con contratistas y en centros de alto riesgo"],
    ["Geen wettelijke verplichting, maar vaak een eis van opdrachtgevers in industrie, chemie en bouw. ISO 45001 is de internationale norm voor veiligheid en gezondheid.", "No legal obligation, but often a requirement of clients in industry, chemicals and construction. ISO 45001 is the international standard for health and safety.", "Pas d’obligation légale, mais souvent une exigence des donneurs d’ordre dans l’industrie, la chimie et la construction. L’ISO 45001 est la norme internationale pour la santé et la sécurité.", "Keine gesetzliche Pflicht, aber häufig eine Anforderung von Auftraggebern in Industrie, Chemie und Bau. ISO 45001 ist die internationale Norm für Sicherheit und Gesundheit.", "No es una obligación legal, pero a menudo lo exigen los clientes en industria, química y construcción. ISO 45001 es la norma internacional de seguridad y salud."],
    [`<b>SCAS:</b> voorbereiding op VCA** en ISO 45001, VCA-audits en contractor safety management.`, `<b>SCAS:</b> preparation for VCA** and ISO 45001, VCA audits and contractor safety management.`, `<b>SCAS :</b> préparation au VCA** et à l’ISO 45001, audits VCA et contractor safety management.`, "<b>SCAS:</b> Vorbereitung auf VCA** und ISO 45001, VCA-Audits und Contractor Safety Management.", "<b>SCAS:</b> preparación para VCA** e ISO 45001, auditorías VCA y contractor safety management."],
    ["Voor elke organisatie die persoonsgegevens verwerkt: een verwerkingsregister, geldige rechtsgronden, beveiliging en een procedure voor datalekken. Soms is een DPO verplicht.", "For every organisation that processes personal data: a processing register, valid legal bases, security and a procedure for data breaches. Sometimes a DPO is mandatory.", "Pour toute organisation qui traite des données à caractère personnel : un registre des traitements, des bases juridiques valables, la sécurité et une procédure en cas de fuite de données. Parfois, la désignation d’un DPO est obligatoire.", "Für jede Organisation, die personenbezogene Daten verarbeitet: ein Verarbeitungsverzeichnis, gültige Rechtsgrundlagen, Sicherheit und ein Verfahren für Datenpannen. Manchmal ist ein Datenschutzbeauftragter (DSB) verpflichtend.", "Para toda organización que trate datos personales: un registro de tratamientos, bases jurídicas válidas, seguridad y un procedimiento para las fugas de datos. A veces es obligatorio un DPO."],
    [`<b>SCAS:</b> GDPR-compliancecheck, verwerkingsregister, datalekprocedure en de rol van DPO.`, `<b>SCAS:</b> GDPR compliance check, processing register, data breach procedure and the role of DPO.`, `<b>SCAS :</b> contrôle de conformité RGPD, registre des traitements, procédure de fuite de données et rôle de DPO.`, "<b>SCAS:</b> DSGVO-Compliance-Check, Verarbeitungsverzeichnis, Verfahren für Datenpannen und die Rolle des DSB.", "<b>SCAS:</b> revisión de cumplimiento RGPD, registro de tratamientos, procedimiento para fugas de datos y el papel de DPO."],
    [`Informatieveiligheid &amp; privacy <span class="arrow"></span>`, `Information security &amp; privacy <span class="arrow"></span>`, `Sécurité de l’information &amp; vie privée <span class="arrow"></span>`, "Informationssicherheit &amp; Datenschutz <span class=\"arrow\"></span>", "Seguridad de la información y privacidad <span class=\"arrow\"></span>"],
    ["Belgische NIS2-wet, van kracht sinds 18 oktober 2024", "Belgian NIS2 Act, in force since 18 October 2024", "Loi belge NIS2, en vigueur depuis le 18 octobre 2024", "Belgisches NIS2-Gesetz, in Kraft seit dem 18. Oktober 2024", "Ley belga NIS2, en vigor desde el 18 de octubre de 2024"],
    ["Voor middelgrote en grote organisaties in sectoren zoals energie, transport, gezondheidszorg, digitale infrastructuur en maakindustrie, soms ongeacht de omvang. Met cyberbeveiligingsmaatregelen, een meldplicht voor incidenten en verantwoordelijkheid van het bestuur.", "For medium-sized and large organisations in sectors such as energy, transport, healthcare, digital infrastructure and manufacturing, sometimes regardless of size. With cybersecurity measures, an incident reporting obligation and board responsibility.", "Pour les organisations moyennes et grandes des secteurs tels que l’énergie, le transport, les soins de santé, l’infrastructure numérique et l’industrie manufacturière, parfois quelle que soit leur taille. Avec des mesures de cybersécurité, une obligation de signalement des incidents et la responsabilité du conseil d’administration.", "Für mittelgroße und große Organisationen in Sektoren wie Energie, Transport, Gesundheitswesen, digitale Infrastruktur und verarbeitende Industrie, manchmal unabhängig von der Größe. Mit Maßnahmen zur Cybersicherheit, einer Meldepflicht für Vorfälle und der Verantwortung der Geschäftsführung.", "Para organizaciones medianas y grandes de sectores como energía, transporte, sanidad, infraestructura digital e industria manufacturera, a veces independientemente de su tamaño. Con medidas de ciberseguridad, una obligación de notificar incidentes y la responsabilidad de la dirección."],
    [`<b>SCAS:</b> NIS2-compliancecheck, ISO 27001 of CyberFundamentals als basis, en een meldprocedure met vroege waarschuwing binnen 24 uur.`, `<b>SCAS:</b> NIS2 compliance check, ISO 27001 or CyberFundamentals as a basis, and a reporting procedure with early warning within 24 hours.`, `<b>SCAS :</b> contrôle de conformité NIS2, ISO 27001 ou CyberFundamentals comme base, et une procédure de signalement avec alerte précoce dans les 24 heures.`, "<b>SCAS:</b> NIS2-Compliance-Check, ISO 27001 oder CyberFundamentals als Grundlage und ein Meldeverfahren mit Frühwarnung innerhalb von 24 Stunden.", "<b>SCAS:</b> revisión de cumplimiento NIS2, ISO 27001 o CyberFundamentals como base y un procedimiento de notificación con alerta temprana en 24 horas."],
    ["Digital Operational Resilience Act, sinds 17 januari 2025", "Digital Operational Resilience Act, since 17 January 2025", "Digital Operational Resilience Act, depuis le 17 janvier 2025", "Digital Operational Resilience Act, seit dem 17. Januar 2025", "Digital Operational Resilience Act, desde el 17 de enero de 2025"],
    ["Voor financiële entiteiten zoals banken, verzekeraars, beleggingsondernemingen en pensioenfondsen: ICT-risicobeheer, melding van ICT-incidenten, weerbaarheidstesten en beheer van ICT-dienstverleners.", "For financial entities such as banks, insurers, investment firms and pension funds: ICT risk management, reporting of ICT incidents, resilience testing and management of ICT service providers.", "Pour les entités financières telles que les banques, les assureurs, les entreprises d’investissement et les fonds de pension : gestion des risques TIC, déclaration des incidents TIC, tests de résilience et gestion des prestataires TIC.", "Für Finanzunternehmen wie Banken, Versicherer, Wertpapierfirmen und Pensionsfonds: IKT-Risikomanagement, Meldung von IKT-Vorfällen, Resilienztests und Steuerung von IKT-Dienstleistern.", "Para entidades financieras como bancos, aseguradoras, empresas de inversión y fondos de pensiones: gestión de riesgos TIC, notificación de incidentes TIC, pruebas de resiliencia y gestión de proveedores TIC."],
    [`<b>SCAS:</b> DORA-gapanalyse, opzet van het ICT-risicobeheerkader en opvolging van ICT-dienstverleners.`, `<b>SCAS:</b> DORA gap analysis, set-up of the ICT risk management framework and follow-up of ICT service providers.`, `<b>SCAS :</b> analyse des écarts DORA, mise en place du cadre de gestion des risques TIC et suivi des prestataires TIC.`, "<b>SCAS:</b> DORA-GAP-Analyse, Aufbau des IKT-Risikomanagementrahmens und Nachverfolgung der IKT-Dienstleister.", "<b>SCAS:</b> análisis GAP DORA, diseño del marco de gestión de riesgos TIC y seguimiento de los proveedores TIC."],
    ["FSMA en KSZ", "FSMA and KSZ", "FSMA et KSZ", "FSMA und KSZ", "FSMA y KSZ"],
    ["Deugdelijk bestuur en informatieveiligheid bij pensioenfondsen", "Sound governance and information security at pension funds", "Gouvernance saine et sécurité de l’information dans les fonds de pension", "Solide Governance und Informationssicherheit bei Pensionsfonds", "Buena gobernanza y seguridad de la información en fondos de pensiones"],
    ["Voor instellingen voor bedrijfspensioenvoorziening: sleutelfuncties zoals interne audit en risicobeheer, en de vereisten van de KSZ voor informatieveiligheid.", "For institutions for occupational retirement provision: key functions such as internal audit and risk management, and the KSZ requirements for information security.", "Pour les institutions de retraite professionnelle : fonctions clés telles que l’audit interne et la gestion des risques, et exigences de la KSZ en matière de sécurité de l’information.", "Für Einrichtungen der betrieblichen Altersversorgung: Schlüsselfunktionen wie internes Audit und Risikomanagement sowie die Anforderungen der KSZ an die Informationssicherheit.", "Para instituciones de previsión para la jubilación de empresa: funciones clave como la auditoría interna y la gestión de riesgos, y los requisitos de la KSZ en materia de seguridad de la información."],
    [`<b>SCAS:</b> interne auditor, risk manager, DPO en informatieveiligheidsconsulent.`, `<b>SCAS:</b> internal auditor, risk manager, DPO and information security consultant.`, `<b>SCAS :</b> auditeur interne, risk manager, DPO et consultant en sécurité de l’information.`, "<b>SCAS:</b> interner Auditor, Risk Manager, DSB und Informationssicherheitsberater.", "<b>SCAS:</b> auditor interno, risk manager, DPO y consultor de seguridad de la información."],
    [`Pensioenfondsen <span class="arrow"></span>`, `Pension funds <span class="arrow"></span>`, `Fonds de pension <span class="arrow"></span>`, "Pensionsfonds <span class=\"arrow\"></span>", "Fondos de pensiones <span class=\"arrow\"></span>"],
    ["Geneesmiddelen en voedselveiligheid", "Medicines and food safety", "Médicaments et sécurité alimentaire", "Arzneimittel und Lebensmittelsicherheit", "Medicamentos y seguridad alimentaria"],
    ["Voor apotheken, groothandels en distributeurs van geneesmiddelen: Good Distribution Practice en de eisen van het FAGG, en voor voedingsproducten die van het FAVV.", "For pharmacies, wholesalers and distributors of medicines: Good Distribution Practice and the requirements of the FAGG, and for food products the FAVV.", "Pour les pharmacies, grossistes et distributeurs de médicaments : Good Distribution Practice et exigences du FAGG, et pour les produits alimentaires, celles du FAVV.", "Für Apotheken, Großhändler und Arzneimittelverteiler: Good Distribution Practice und die Anforderungen der FAGG sowie für Lebensmittel die Anforderungen der FAVV.", "Para farmacias, mayoristas y distribuidores de medicamentos: Good Distribution Practice y los requisitos de la FAGG, y para productos alimentarios, los de la FAVV."],
    [`<b>SCAS:</b> GDP-audits en -advies, compliance-audits voor FAGG en FAVV.`, `<b>SCAS:</b> GDP audits and advice, compliance audits for FAGG and FAVV.`, `<b>SCAS :</b> audits et conseils GDP, audits de conformité pour le FAGG et le FAVV.`, "<b>SCAS:</b> GDP-Audits und -Beratung, Compliance-Audits für FAGG und FAVV.", "<b>SCAS:</b> auditorías y asesoramiento GDP, auditorías de cumplimiento para FAGG y FAVV."],
    ["Assurance over uitbestede processen", "Assurance on outsourced processes", "Assurance sur les processus externalisés", "Assurance über ausgelagerte Prozesse", "Aseguramiento sobre procesos externalizados"],
    ["Voor dienstverleners waarvan de processen de financiële verslaggeving van hun klanten raken, zoals loonverwerking, pensioenadministratie of IT-beheer.", "For service providers whose processes affect their clients’ financial reporting, such as payroll processing, pension administration or IT management.", "Pour les prestataires de services dont les processus ont un impact sur le reporting financier de leurs clients, comme le traitement des salaires, l’administration des pensions ou la gestion informatique.", "Für Dienstleister, deren Prozesse die Finanzberichterstattung ihrer Kunden betreffen, etwa Lohnverarbeitung, Pensionsverwaltung oder IT-Betrieb.", "Para proveedores de servicios cuyos procesos afectan a la información financiera de sus clientes, como la nómina, la administración de pensiones o la gestión de TI."],
    [`<b>SCAS:</b> voorbereiding van een ISAE 3402-rapport: processen, risico's en interne controles in kaart.`, `<b>SCAS:</b> preparation of an ISAE 3402 report: mapping of processes, risks and internal controls.`, `<b>SCAS :</b> préparation d’un rapport ISAE 3402 : cartographie des processus, des risques et des contrôles internes.`, "<b>SCAS:</b> Vorbereitung eines ISAE-3402-Berichts: Prozesse, Risiken und interne Kontrollen erfassen.", "<b>SCAS:</b> preparación de un informe ISAE 3402: identificación de procesos, riesgos y controles internos."],
    ["Voor logistieke dienstverleners in de chemische sector: transport, tankcleaning en opslag.", "For logistics service providers in the chemical sector: transport, tank cleaning and storage.", "Pour les prestataires logistiques du secteur chimique : transport, nettoyage de citernes et stockage.", "Für Logistikdienstleister im Chemiesektor: Transport, Tankreinigung und Lagerung.", "Para proveedores logísticos del sector químico: transporte, limpieza de cisternas y almacenamiento."],
    [`<b>SCAS:</b> SQAS-managementsysteem en voorbereiding op het assessment (Core, Transport Service, Tank Cleaning, Warehouse).`, `<b>SCAS:</b> SQAS management system and preparation for the assessment (Core, Transport Service, Tank Cleaning, Warehouse).`, `<b>SCAS :</b> système de management SQAS et préparation à l’évaluation (Core, Transport Service, Tank Cleaning, Warehouse).`, "<b>SCAS:</b> SQAS-Managementsystem und Vorbereitung auf das Assessment (Core, Transport Service, Tank Cleaning, Warehouse).", "<b>SCAS:</b> sistema de gestión SQAS y preparación de la evaluación (Core, Transport Service, Tank Cleaning, Warehouse)."],
    [`Managementsystemen <span class="arrow"></span>`, `Management systems <span class="arrow"></span>`, `Systèmes de management <span class="arrow"></span>`, "Managementsysteme <span class=\"arrow\"></span>", "Sistemas de gestión <span class=\"arrow\"></span>"],
    ["Aanbevolen", "Recommended", "Recommandé", "Empfohlen", "Recomendado"],
    ["Risicomanagement en bedrijfscontinuïteit", "Risk management and business continuity", "Gestion des risques et continuité d’activité", "Risikomanagement und Betriebskontinuität", "Gestión de riesgos y continuidad de negocio"],
    ["Geen verplichting, maar een sterke basis onder elk kader: een vaste methode voor risicoanalyse en een plan om kritieke activiteiten draaiende te houden.", "No obligation, but a strong basis under every framework: a fixed method for risk analysis and a plan to keep critical activities running.", "Pas d’obligation, mais une base solide pour chaque référentiel : une méthode fixe d’analyse des risques et un plan pour maintenir les activités critiques en fonctionnement.", "Keine Pflicht, aber eine starke Grundlage für jeden Rahmen: eine feste Methode für die Risikoanalyse und ein Plan, um kritische Tätigkeiten am Laufen zu halten.", "No es una obligación, pero sí una base sólida para cualquier marco: un método fijo de análisis de riesgos y un plan para mantener en marcha las actividades críticas."],
    [`<b>SCAS:</b> risicoraamwerk, business continuity management (BCM) en disaster recovery planning (DRP).`, `<b>SCAS:</b> risk framework, business continuity management (BCM) and disaster recovery planning (DRP).`, `<b>SCAS :</b> cadre de risques, gestion de la continuité d’activité (BCM) et planification de reprise après sinistre (DRP).`, "<b>SCAS:</b> Risikorahmenwerk, Business Continuity Management (BCM) und Disaster Recovery Planning (DRP).", "<b>SCAS:</b> marco de riesgos, gestión de la continuidad de negocio (BCM) y planificación de recuperación ante desastres (DRP)."],
    [`Bespreek uw kaders <span class="arrow"></span>`, `Discuss your frameworks <span class="arrow"></span>`, `Parlons de vos référentiels <span class="arrow"></span>`, "Besprechen Sie Ihre Rahmenwerke <span class=\"arrow\"></span>", "Comente sus marcos <span class=\"arrow\"></span>"],
    ["Indicatief, geen juridisch advies. Of een kader van toepassing is, hangt af van uw sector, omvang en activiteiten.", "Indicative, not legal advice. Whether a framework applies depends on your sector, size and activities.", "Indicatif, pas un avis juridique. L’application d’un référentiel dépend de votre secteur, de votre taille et de vos activités.", "Orientierend, keine Rechtsberatung. Ob ein Rahmenwerk anwendbar ist, hängt von Ihrer Branche, Größe und Ihren Tätigkeiten ab.", "Orientativo, no es asesoramiento jurídico. La aplicabilidad de un marco depende de su sector, tamaño y actividades."],
    ["Van verplichting naar beheersing", "From obligation to control", "De l’obligation à la maîtrise", "Von der Pflicht zur Beherrschung", "De la obligación al control"],
    ["Eén aanpak voor alle kaders, zodat u niet bij elke nieuwe regel opnieuw begint.", "One approach for all frameworks, so that you don’t start from scratch with every new rule.", "Une seule approche pour tous les référentiels, afin de ne pas repartir de zéro à chaque nouvelle règle.", "Ein Ansatz für alle Rahmenwerke, damit Sie bei jeder neuen Regel nicht wieder von vorn anfangen.", "Un único enfoque para todos los marcos, para que no tenga que empezar de nuevo con cada nueva norma."],
    ["Compliance-register", "Compliance register", "Registre de conformité", "Compliance-Register", "Registro de cumplimiento"],
    ["Alle wetten, normen en klanteneisen die voor u gelden in één register, met bron en eigenaar.", "All laws, standards and customer requirements that apply to you in one register, with source and owner.", "Toutes les lois, normes et exigences clients qui vous concernent dans un seul registre, avec source et responsable.", "Alle Gesetze, Normen und Kundenanforderungen, die für Sie gelten, in einem Register, mit Quelle und Verantwortlichem.", "Todas las leyes, normas y exigencias de clientes que le afectan en un solo registro, con fuente y responsable."],
    ["Risicoanalyse", "Risk analysis", "Analyse des risques", "Risikoanalyse", "Análisis de riesgos"],
    ["Per verplichting en per proces: wat kan misgaan, hoe waarschijnlijk is het en wat is de impact?", "Per obligation and per process: what could go wrong, how likely is it and what is the impact?", "Par obligation et par processus : que peut-il mal tourner, quelle est la probabilité et quel est l’impact ?", "Pro Verpflichtung und pro Prozess: Was kann schiefgehen, wie wahrscheinlich ist es und welche Auswirkung hätte es?", "Por obligación y por proceso: qué podría salir mal, con qué probabilidad y cuál sería el impacto."],
    ["Maatregelen met eigenaar, deadline en status, opgevolgd in een statusdashboard.", "Measures with owner, deadline and status, followed up in a status dashboard.", "Mesures avec responsable, échéance et statut, suivies dans un tableau de bord d’état.", "Maßnahmen mit Verantwortlichem, Frist und Status, nachverfolgt in einem Statusdashboard.", "Medidas con responsable, plazo y estado, con seguimiento en un panel de estado."],
    ["Toetsing", "Testing", "Contrôle", "Prüfung", "Verificación"],
    ["Periodieke compliancechecks en interne audits, met rapportering aan directie of raad van bestuur.", "Periodic compliance checks and internal audits, with reporting to management or the board.", "Contrôles de conformité périodiques et audits internes, avec rapport à la direction ou au conseil d’administration.", "Regelmäßige Compliance-Checks und interne Audits, mit Berichterstattung an die Geschäftsführung oder den Verwaltungsrat.", "Revisiones periódicas de cumplimiento y auditorías internas, con informe a la dirección o al consejo de administración."],
    ["Risicomatrix", "Risk matrix", "Matrice des risques", "Risikomatrix", "Matriz de riesgos"],
    ["Uw risico's op één blad", "Your risks on one page", "Vos risques sur une seule page", "Ihre Risiken auf einen Blick", "Sus riesgos en una sola hoja"],
    ["Elk risico krijgt een score voor kans en impact. Zo ziet het management in één oogopslag waar de prioriteiten liggen. Beweeg over een risico voor details.", "Each risk receives a score for likelihood and impact. This way management sees at a glance where the priorities lie. Hover over a risk for details.", "Chaque risque reçoit un score de probabilité et d’impact. Ainsi, la direction voit d’un coup d’œil où se situent les priorités. Survolez un risque pour les détails.", "Jedes Risiko erhält eine Bewertung für Wahrscheinlichkeit und Auswirkung. So sieht die Geschäftsführung auf einen Blick, wo die Prioritäten liegen. Bewegen Sie den Mauszeiger über ein Risiko, um Details zu sehen.", "Cada riesgo recibe una puntuación de probabilidad e impacto. Así, la dirección ve de un vistazo dónde están las prioridades. Pase el ratón sobre un riesgo para ver los detalles."],
    ["Risicomatrix van vijf op vijf met zes voorbeeldrisico's", "Five-by-five risk matrix with six example risks", "Matrice des risques 5 × 5 avec six risques d’exemple", "Risikomatrix fünf mal fünf mit sechs Beispielrisiken", "Matriz de riesgos de cinco por cinco con seis riesgos de ejemplo"],
    ["Risiconiveaus", "Risk levels", "Niveaux de risque", "Risikostufen", "Niveles de riesgo"],
    ["Risico", "Risk", "Risque", "Risiko", "Riesgo"],
    ["Maatregel", "Measure", "Mesure", "Maßnahme", "Medida"],
    ["Fictief voorbeeld. Score = kans × impact, elk op een schaal van 1 tot 5.", "Fictitious example. Score = likelihood × impact, each on a scale of 1 to 5.", "Exemple fictif. Score = probabilité × impact, chacun sur une échelle de 1 à 5.", "Fiktives Beispiel. Score = Wahrscheinlichkeit × Auswirkung, jeweils auf einer Skala von 1 bis 5.", "Ejemplo ficticio. Puntuación = probabilidad × impacto, cada uno en una escala de 1 a 5."],
    ["Rollen die SCAS voor u opneemt", "Roles that SCAS takes on for you", "Rôles assumés par SCAS pour vous", "Rollen, die SCAS für Sie übernimmt", "Roles que SCAS asume por usted"],
    ["Risk manager", "Risk manager", "Risk manager", "Risk Manager", "Risk manager"],
    ["Identificatie, opvolging en rapportering van risico's, onder meer voor een pensioenfonds.", "Identification, follow-up and reporting of risks, including for a pension fund.", "Identification, suivi et reporting des risques, notamment pour un fonds de pension.", "Identifikation, Nachverfolgung und Berichterstattung über Risiken, unter anderem für einen Pensionsfonds.", "Identificación, seguimiento e información de riesgos, entre otros para un fondo de pensiones."],
    ["DPO", "DPO", "DPO", "DSB", "DPO"],
    ["Toezicht op de bescherming van persoonsgegevens, als externe DPO.", "Oversight of the protection of personal data, as an external DPO.", "Surveillance de la protection des données à caractère personnel, en tant que DPO externe.", "Überwachung des Schutzes personenbezogener Daten als externer Datenschutzbeauftragter.", "Supervisión de la protección de datos personales, como DPO externo."],
    ["Informatieveiligheidsconsulent", "Information security consultant", "Consultant en sécurité de l’information", "Informationssicherheitsberater", "Consultor de seguridad de la información"],
    ["Advies en toezicht op informatieveiligheid volgens de vereisten van de KSZ.", "Advice and oversight on information security in line with the KSZ requirements.", "Conseil et contrôle de la sécurité de l’information conformément aux exigences de la KSZ.", "Beratung und Überwachung der Informationssicherheit gemäß den Anforderungen der KSZ.", "Asesoramiento y supervisión de la seguridad de la información conforme a los requisitos de la KSZ."],
    ["Preventieadviseur", "Prevention advisor", "Conseiller en prévention", "Präventionsberater", "Consejero de prevención"],
    ["Niveau 3, voor de welzijnswetgeving, het preventieplan en de risicoanalyses.", "Level 3, for the wellbeing legislation, the prevention plan and the risk analyses.", "Niveau 3, pour la législation sur le bien-être, le plan de prévention et les analyses de risques.", "Stufe 3, für das Gesetz über das Wohlbefinden bei der Arbeit, den Präventionsplan und die Risikoanalysen.", "Nivel 3, para la Ley belga sobre el bienestar en el trabajo, el plan de prevención y los análisis de riesgos."],
    ["Compliance-auditor", "Compliance auditor", "Auditeur conformité", "Compliance-Auditor", "Auditor de cumplimiento"],
    ["Toetsing aan FSMA, FAGG, FAVV, GDP, ISO 27001 en NIS2.", "Assessment against FSMA, FAGG, FAVV, GDP, ISO 27001 and NIS2.", "Contrôle au regard de la FSMA, du FAGG, du FAVV, de la GDP, de l’ISO 27001 et de la NIS2.", "Prüfung anhand von FSMA, FAGG, FAVV, GDP, ISO 27001 und NIS2.", "Verificación frente a FSMA, FAGG, FAVV, GDP, ISO 27001 y NIS2."],
    ["Compliance framework manager", "Compliance framework manager", "Compliance framework manager", "Compliance Framework Manager", "Responsable de marcos de cumplimiento"],
    ["Eén compliancekader over meerdere landen, zoals bij ABB E-Mobility.", "One compliance framework across several countries, such as at ABB E-Mobility.", "Un seul cadre de conformité pour plusieurs pays, comme chez ABB E-Mobility.", "Ein Compliance-Rahmenwerk über mehrere Länder hinweg, etwa bei ABB E-Mobility.", "Un marco de cumplimiento para varios países, como en ABB E-Mobility."],
    ["Op maat, pragmatisch en betrokken", "Tailored, pragmatic and committed", "Sur mesure, pragmatique et engagé", "Maßgeschneidert, pragmatisch und engagiert", "A medida, pragmático y comprometido"],
    ["Elke opdracht start bij uw organisatie: uw processen, uw risico's en uw ambities. Daarna volgen een helder plan, zichtbare vooruitgang en een rapport waarmee u verder kunt.", "Every assignment starts with your organisation: your processes, your risks and your ambitions. A clear plan, visible progress and a report you can build on then follow.", "Chaque mission part de votre organisation : vos processus, vos risques et vos ambitions. Suivent ensuite un plan clair, des progrès visibles et un rapport qui vous permet d’aller plus loin.", "Jeder Auftrag beginnt bei Ihrer Organisation: Ihre Prozesse, Ihre Risiken und Ihre Ambitionen. Danach folgen ein klarer Plan, sichtbarer Fortschritt und ein Bericht, mit dem Sie weiterarbeiten können.", "Cada encargo empieza en su organización: sus procesos, sus riesgos y sus ambiciones. Después vienen un plan claro, avances visibles y un informe con el que puede seguir adelante."],
    ["Afgestemd op uw organisatie en op uw huidige en toekomstige noden. Het systeem groeit mee met uw bedrijf.", "Tailored to your organisation and to your current and future needs. The system grows along with your business.", "Adapté à votre organisation et à vos besoins actuels et futurs. Le système évolue avec votre entreprise.", "Abgestimmt auf Ihre Organisation sowie auf Ihre heutigen und zukünftigen Bedürfnisse. Das System wächst mit Ihrem Unternehmen mit.", "Adaptado a su organización y a sus necesidades actuales y futuras. El sistema crece con su empresa."],
    ["Minimale, heldere documentatie: less is more. Een praktische implementator die op kantoor en op de werkvloer werkt.", "Minimal, clear documentation: less is more. A practical implementer who works in the office and on the shop floor.", "Une documentation minimale et claire : less is more. Un implémentateur pragmatique qui travaille au bureau comme sur le terrain.", "Minimale, klare Dokumentation: Weniger ist mehr. Ein praxisorientierter Umsetzer, der im Büro und im Betrieb arbeitet.", "Documentación mínima y clara: menos es más. Un implantador práctico que trabaja en la oficina y en la planta."],
    ["Echt engagement voor uw organisatie: teams sensibiliseren, de meerwaarde tonen en meewerken als teamspeler.", "Genuine commitment to your organisation: raising awareness within teams, showing added value and working together as a team player.", "Un véritable engagement envers votre organisation : sensibiliser les équipes, démontrer la valeur ajoutée et collaborer en équipe.", "Echtes Engagement für Ihre Organisation: Teams sensibilisieren, den Mehrwert aufzeigen und als Teamplayer mitarbeiten.", "Compromiso real con su organización: sensibilizar a los equipos, mostrar el valor añadido y colaborar como un jugador de equipo."],
    ["Kristalheldere rapportering", "Crystal-clear reporting", "Un reporting limpide", "Glasklare Berichterstattung", "Informes cristalinos"],
    ["Elke opdracht wordt opgevolgd in een statusdashboard en afgesloten met een heldere, bruikbare rapportering. Zo zijn vooruitgang, bevindingen en volgende stappen altijd transparant voor het management.", "Every assignment is followed up in a status dashboard and closed with clear, usable reporting. This way progress, findings and next steps are always transparent to management.", "Chaque mission est suivie dans un tableau de bord d’état et clôturée par un reporting clair et exploitable. Ainsi, l’avancement, les constats et les prochaines étapes sont toujours transparents pour la direction.", "Jeder Auftrag wird in einem Statusdashboard nachverfolgt und mit einem klaren, nutzbaren Bericht abgeschlossen. So sind Fortschritt, Feststellungen und nächste Schritte für die Geschäftsführung jederzeit transparent.", "Cada encargo se sigue en un panel de estado y se cierra con un informe claro y útil. Así, el avance, los hallazgos y los próximos pasos siempre son transparentes para la dirección."],
    ["Voorbeeld · statusdashboard", "Example · status dashboard", "Exemple · tableau de bord d’état", "Beispiel · Statusdashboard", "Ejemplo · panel de estado"],
    ["Implementatie ISO 9001 bij een fictieve klant", "Implementation of ISO 9001 at a fictitious client", "Mise en œuvre de l’ISO 9001 chez un client fictif", "Umsetzung ISO 9001 bei einem fiktiven Kunden", "Implantación de ISO 9001 en un cliente ficticio"],
    ["acties afgerond", "actions completed", "actions terminées", "Maßnahmen abgeschlossen", "acciones completadas"],
    ["Van 14 acties: 8 afgerond, 3 lopend, 2 gepland, 1 vertraagd", "Of 14 actions: 8 completed, 3 in progress, 2 planned, 1 delayed", "Sur 14 actions : 8 terminées, 3 en cours, 2 planifiées, 1 en retard", "Von 14 Maßnahmen: 8 abgeschlossen, 3 laufend, 2 geplant, 1 verzögert", "De las 14 acciones: 8 completadas, 3 en curso, 2 planificadas, 1 retrasada"],
    [`<i class="seg-good"></i>Afgerond`, `<i class="seg-good"></i>Completed`, `<i class="seg-good"></i>Terminé`, "<i class=\"seg-good\"></i>Abgeschlossen", "<i class=\"seg-good\"></i>Completada"],
    [`<i class="seg-run"></i>Lopend`, `<i class="seg-run"></i>In progress`, `<i class="seg-run"></i>En cours`, "<i class=\"seg-run\"></i>Laufend", "<i class=\"seg-run\"></i>En curso"],
    [`<i class="seg-plan"></i>Gepland`, `<i class="seg-plan"></i>Planned`, `<i class="seg-plan"></i>Planifié`, "<i class=\"seg-plan\"></i>Geplant", "<i class=\"seg-plan\"></i>Planificada"],
    [`<i class="seg-warn"></i>Vertraagd`, `<i class="seg-warn"></i>Delayed`, `<i class="seg-warn"></i>En retard`, "<i class=\"seg-warn\"></i>Verzögert", "<i class=\"seg-warn\"></i>Retrasada"],
    ["Afgerond", "Completed", "Terminé", "Abgeschlossen", "Completada"],
    ["Lopend", "In progress", "En cours", "Laufend", "En curso"],
    ["Gepland", "Planned", "Planifié", "Geplant", "Planificada"],
    ["Vertraagd", "Delayed", "En retard", "Verzögert", "Retrasada"],
    ["Actie", "Action", "Action", "Maßnahme", "Acción"],
    ["Eigenaar", "Owner", "Responsable", "Verantwortlich", "Responsable"],
    ["Deadline", "Deadline", "Échéance", "Frist", "Plazo"],
    ["Status", "Status", "Statut", "Status", "Estado"],
    ["Contextmatrix en belanghebbenden", "Context matrix and stakeholders", "Matrice de contexte et parties intéressées", "Kontextmatrix und interessierte Parteien", "Matriz de contexto y partes interesadas"],
    ["Directie", "Management", "Direction", "Geschäftsführung", "Dirección"],
    ["Proceseigenaars", "Process owners", "Propriétaires de processus", "Prozessverantwortliche", "Responsables de proceso"],
    ["Procesmodel met narratives (Visio)", "Process model with narratives (Visio)", "Modèle de processus avec narratifs (Visio)", "Prozessmodell mit Narrativen (Visio)", "Modelo de procesos con narrativas (Visio)"],
    ["Risicoanalyse en actieplan", "Risk analysis and action plan", "Analyse des risques et plan d’actions", "Risikoanalyse und Maßnahmenplan", "Análisis de riesgos y plan de acción"],
    ["Kwaliteitsmanager", "Quality manager", "Responsable qualité", "Qualitätsmanager", "Responsable de calidad"],
    ["Opleidingsmatrix en bewustwording", "Training matrix and awareness", "Matrice de formation et sensibilisation", "Schulungsmatrix und Sensibilisierung", "Matriz de formación y concienciación"],
    ["HR", "HR", "RH", "HR", "RRHH"],
    ["Driejarig intern auditprogramma", "Three-year internal audit programme", "Programme d’audit interne sur trois ans", "Dreijähriges internes Auditprogramm", "Programa de auditoría interna trienal"],
    ["Fictief voorbeeld: 6 van de 14 acties getoond.", "Fictitious example: 6 of the 14 actions shown.", "Exemple fictif : 6 des 14 actions affichées.", "Fiktives Beispiel: 6 von 14 Maßnahmen angezeigt.", "Ejemplo ficticio: se muestran 6 de las 14 acciones."],
    ["Kurt Somers, auditor én implementator", "Kurt Somers, auditor and implementer", "Kurt Somers, auditeur et implémentateur", "Kurt Somers, Auditor und Umsetzer", "Kurt Somers, auditor e implantador"],
    ["Bestuurder van SCAS, gevestigd in Vorselaar. Gespecialiseerd in de implementatie, het onderhoud en de audit van geïntegreerde managementsystemen.", "Director of SCAS, based in Vorselaar. Specialised in the implementation, maintenance and audit of integrated management systems.", "Administrateur de SCAS, établi à Vorselaar. Spécialisé dans la mise en œuvre, le maintien et l’audit de systèmes de management intégrés.", "Geschäftsführer von SCAS mit Sitz in Vorselaar. Spezialisiert auf Einführung, Pflege und Auditierung integrierter Managementsysteme.", "Administrador de SCAS, con sede en Vorselaar. Especializado en la implantación, el mantenimiento y la auditoría de sistemas de gestión integrados."],
    ["Opleidingen en certificaten", "Training and certificates", "Formations et certifications", "Ausbildungen und Zertifikate", "Formación y certificados"],
    ["Kurt Somers studeerde handelswetenschappen met een specialisatie in IT-management, volgde een postgraduaat verzekeringswezen en behaalde een bachelor logistiek. In zijn loopbaan was hij onder meer expediteur en lijnmanager, ERP-consultant, business analist, projectmanager, managementconsultant, kwaliteitsmanager en audit manager. Die brede achtergrond helpt om processen te begrijpen zoals ze in de praktijk lopen.", "Kurt Somers studied business administration with a specialisation in IT management, completed a postgraduate in insurance and obtained a bachelor’s degree in logistics. Over his career he has worked, among other roles, as a freight forwarder and line manager, ERP consultant, business analyst, project manager, management consultant, quality manager and audit manager. That broad background helps him understand processes the way they really work in practice.", "Kurt Somers a étudié les sciences de gestion, avec une spécialisation en management informatique, a suivi un postgraduat en assurances et obtenu un bachelor en logistique. Au cours de sa carrière, il a notamment été expéditeur et manager de ligne, consultant ERP, business analyst, chef de projet, consultant en management, responsable qualité et audit manager. Ce large bagage l’aide à comprendre les processus tels qu’ils fonctionnent réellement sur le terrain.", "Kurt Somers studierte Handelswissenschaften mit Schwerpunkt IT-Management, absolvierte ein Postgraduat im Versicherungswesen und erwarb einen Bachelor in Logistik. In seiner Laufbahn war er unter anderem Spediteur und Linienmanager, ERP-Berater, Business Analyst, Projektmanager, Managementberater, Qualitätsmanager und Audit Manager. Dieser breite Hintergrund hilft ihm, Prozesse so zu verstehen, wie sie in der Praxis tatsächlich ablaufen.", "Kurt Somers estudió Ciencias Empresariales con especialización en gestión de TI, cursó un posgrado en seguros y obtuvo un grado en logística. A lo largo de su carrera ha sido, entre otros, transitario y jefe de línea, consultor de ERP, analista de negocio, jefe de proyectos, consultor de gestión, responsable de calidad y audit manager. Esta amplia experiencia le ayuda a entender los procesos tal como funcionan en la práctica."],
    ["Sinds 2010 auditeert hij managementsystemen, sinds 2020 ook als certificatie-auditor voor een certificatie instelling. Daarnaast neemt hij interim rollen op als kwaliteitsmanager, ISMS-manager en EHS-officer, en vervult hij sleutelfuncties voor pensioenfondsen.", "Since 2010 he has been auditing management systems and, since 2020, also as a certification auditor for a certification body. He also takes on interim roles as quality manager, ISMS manager and EHS officer, and fulfils key functions for pension funds.", "Depuis 2010, il réalise des audits de systèmes de gestion et, depuis 2020, il intervient également en tant qu’auditeur de certification pour un organisme de certification. Il assure par ailleurs des missions intérimaires de responsable qualité, de responsable SMSI et d’officier EHS, et remplit des fonctions clés pour des fonds de pension.", "Seit 2010 führt er Audits von Managementsystemen durch, seit 2020 auch als Zertifizierungsauditor für eine Zertifizierungsstelle. Daneben übernimmt er Interim-Rollen als Qualitätsmanager, ISMS-Manager und EHS-Verantwortlicher und erfüllt Schlüsselfunktionen für Pensionsfonds.", "Desde 2010 realiza auditorías de sistemas de gestión y, desde 2020, también ejerce como auditor de certificación para un organismo de certificación. Además, asume funciones interinas como responsable de calidad, responsable del SGSI y responsable EHS, y ejerce funciones clave para fondos de pensiones."],
    ["Met SCAS brengt hij die rollen samen: een auditor die weet hoe implementatie werkt, en een implementator die weet waar een auditor naar kijkt.", "With SCAS he brings these roles together: an auditor who knows how implementation works, and an implementer who knows what an auditor looks at.", "Avec SCAS, il réunit ces rôles : un auditeur qui sait comment fonctionne une mise en œuvre, et un implémentateur qui sait ce qu’un auditeur examine.", "Mit SCAS bringt er diese Rollen zusammen: ein Auditor, der weiß, wie Umsetzung funktioniert, und ein Umsetzer, der weiß, worauf ein Auditor achtet.", "Con SCAS reúne esos papeles: un auditor que sabe cómo funciona la implantación y un implantador que sabe en qué se fija un auditor."],
    [`Bekijk het LinkedIn-profiel <span class="arrow"></span>`, `View the LinkedIn profile <span class="arrow"></span>`, `Voir le profil LinkedIn <span class="arrow"></span>`, "Sehen Sie sich das LinkedIn-Profil an <span class=\"arrow\"></span>", "Vea el perfil de LinkedIn <span class=\"arrow\"></span>"],
    ["Kurt Somers", "Kurt Somers", "Kurt Somers", "Kurt Somers", "Kurt Somers"],
    ["Master Handelswetenschappen, IT-management (Lessius / Thomas More, Antwerpen)", "Master in Business Economics, IT management (Lessius / Thomas More, Antwerp)", "Master en sciences de gestion, management informatique (Lessius / Thomas More, Anvers)", "Master in Handelswissenschaften, IT-Management (Lessius / Thomas More, Antwerpen)", "Máster en Ciencias Empresariales, gestión de TI (Lessius / Thomas More, Amberes)"],
    ["Postgraduaat Verzekeringswezen (KU Leuven)", "Postgraduate in Insurance (KU Leuven)", "Postgraduat en assurances (KU Leuven)", "Postgraduat Versicherungswesen (KU Leuven)", "Posgrado en seguros (KU Leuven)"],
    ["Professionele bachelor Logistiek (HIK / Thomas More, Geel)", "Professional bachelor in Logistics (HIK / Thomas More, Geel)", "Bachelor professionnel en logistique (HIK / Thomas More, Geel)", "Professioneller Bachelor Logistik (HIK / Thomas More, Geel)", "Grado profesional en logística (HIK / Thomas More, Geel)"],
    ["Algemeen", "General", "Général", "Allgemein", "General"],
    ["ISO 9001 Lead Auditor (SGS Academy, 2015, IRCA)", "ISO 9001 Lead Auditor (SGS Academy, 2015, IRCA)", "ISO 9001 Lead Auditor (SGS Academy, 2015, IRCA)", "ISO 9001 Lead Auditor (SGS Academy, 2015, IRCA)", "Auditor jefe ISO 9001 (SGS Academy, 2015, IRCA)"],
    ["ISO 14001 Lead Auditor (DNV, 2020, IRCA)", "ISO 14001 Lead Auditor (DNV, 2020, IRCA)", "ISO 14001 Lead Auditor (DNV, 2020, IRCA)", "ISO 14001 Lead Auditor (DNV, 2020, IRCA)", "Auditor jefe ISO 14001 (DNV, 2020, IRCA)"],
    ["ISO 27001 Lead Auditor (BSI, 2019, IRCA)", "ISO 27001 Lead Auditor (BSI, 2019, IRCA)", "ISO 27001 Lead Auditor (BSI, 2019, IRCA)", "ISO 27001 Lead Auditor (BSI, 2019, IRCA)", "Auditor jefe ISO 27001 (BSI, 2019, IRCA)"],
    ["ISO 19011 – Richtlijnen voor audits (Amelior, 2011)", "ISO 19011 – Guidelines for audits (Amelior, 2011)", "ISO 19011 – Lignes directrices pour les audits (Amelior, 2011)", "ISO 19011 – Leitlinien für Audits (Amelior, 2011)", "ISO 19011 – Directrices para auditorías (Amelior, 2011)"],
    ["Transitie ISO 9001:2015 en ISO 14001:2015 (SGS)", "Transition to ISO 9001:2015 and ISO 14001:2015 (SGS)", "Transition vers l’ISO 9001:2015 et l’ISO 14001:2015 (SGS)", "Übergang ISO 9001:2015 und ISO 14001:2015 (SGS)", "Transición a ISO 9001:2015 e ISO 14001:2015 (SGS)"],
    ["VCA-auditor en -coördinator", "VCA auditor and coordinator", "Auditeur et coordinateur VCA", "VCA-Auditor und -Koordinator", "Auditor y coordinador VCA"],
    ["Veiligheid en informatie", "Safety and information", "Sécurité et information", "Sicherheit und Information", "Seguridad e información"],
    ["VCA VOL, geldig tot 02/2034", "VCA VOL, valid until 02/2034", "VCA VOL, valable jusqu’au 02/2034", "VCA VOL, gültig bis 02/2034", "VCA VOL, válido hasta 02/2034"],
    ["Behaviour Based Safety (Truckador)", "Behaviour Based Safety (Truckador)", "Behaviour Based Safety (Truckador)", "Behaviour Based Safety (Truckador)", "Behaviour Based Safety (Truckador)"],
    ["Cybersecurity Analyst (Syntra, 2025–2026)", "Cybersecurity Analyst (Syntra, 2025–2026)", "Cybersecurity Analyst (Syntra, 2025–2026)", "Cybersecurity Analyst (Syntra, 2025–2026)", "Analista de ciberseguridad (Syntra, 2025–2026)"],
    ["LIFO – Life Orientation (Ricoh Academy)", "LIFO – Life Orientation (Ricoh Academy)", "LIFO – Life Orientation (Ricoh Academy)", "LIFO – Life Orientation (Ricoh Academy)", "LIFO – Life Orientation (Ricoh Academy)"],
    ["Zes redenen om met SCAS te werken", "Six reasons to work with SCAS", "Six raisons de travailler avec SCAS", "Sechs Gründe, mit SCAS zu arbeiten", "Seis razones para trabajar con SCAS"],
    ["Auditor én implementator", "Auditor and implementer", "Auditeur et implémentateur", "Auditor und Umsetzer", "Auditor e implantador"],
    ["Brede auditervaring aan beide kanten van de auditafel, als certificatieauditor en als implementator van managementsystemen.", "Broad audit experience on both sides of the audit table, as a certification auditor and as an implementer of management systems.", "Une large expérience de l’audit, des deux côtés de la table, comme auditeur de certification et comme implémentateur de systèmes de management.", "Breite Auditerfahrung auf beiden Seiten des Audittisches, als Zertifizierungsauditor und als Umsetzer von Managementsystemen.", "Amplia experiencia en auditoría desde ambos lados de la mesa: como auditor de certificación y como implantador de sistemas de gestión."],
    ["Eén aanspreekpunt", "One point of contact", "Un interlocuteur unique", "Ein Ansprechpartner", "Un único interlocutor"],
    ["Voor kwaliteit, milieu, informatieveiligheid, veiligheid en energie, met een geïntegreerde en samenhangende aanpak.", "For quality, environment, information security, safety and energy, with an integrated and coherent approach.", "Pour la qualité, l’environnement, la sécurité de l’information, la sécurité et l’énergie, avec une approche intégrée et cohérente.", "Für Qualität, Umwelt, Informationssicherheit, Sicherheit und Energie, mit einem integrierten und stimmigen Ansatz.", "Para calidad, medio ambiente, seguridad de la información, seguridad y energía, con un enfoque integrado y coherente."],
    ["Gericht op resultaat, met een efficiënte en werkbare aanpak en enkel de benodigde documentatie.", "Focused on results, with an efficient and workable approach and only the documentation that is needed.", "Axé sur les résultats, avec une approche efficace et praticable et uniquement la documentation nécessaire.", "Ergebnisorientiert, mit einem effizienten, praxistauglichen Vorgehen und nur der nötigen Dokumentation.", "Orientado a resultados, con un enfoque eficiente y práctico y solo la documentación necesaria."],
    ["Ingebed in uw team", "Embedded in your team", "Intégré à votre équipe", "Eingebunden in Ihr Team", "Integrado en su equipo"],
    ["Werkt op kantoor en op de werkvloer, met een hands-on benadering en oog voor de betrokkenheid en ontwikkeling van uw medewerkers.", "Works in the office and on the shop floor, with a hands-on approach and attention to the involvement and development of your employees.", "Travaille au bureau comme sur le terrain, avec une approche concrète et une attention portée à l’engagement et au développement de vos collaborateurs.", "Arbeitet im Büro und im Betrieb, mit einem praxisnahen Ansatz und Blick für das Engagement und die Entwicklung Ihrer Mitarbeitenden.", "Trabaja en la oficina y en la planta, con un enfoque práctico y atención al compromiso y al desarrollo de sus empleados."],
    ["Transparant", "Transparent", "Transparent", "Transparent", "Transparente"],
    ["Heldere en tijdige rapportering met een overzichtelijk statusdashboard over voortgang, bevindingen en acties.", "Clear and timely reporting with a well-organised status dashboard on progress, findings and actions.", "Un reporting clair et ponctuel, avec un tableau de bord d’état lisible sur l’avancement, les constats et les actions.", "Klare und rechtzeitige Berichterstattung mit einem übersichtlichen Statusdashboard zu Fortschritt, Feststellungen und Maßnahmen.", "Informes claros y puntuales con un panel de estado claro sobre avance, hallazgos y acciones."],
    ["Breed inzetbaar", "Widely deployable", "Polyvalent", "Breit einsetzbar", "Amplia aplicabilidad"],
    ["Van kmo tot multinational en van lokaal tot internationaal, in diverse sectoren en landen (nationaal – internationaal).", "From SME to multinational, and from local to international, in various sectors and countries (national – international).", "De la PME à la multinationale, du local à l’international, dans divers secteurs et pays (national – international).", "Vom KMU bis zum Multinational und von lokal bis international, in verschiedenen Branchen und Ländern (national – international).", "De pymes a multinacionales y de lo local a lo internacional, en diversos sectores y países (nacional – internacional)."],
    ["ISO-zelfscan", "ISO self-scan", "Autoscan ISO", "ISO-Selbstcheck", "Autoevaluación ISO"],
    ["Veertien vragen over de zeven hoofdstukken die alle ISO-normen voor managementsystemen delen. U ziet meteen waar uw systeem sterk staat en waar de grootste winst ligt.", "Fourteen questions about the seven chapters that all ISO management system standards share. You immediately see where your system is strong and where the greatest gains lie.", "Quatorze questions sur les sept chapitres que partagent toutes les normes ISO de systèmes de management. Vous voyez immédiatement où votre système est solide et où se trouvent les plus grands gains.", "Vierzehn Fragen zu den sieben Abschnitten, die alle ISO-Normen für Managementsysteme gemeinsam haben. Sie sehen sofort, wo Ihr System stark ist und wo der größte Gewinn liegt.", "Catorce preguntas sobre las siete cláusulas que comparten todas las normas ISO de sistemas de gestión. Verá al instante dónde es fuerte su sistema y dónde está la mayor mejora."],
    ["Voor welke norm vult u de scan in?", "Which standard are you completing the scan for?", "Pour quelle norme remplissez-vous l’autoscan ?", "Für welche Norm füllen Sie den Selbstcheck aus?", "¿Para qué norma realiza la autoevaluación?"],
    ["Uw resultaat", "Your result", "Votre résultat", "Ihr Ergebnis", "Su resultado"],
    ["Voorbeeldresultaat. Uw eigen profiel verschijnt zodra u antwoordt.", "Example result. Your own profile appears as soon as you answer.", "Exemple de résultat. Votre propre profil apparaît dès que vous répondez.", "Beispielergebnis. Ihr eigenes Profil erscheint, sobald Sie antworten.", "Resultado de ejemplo. Su perfil propio aparece en cuanto responda."],
    ["Radargrafiek met de score per hoofdstuk", "Radar chart with the score per chapter", "Graphique radar avec le score par chapitre", "Radardiagramm mit der Punktzahl pro Abschnitt", "Gráfico radar con la puntuación por cláusula"],
    ["Score per hoofdstuk", "Score per chapter", "Score par chapitre", "Punktzahl pro Abschnitt", "Puntuación por cláusula"],
    ["Waar de grootste winst ligt", "Where the greatest gains lie", "Où se trouvent les plus grands gains", "Wo der größte Gewinn liegt", "Dónde está la mayor mejora"],
    ["Bespreek dit resultaat", "Discuss this result", "Discuter de ce résultat", "Dieses Ergebnis besprechen", "Comente este resultado"],
    ["Opnieuw beginnen", "Start again", "Recommencer", "Neu beginnen", "Empezar de nuevo"],
    ["Indicatief, geen formele audit. Uw antwoorden blijven in uw browser; er wordt niets verstuurd, tenzij u het resultaat zelf via het contactformulier doorstuurt.", "Indicative, not a formal audit. Your answers stay in your browser; nothing is sent unless you forward the result yourself via the contact form.", "Indicatif, pas un audit formel. Vos réponses restent dans votre navigateur ; rien n’est envoyé, sauf si vous transmettez vous-même le résultat via le formulaire de contact.", "Orientierend, kein formelles Audit. Ihre Antworten bleiben in Ihrem Browser; es wird nichts versendet, es sei denn, Sie senden das Ergebnis selbst über das Kontaktformular.", "Orientativo, no es una auditoría formal. Sus respuestas se quedan en su navegador; no se envía nada, salvo que usted mismo envíe el resultado a través del formulario de contacto."],
    ["Contact", "Contact", "Contact", "Kontakt", "Contacto"],
    ["Laten we kennismaken", "Let’s get acquainted", "Faisons connaissance", "Lernen wir uns kennen", "Conozcámonos"],
    ["Vertel kort waar u staat. Kurt neemt persoonlijk contact met u op voor een vrijblijvend gesprek, bij u ter plaatse of telefonisch.", "Briefly tell us where you stand. Kurt will contact you personally for a no-obligation conversation, on site or by phone.", "Dites-nous brièvement où vous en êtes. Kurt vous contactera personnellement pour un entretien sans engagement, sur site ou par téléphone.", "Beschreiben Sie kurz, wo Sie stehen. Kurt nimmt persönlich Kontakt mit Ihnen auf für ein unverbindliches Gespräch, bei Ihnen vor Ort oder telefonisch.", "Cuéntenos brevemente en qué punto se encuentra. Kurt se pondrá en contacto con usted personalmente para una conversación sin compromiso, en sus instalaciones o por teléfono."],
    ["Naam", "Name", "Nom", "Name", "Nombre"],
    [`Organisatie <small>(optioneel)</small>`, `Organisation <small>(optional)</small>`, `Organisation <small>(facultatif)</small>`, "Organisation <small>(optional)</small>", "Organización <small>(opcional)</small>"],
    ["E-mailadres", "Email address", "Adresse e-mail", "E-Mail-Adresse", "Correo electrónico"],
    [`Telefoon <small>(optioneel)</small>`, `Phone <small>(optional)</small>`, `Téléphone <small>(facultatif)</small>`, "Telefon <small>(optional)</small>", "Teléfono <small>(opcional)</small>"],
    ["Waarover gaat het?", "What is it about?", "De quoi s’agit-il ?", "Worum geht es?", "¿Sobre qué trata?"],
    ["Implementatie van een managementsysteem", "Implementation of a management system", "Mise en œuvre d’un système de management", "Einführung eines Managementsystems", "Implantación de un sistema de gestión"],
    ["EHS en preventie", "EHS and prevention", "EHS et prévention", "EHS und Prävention", "EHS y prevención"],
    ["Interim management", "Interim management", "Management intérimaire", "Interim-Management", "Gestión interina"],
    ["Pensioenfonds", "Pension fund", "Fonds de pension", "Pensionsfonds", "Fondo de pensiones"],
    ["Risk &amp; compliance", "Risk &amp; compliance", "Risque &amp; conformité", "Risk &amp; Compliance", "Riesgo y cumplimiento"],
    ["Resultaat van de zelfscan", "Result of the self-scan", "Résultat de l’autoscan", "Ergebnis des Selbstchecks", "Resultado de la autoevaluación"],
    ["Iets anders", "Something else", "Autre chose", "Etwas anderes", "Otra cosa"],
    ["Uw vraag", "Your question", "Votre question", "Ihre Frage", "Su consulta"],
    ["Bijvoorbeeld: we willen volgend jaar ISO 9001 behalen en zoeken begeleiding.", "For example: we want to achieve ISO 9001 next year and are looking for support.", "Par exemple : nous souhaitons obtenir l’ISO 9001 l’an prochain et cherchons un accompagnement.", "Zum Beispiel: Wir möchten nächstes Jahr ISO 9001 erreichen und suchen Begleitung.", "Por ejemplo: queremos obtener ISO 9001 el año que viene y buscamos acompañamiento."],
    [`Ik heb de <a href="#privacy">privacyverklaring</a> gelezen.`, `I have read the <a href="#privacy">privacy statement</a>.`, `J’ai lu la <a href="#privacy">déclaration de confidentialité</a>.`, "Ich habe die <a href=\"#privacy\">Datenschutzerklärung</a> gelesen.", "He leído la <a href=\"#privacy\">política de privacidad</a>."],
    ["privacyverklaring", "privacy statement", "déclaration de confidentialité", "Datenschutzerklärung", "política de privacidad"],
    ["Verstuur uw vraag", "Send your question", "Envoyer votre question", "Frage senden", "Enviar su consulta"],
    ["Bedankt voor uw bericht", "Thank you for your message", "Merci pour votre message", "Vielen Dank für Ihre Nachricht", "Gracias por su mensaje"],
    ["Nieuw bericht", "New message", "Nouveau message", "Neue Nachricht", "Nuevo mensaje"],
    // Form.taxi-integratie (december 2026)
    ["Vermeld geen vertrouwelijke bedrijfsinformatie, gevoelige persoonsgegevens of auditdocumenten. Controleer een ingevuld resultaat van de zelfscan of de regelgevingswijzer vóór u het verstuurt.", "Do not include confidential business information, sensitive personal data or audit documents. Check any pre-filled result of the self-scan or the regulatory finder before you send it.", "N’indiquez ni informations confidentielles de l’entreprise, ni données personnelles sensibles, ni documents d’audit. Vérifiez un résultat prérempli de l’autoscan ou de l’outil réglementaire avant de l’envoyer.", "Geben Sie keine vertraulichen Unternehmensinformationen, sensiblen personenbezogenen Daten oder Auditdokumente an. Prüfen Sie ein eingefügtes Ergebnis des Selbstchecks oder des Regelungs-Wegweisers, bevor Sie es senden.", "No incluya información empresarial confidencial, datos personales sensibles ni documentos de auditoría. Revise un resultado rellenado de la autoevaluación o de la guía normativa antes de enviarlo."],
    [`Voorbeeldweergave: dit formulier verstuurt alleen op <a href="https://www.scas.be/#contact" target="_blank" rel="noopener">www.scas.be</a>.`, `Preview: this form only sends from <a href="https://www.scas.be/#contact" target="_blank" rel="noopener">www.scas.be</a>.`, `Aperçu : ce formulaire n’envoie que depuis <a href="https://www.scas.be/#contact" target="_blank" rel="noopener">www.scas.be</a>.`, `Vorschau: Dieses Formular sendet nur auf <a href="https://www.scas.be/#contact" target="_blank" rel="noopener">www.scas.be</a>.`, `Vista previa: este formulario solo envía desde <a href="https://www.scas.be/#contact" target="_blank" rel="noopener">www.scas.be</a>.`],
    [`Liever per e-mail? Schrijf naar <a href="mailto:info@scas.be">info@scas.be</a>.`, `Prefer email? Write to <a href="mailto:info@scas.be">info@scas.be</a>.`, `Vous préférez l’e-mail ? Écrivez à <a href="mailto:info@scas.be">info@scas.be</a>.`, `Lieber per E-Mail? Schreiben Sie an <a href="mailto:info@scas.be">info@scas.be</a>.`, `¿Prefiere el correo electrónico? Escriba a <a href="mailto:info@scas.be">info@scas.be</a>.`],
    ["Uw bericht is verzonden. Kurt neemt zo snel mogelijk contact met u op. Hoort u niets, mail dan naar <a href=\"mailto:info@scas.be\">info@scas.be</a>.", "Your message has been sent. Kurt will contact you as soon as possible. If you do not hear back, please email <a href=\"mailto:info@scas.be\">info@scas.be</a>.", "Votre message a été envoyé. Kurt vous contactera dès que possible. Sans nouvelles de sa part, écrivez à <a href=\"mailto:info@scas.be\">info@scas.be</a>.", "Ihre Nachricht wurde gesendet. Kurt meldet sich so bald wie möglich bei Ihnen. Falls Sie nichts hören, schreiben Sie an <a href=\"mailto:info@scas.be\">info@scas.be</a>.", "Su mensaje se ha enviado. Kurt se pondrá en contacto con usted lo antes posible. Si no recibe noticias, escriba a <a href=\"mailto:info@scas.be\">info@scas.be</a>."],
    ["Bezig met verzenden…", "Sending…", "Envoi en cours…", "Wird gesendet…", "Enviando…"],
    ["Uw vraag is te lang ({0} tekens; maximaal 10.000). Kort de tekst in. Er wordt niets automatisch ingekort.", "Your question is too long ({0} characters; maximum 10,000). Please shorten it. Nothing is cut off automatically.", "Votre question est trop longue ({0} caractères ; maximum 10 000). Veuillez la raccourcir. Rien n’est coupé automatiquement.", "Ihre Frage ist zu lang ({0} Zeichen; höchstens 10.000). Bitte kürzen Sie den Text. Es wird nichts automatisch abgeschnitten.", "Su consulta es demasiado larga ({0} caracteres; máximo 10.000). Acórtela, por favor. No se recorta nada automáticamente."],
    ["Simulatie: in deze voorbeeldweergave is niets verstuurd. Gebruik het formulier op www.scas.be of mail naar info@scas.be.", "Simulation: nothing has been sent in this preview. Use the form on www.scas.be or email info@scas.be.", "Simulation : rien n’a été envoyé dans cet aperçu. Utilisez le formulaire sur www.scas.be ou écrivez à info@scas.be.", "Simulation: In dieser Vorschau wurde nichts gesendet. Nutzen Sie das Formular auf www.scas.be oder schreiben Sie an info@scas.be.", "Simulación: en esta vista previa no se ha enviado nada. Use el formulario de www.scas.be o escriba a info@scas.be."],
    ["Vul dit veld in.", "Please fill in this field.", "Veuillez remplir ce champ.", "Bitte füllen Sie dieses Feld aus.", "Rellene este campo."],
    ["Vul een geldig e-mailadres in.", "Please enter a valid email address.", "Veuillez saisir une adresse e-mail valide.", "Bitte geben Sie eine gültige E-Mail-Adresse ein.", "Introduzca una dirección de correo electrónico válida."],
    ["Bevestig dat u de privacyverklaring hebt gelezen.", "Please confirm that you have read the privacy statement.", "Veuillez confirmer que vous avez lu la déclaration de confidentialité.", "Bitte bestätigen Sie, dass Sie die Datenschutzerklärung gelesen haben.", "Confirme que ha leído la política de privacidad."],
    ["Uw bericht kon niet worden verzonden. Uw tekst staat er nog. Probeer het later opnieuw of mail naar info@scas.be.", "Your message could not be sent. Your text is still here. Please try again later or email info@scas.be.", "Votre message n’a pas pu être envoyé. Votre texte est conservé. Réessayez plus tard ou écrivez à info@scas.be.", "Ihre Nachricht konnte nicht gesendet werden. Ihr Text ist noch da. Versuchen Sie es später erneut oder schreiben Sie an info@scas.be.", "No se ha podido enviar su mensaje. Su texto sigue aquí. Inténtelo más tarde o escriba a info@scas.be."],
    ["Het verzenden duurde te lang. Misschien is uw bericht toch aangekomen. Uw tekst staat er nog; mail bij twijfel naar info@scas.be in plaats van opnieuw te verzenden.", "Sending took too long. Your message may still have arrived. Your text is still here; if in doubt, email info@scas.be instead of sending again.", "L’envoi a pris trop de temps. Votre message est peut-être tout de même arrivé. Votre texte est conservé ; en cas de doute, écrivez à info@scas.be plutôt que de renvoyer le formulaire.", "Das Senden hat zu lange gedauert. Möglicherweise ist Ihre Nachricht trotzdem angekommen. Ihr Text ist noch da; schreiben Sie im Zweifel an info@scas.be, statt erneut zu senden.", "El envío ha tardado demasiado. Es posible que su mensaje haya llegado de todos modos. Su texto sigue aquí; en caso de duda, escriba a info@scas.be en lugar de volver a enviarlo."],
    ["Contactpersoon", "Contact person", "Personne de contact", "Ansprechpartner", "Persona de contacto"],
    [`<b>Kurt Somers</b>, bestuurder`, `<b>Kurt Somers</b>, director`, `<b>Kurt Somers</b>, administrateur`, "<b>Kurt Somers</b>, Geschäftsführer", "<b>Kurt Somers</b>, administrador"],
    ["Bedrijf", "Company", "Entreprise", "Unternehmen", "Empresa"],
    [`SCAS GCV · Somers Consulting &amp; Auditing Services<br>Bergstraat 30, 2290 Vorselaar, België`, `SCAS GCV · Somers Consulting &amp; Auditing Services<br>Bergstraat 30, 2290 Vorselaar, Belgium`, `SCAS GCV · Somers Consulting &amp; Auditing Services<br>Bergstraat 30, 2290 Vorselaar, Belgique`, "SCAS GCV · Somers Consulting &amp; Auditing Services<br>Bergstraat 30, 2290 Vorselaar, Belgien", "SCAS GCV · Somers Consulting &amp; Auditing Services<br>Bergstraat 30, 2290 Vorselaar, Bélgica"],
    ["Open in Google Maps", "Open in Google Maps", "Ouvrir dans Google Maps", "In Google Maps öffnen", "Abrir en Google Maps"],
    ["Telefoon", "Phone", "Téléphone", "Telefon", "Teléfono"],
    ["Kopieer", "Copy", "Copier", "Kopieren", "Copiar"],
    ["E-mail", "Email", "E-mail", "E-Mail", "Correo electrónico"],
    ["Ondernemingsnummer", "Company number", "Numéro d’entreprise", "Unternehmensnummer", "Número de empresa"],
    [`Ondernemingsnummer<b>0636.828.853</b>`, `Company number<b>0636.828.853</b>`, `Numéro d’entreprise<b>0636.828.853</b>`, "Unternehmensnummer<b>0636.828.853</b>", "Número de empresa<b>0636.828.853</b>"],
    ["0 van 14 vragen beantwoord", "0 of 14 questions answered", "0 sur 14 questions répondues", "0 von 14 Fragen beantwortet", "0 de 14 preguntas respondidas"],
    ["Plan een kennismaking", "Schedule an introduction", "Planifier une prise de contact", "Vereinbaren Sie ein Kennenlerngespräch", "Concierte un primer contacto"],
    ["Vertel wat u wenst. Kurt denkt mee aan een pragmatische oplossing.", "Tell us what you need. Kurt thinks along about a pragmatic solution.", "Dites-nous ce que vous souhaitez. Kurt réfléchit avec vous à une solution pragmatique.", "Sagen Sie, was Sie wünschen. Kurt denkt mit und entwickelt eine pragmatische Lösung.", "Cuéntenos lo que necesita. Kurt piensa con usted en una solución práctica."],
    ["Een vrijblijvend kennismakingsgesprek, bij u ter plaatse of telefonisch.", "A no-obligation introductory conversation, on site or by phone.", "Un premier entretien sans engagement, sur site ou par téléphone.", "Ein unverbindliches Kennenlerngespräch, bei Ihnen vor Ort oder telefonisch.", "Una primera conversación sin compromiso, en sus instalaciones o por teléfono."],
    ["Privacy", "Privacy", "Vie privée", "Datenschutz", "Privacidad"],
    ["Privacyverklaring", "Privacy statement", "Déclaration de confidentialité", "Datenschutzerklärung", "Política de privacidad"],
    [`Hoe SCAS omgaat met de gegevens die u via deze website bezorgt.`, `How SCAS handles the data you provide through this website.`, `Comment SCAS traite les données que vous transmettez via ce site.`, "Wie SCAS mit den Daten umgeht, die Sie über diese Website übermitteln.", "Cómo trata SCAS los datos que nos facilita a través de esta web."],
    ["Wie is verantwoordelijk?", "Who is responsible?", "Qui est responsable ?", "Wer ist verantwortlich?", "¿Quién es el responsable?"],
    ["SCAS GCV, Bergstraat 30, 2290 Vorselaar, ondernemingsnummer 0636.828.853, e-mail info@scas.be.", "SCAS GCV, Bergstraat 30, 2290 Vorselaar, company number 0636.828.853, email info@scas.be.", "SCAS GCV, Bergstraat 30, 2290 Vorselaar, numéro d’entreprise 0636.828.853, e-mail info@scas.be.", "SCAS GCV, Bergstraat 30, 2290 Vorselaar, Unternehmensnummer 0636.828.853, E-Mail info@scas.be.", "SCAS GCV, Bergstraat 30, 2290 Vorselaar, número de empresa 0636.828.853, correo electrónico info@scas.be."],
    ["Welke gegevens?", "Which data?", "Quelles données ?", "Welche Daten?", "¿Qué datos?"],
    ["De gegevens die u via het contactformulier of per e-mail bezorgt: naam, organisatie, e-mailadres, telefoonnummer en uw bericht, eventueel met de resultaten van de zelfscan of de regelgevingswijzer die u zelf meestuurt. Bij gebruik van het contactformulier verwerkt Form.taxi ook technische gegevens; meer daarover in de volgende rubriek.", "The data you provide via the contact form or by email: name, organisation, email address, telephone number and your message, possibly with the results of the self-scan or the regulatory finder that you choose to include. When you use the contact form, Form.taxi also processes technical data; see the next section.", "Les données que vous transmettez via le formulaire de contact ou par e-mail : nom, organisation, adresse e-mail, numéro de téléphone et votre message, éventuellement accompagné des résultats de l’autoscan ou de l’outil réglementaire que vous choisissez de joindre. Lorsque vous utilisez le formulaire de contact, Form.taxi traite également des données techniques ; voir la rubrique suivante.", "Die Daten, die Sie über das Kontaktformular oder per E-Mail übermitteln: Name, Organisation, E-Mail-Adresse, Telefonnummer und Ihre Nachricht, gegebenenfalls mit den Ergebnissen des Selbstchecks oder des Regelungs-Wegweisers, die Sie selbst mitsenden. Bei Nutzung des Kontaktformulars verarbeitet Form.taxi außerdem technische Daten; mehr dazu im nächsten Abschnitt.", "Los datos que nos facilita a través del formulario de contacto o por correo electrónico: nombre, organización, correo electrónico, número de teléfono y su mensaje, en su caso con los resultados de la autoevaluación o de la guía normativa que usted decida incluir. Cuando utiliza el formulario de contacto, Form.taxi también trata datos técnicos; véase el apartado siguiente."],
    ["Gebruik van onze online formulieren", "Use of our online forms", "Utilisation de nos formulaires en ligne", "Nutzung unserer Online-Formulare", "Uso de nuestros formularios en línea"],
    ["Onze website maakt gebruik van Form.taxi (<a href=\"https://form.taxi\" target=\"_blank\" rel=\"noopener\">form.taxi</a>) voor de verwerking en verzending van contactaanvragen.", "Our website uses Form.taxi (<a href=\"https://form.taxi\" target=\"_blank\" rel=\"noopener\">form.taxi</a>) to process and send contact requests.", "Notre site utilise Form.taxi (<a href=\"https://form.taxi\" target=\"_blank\" rel=\"noopener\">form.taxi</a>) pour le traitement et l’envoi des demandes de contact.", "Unsere Website nutzt Form.taxi (<a href=\"https://form.taxi\" target=\"_blank\" rel=\"noopener\">form.taxi</a>) für die Verarbeitung und Übermittlung von Kontaktanfragen.", "Nuestra web utiliza Form.taxi (<a href=\"https://form.taxi\" target=\"_blank\" rel=\"noopener\">form.taxi</a>) para el tratamiento y el envío de las solicitudes de contacto."],
    ["Wanneer u het contactformulier verstuurt, worden de door u verstrekte gegevens via Form.taxi verwerkt en per e-mail aan SCAS bezorgd. Dit kan eveneens de resultaten van de zelfscan of de regelgevingswijzer omvatten, indien u ervoor kiest deze met SCAS te delen.", "When you send the contact form, the data you provide is processed via Form.taxi and delivered to SCAS by email. This may also include the results of the self-scan or the regulatory finder, if you choose to share them with SCAS.", "Lorsque vous envoyez le formulaire de contact, les données que vous fournissez sont traitées via Form.taxi et transmises à SCAS par e-mail. Elles peuvent également comprendre les résultats de l’autoscan ou de l’outil réglementaire, si vous choisissez de les partager avec SCAS.", "Wenn Sie das Kontaktformular senden, werden die von Ihnen angegebenen Daten über Form.taxi verarbeitet und per E-Mail an SCAS übermittelt. Dazu können auch die Ergebnisse des Selbstchecks oder des Regelungs-Wegweisers gehören, wenn Sie sich entscheiden, sie mit SCAS zu teilen.", "Cuando envía el formulario de contacto, los datos que nos facilita se tratan a través de Form.taxi y se remiten a SCAS por correo electrónico. También pueden incluir los resultados de la autoevaluación o de la guía normativa, si decide compartirlos con SCAS."],
    ["Form.taxi verwerkt daarnaast technische gegevens, waaronder uw IP-adres, browsertype, websitedomein en datum en tijdstip van toegang, onder meer voor de werking en beveiliging van het formulier.", "In addition, Form.taxi processes technical data, including your IP address, browser type, website domain and the date and time of access, among other things for the operation and security of the form.", "Form.taxi traite en outre des données techniques, dont votre adresse IP, le type de navigateur, le domaine du site ainsi que la date et l’heure d’accès, notamment pour le fonctionnement et la sécurité du formulaire.", "Darüber hinaus verarbeitet Form.taxi technische Daten, darunter Ihre IP-Adresse, den Browsertyp, die Website-Domain sowie Datum und Uhrzeit des Zugriffs, unter anderem für den Betrieb und die Sicherheit des Formulars.", "Además, Form.taxi trata datos técnicos, entre ellos su dirección IP, el tipo de navegador, el dominio del sitio web y la fecha y hora de acceso, entre otras cosas para el funcionamiento y la seguridad del formulario."],
    ["De resultaten van de zelfscan en de regelgevingswijzer worden pas naar Form.taxi verzonden wanneer u het contactformulier daadwerkelijk verstuurt.", "The results of the self-scan and the regulatory finder are only sent to Form.taxi when you actually send the contact form.", "Les résultats de l’autoscan et de l’outil réglementaire ne sont envoyés à Form.taxi que lorsque vous envoyez effectivement le formulaire de contact.", "Die Ergebnisse des Selbstchecks und des Regelungs-Wegweisers werden erst an Form.taxi gesendet, wenn Sie das Kontaktformular tatsächlich absenden.", "Los resultados de la autoevaluación y de la guía normativa solo se envían a Form.taxi cuando usted envía efectivamente el formulario de contacto."],
    ["Wij verzoeken u geen vertrouwelijke bedrijfsinformatie of bijzondere categorieën van persoonsgegevens via het formulier te versturen.", "Please do not send confidential business information or special categories of personal data via the form.", "Nous vous demandons de ne pas envoyer d’informations confidentielles de l’entreprise ni de catégories particulières de données à caractère personnel via le formulaire.", "Bitte senden Sie über das Formular keine vertraulichen Unternehmensinformationen und keine besonderen Kategorien personenbezogener Daten.", "Le rogamos que no envíe a través del formulario información empresarial confidencial ni categorías especiales de datos personales."],
    ["Meer informatie over de verwerking van gegevens door Form.taxi vindt u in de <a href=\"https://form.taxi/en/privacy\" target=\"_blank\" rel=\"noopener\">privacyverklaring van Form.taxi</a>.", "More information on how Form.taxi processes data can be found in the <a href=\"https://form.taxi/en/privacy\" target=\"_blank\" rel=\"noopener\">Form.taxi privacy policy</a>.", "Vous trouverez plus d’informations sur le traitement des données par Form.taxi dans la <a href=\"https://form.taxi/en/privacy\" target=\"_blank\" rel=\"noopener\">politique de confidentialité de Form.taxi</a>.", "Weitere Informationen zur Datenverarbeitung durch Form.taxi finden Sie in der <a href=\"https://form.taxi/en/privacy\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung von Form.taxi</a>.", "Encontrará más información sobre el tratamiento de datos por parte de Form.taxi en la <a href=\"https://form.taxi/en/privacy\" target=\"_blank\" rel=\"noopener\">política de privacidad de Form.taxi</a>."],
    ["Waarvoor?", "What for?", "Dans quel but ?", "Wofür?", "¿Para qué?"],
    ["Om uw vraag te beantwoorden, contactaanvragen op te volgen en, als u dat wenst, een samenwerking voor te bereiden.", "To answer your question, follow up contact requests and, if you wish, prepare a collaboration.", "Pour répondre à votre question, assurer le suivi des demandes de contact et, si vous le souhaitez, préparer une collaboration.", "Um Ihre Frage zu beantworten, Kontaktanfragen nachzuverfolgen und, falls Sie es wünschen, eine Zusammenarbeit vorzubereiten.", "Para responder a su consulta, hacer el seguimiento de las solicitudes de contacto y, si lo desea, preparar una colaboración."],
    ["De verwerking van persoonsgegevens voor het behandelen en opvolgen van contactaanvragen is gebaseerd op het gerechtvaardigd belang van SCAS om vragen te beantwoorden, zakelijke contacten te onderhouden en de werking en beveiliging van de online contactmogelijkheden te waarborgen, overeenkomstig artikel 6, lid 1, punt f van de Algemene Verordening Gegevensbescherming (AVG/GDPR). Bereidt SCAS op uw verzoek een samenwerking voor, dan steunt die verwerking op maatregelen die op uw verzoek worden genomen voorafgaand aan een overeenkomst (artikel 6, lid 1, punt b AVG).", "The processing of personal data for handling and following up contact requests is based on the legitimate interest of SCAS in answering questions, maintaining business contacts and ensuring the operation and security of the online contact options, in accordance with Article 6(1)(f) of the General Data Protection Regulation (GDPR). If SCAS prepares a collaboration at your request, that processing is based on measures taken at your request prior to entering into a contract (Article 6(1)(b) GDPR).", "Le traitement des données à caractère personnel pour le traitement et le suivi des demandes de contact repose sur l’intérêt légitime de SCAS à répondre aux questions, à entretenir des contacts professionnels et à garantir le fonctionnement et la sécurité des moyens de contact en ligne, conformément à l’article 6, paragraphe 1, point f, du règlement général sur la protection des données (RGPD). Si SCAS prépare une collaboration à votre demande, ce traitement repose sur des mesures prises à votre demande avant la conclusion d’un contrat (article 6, paragraphe 1, point b, du RGPD).", "Die Verarbeitung personenbezogener Daten zur Bearbeitung und Nachverfolgung von Kontaktanfragen beruht auf dem berechtigten Interesse von SCAS, Fragen zu beantworten, geschäftliche Kontakte zu pflegen sowie den Betrieb und die Sicherheit der Online-Kontaktmöglichkeiten zu gewährleisten, gemäß Artikel 6 Absatz 1 Buchstabe f der Datenschutz-Grundverordnung (DSGVO). Bereitet SCAS auf Ihre Anfrage eine Zusammenarbeit vor, beruht diese Verarbeitung auf Maßnahmen, die auf Ihre Anfrage vor Abschluss eines Vertrags erfolgen (Artikel 6 Absatz 1 Buchstabe b DSGVO).", "El tratamiento de datos personales para gestionar y hacer el seguimiento de las solicitudes de contacto se basa en el interés legítimo de SCAS en responder a consultas, mantener contactos profesionales y garantizar el funcionamiento y la seguridad de los medios de contacto en línea, de conformidad con el artículo 6, apartado 1, letra f, del Reglamento General de Protección de Datos (RGPD). Si SCAS prepara una colaboración a petición suya, dicho tratamiento se basa en la aplicación de medidas precontractuales adoptadas a petición suya (artículo 6, apartado 1, letra b, del RGPD)."],
    ["Het vakje “Ik heb de privacyverklaring gelezen” bevestigt alleen dat u deze verklaring hebt gelezen. Het is geen toestemming en niet de rechtsgrond van de verwerking.", "The box “I have read the privacy statement” only confirms that you have read this statement. It is not consent and not the legal basis for the processing.", "La case « J’ai lu la déclaration de confidentialité » confirme uniquement que vous avez lu cette déclaration. Il ne s’agit ni d’un consentement ni de la base juridique du traitement.", "Das Kästchen „Ich habe die Datenschutzerklärung gelesen“ bestätigt nur, dass Sie diese Erklärung gelesen haben. Es ist keine Einwilligung und nicht die Rechtsgrundlage der Verarbeitung.", "La casilla «He leído la política de privacidad» solo confirma que ha leído esta política. No constituye un consentimiento ni es la base jurídica del tratamiento."],
    ["Hoe lang?", "How long?", "Pendant combien de temps ?", "Wie lange?", "¿Durante cuánto tiempo?"],
    ["Ingezonden formulieren worden in het Form.taxi-archief gedurende maximaal 30 dagen bewaard.", "Submitted forms are kept in the Form.taxi archive for a maximum of 30 days.", "Les formulaires envoyés sont conservés dans l’archive de Form.taxi pendant 30 jours au maximum.", "Übermittelte Formulare werden im Form.taxi-Archiv höchstens 30 Tage lang aufbewahrt.", "Los formularios enviados se conservan en el archivo de Form.taxi durante un máximo de 30 días."],
    ["De aan SCAS bezorgde e-mails worden niet langer bewaard dan noodzakelijk voor de behandeling en opvolging van de contactaanvraag: maximaal twee jaar na het laatste contact, tenzij er een samenwerking volgt, en rekening houdend met eventuele toepasselijke contractuele en wettelijke verplichtingen.", "The emails delivered to SCAS are not kept longer than necessary to handle and follow up the contact request: at most two years after the last contact, unless a collaboration follows, and taking into account any applicable contractual and legal obligations.", "Les e-mails transmis à SCAS ne sont pas conservés plus longtemps que nécessaire pour le traitement et le suivi de la demande de contact : deux ans au maximum après le dernier contact, sauf si une collaboration s’ensuit, et compte tenu des éventuelles obligations contractuelles et légales applicables.", "Die an SCAS übermittelten E-Mails werden nicht länger aufbewahrt, als es für die Bearbeitung und Nachverfolgung der Kontaktanfrage erforderlich ist: höchstens zwei Jahre nach dem letzten Kontakt, sofern keine Zusammenarbeit folgt, und unter Berücksichtigung etwaiger geltender vertraglicher und gesetzlicher Pflichten.", "Los correos electrónicos remitidos a SCAS no se conservan más tiempo del necesario para gestionar y hacer el seguimiento de la solicitud de contacto: como máximo dos años después del último contacto, salvo que siga una colaboración, y teniendo en cuenta las obligaciones contractuales y legales aplicables."],
    ["Met wie worden ze gedeeld?", "With whom are they shared?", "Avec qui sont-elles partagées ?", "Mit wem werden sie geteilt?", "¿Con quién se comparten?"],
    ["Uw gegevens worden niet verkocht of aan derden doorgegeven voor hun eigen doeleinden. SCAS schakelt hiervoor verwerkers in: Form.taxi voor het contactformulier en Microsoft 365 voor e-mail. De website zelf wordt gehost via GitHub Pages (zie Hosting en lettertypes).", "Your data is not sold or passed on to third parties for their own purposes. SCAS uses processors for this: Form.taxi for the contact form and Microsoft 365 for email. The website itself is hosted on GitHub Pages (see Hosting and fonts).", "Vos données ne sont ni vendues ni transmises à des tiers pour leurs propres finalités. SCAS fait appel à des sous-traitants : Form.taxi pour le formulaire de contact et Microsoft 365 pour la messagerie. Le site lui-même est hébergé sur GitHub Pages (voir Hébergement et polices de caractères).", "Ihre Daten werden weder verkauft noch an Dritte für deren eigene Zwecke weitergegeben. SCAS setzt dafür Auftragsverarbeiter ein: Form.taxi für das Kontaktformular und Microsoft 365 für E-Mail. Die Website selbst wird über GitHub Pages gehostet (siehe Hosting und Schriftarten).", "Sus datos no se venden ni se ceden a terceros para sus propios fines. Para ello, SCAS recurre a encargados del tratamiento: Form.taxi para el formulario de contacto y Microsoft 365 para el correo electrónico. La propia web está alojada en GitHub Pages (véase Alojamiento y tipos de letra)."],
    ["Voor de verwerking via Form.taxi heeft SCAS een verwerkersovereenkomst afgesloten. De verwerking en opslag van ingezonden formulieren door Form.taxi vinden plaats binnen de Europese Unie. De aan SCAS bezorgde e-mails worden verwerkt binnen de Microsoft 365-omgeving van SCAS.", "SCAS has concluded a data processing agreement for the processing via Form.taxi. The processing and storage of submitted forms by Form.taxi take place within the European Union. The emails delivered to SCAS are processed within the Microsoft 365 environment of SCAS.", "SCAS a conclu un contrat de sous-traitance pour le traitement via Form.taxi. Le traitement et le stockage des formulaires envoyés par Form.taxi ont lieu au sein de l’Union européenne. Les e-mails transmis à SCAS sont traités dans l’environnement Microsoft 365 de SCAS.", "Für die Verarbeitung über Form.taxi hat SCAS einen Auftragsverarbeitungsvertrag abgeschlossen. Die Verarbeitung und Speicherung übermittelter Formulare durch Form.taxi erfolgen innerhalb der Europäischen Union. Die an SCAS übermittelten E-Mails werden in der Microsoft-365-Umgebung von SCAS verarbeitet.", "SCAS ha celebrado un contrato de encargo del tratamiento para el tratamiento a través de Form.taxi. El tratamiento y el almacenamiento de los formularios enviados por parte de Form.taxi se realizan dentro de la Unión Europea. Los correos electrónicos remitidos a SCAS se tratan en el entorno Microsoft 365 de SCAS."],
    ["Hosting en lettertypes", "Hosting and fonts", "Hébergement et polices de caractères", "Hosting und Schriftarten", "Alojamiento y tipos de letra"],
    ["Deze website wordt gehost via GitHub Pages van GitHub, Inc. (Verenigde Staten). Bij elk bezoek registreert en bewaart GitHub uw IP-adres voor beveiligingsdoeleinden, ook als u niet bij GitHub bent aangemeld. SCAS steunt hiervoor op haar gerechtvaardigd belang bij een veilige en betrouwbare website (artikel 6, lid 1, punt f AVG). Meer informatie vindt u in de <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">privacyverklaring van GitHub</a>.", "This website is hosted on GitHub Pages by GitHub, Inc. (United States). On every visit, GitHub logs and stores your IP address for security purposes, even if you are not signed in to GitHub. SCAS relies on its legitimate interest in a secure and reliable website for this (Article 6(1)(f) GDPR). More information can be found in the <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">GitHub privacy statement</a>.", "Ce site est hébergé sur GitHub Pages de GitHub, Inc. (États-Unis). À chaque visite, GitHub enregistre et conserve votre adresse IP à des fins de sécurité, même si vous n’êtes pas connecté à GitHub. SCAS se fonde à cet égard sur son intérêt légitime à disposer d’un site sûr et fiable (article 6, paragraphe 1, point f, du RGPD). Vous trouverez plus d’informations dans la <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">déclaration de confidentialité de GitHub</a>.", "Diese Website wird über GitHub Pages von GitHub, Inc. (Vereinigte Staaten) gehostet. Bei jedem Besuch protokolliert und speichert GitHub Ihre IP-Adresse zu Sicherheitszwecken, auch wenn Sie nicht bei GitHub angemeldet sind. SCAS stützt sich dabei auf ihr berechtigtes Interesse an einer sicheren und zuverlässigen Website (Artikel 6 Absatz 1 Buchstabe f DSGVO). Weitere Informationen finden Sie in der <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung von GitHub</a>.", "Esta web está alojada en GitHub Pages, de GitHub, Inc. (Estados Unidos). En cada visita, GitHub registra y conserva su dirección IP con fines de seguridad, aunque no haya iniciado sesión en GitHub. SCAS se basa para ello en su interés legítimo en disponer de una web segura y fiable (artículo 6, apartado 1, letra f, del RGPD). Encontrará más información en la <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">declaración de privacidad de GitHub</a>."],
    ["De lettertypes van deze website staan op de website zelf. Bij het laden van een pagina worden geen lettertypes, scripts of andere bestanden van andere partijen opgehaald. Form.taxi wordt pas gecontacteerd wanneer u het contactformulier verstuurt.", "The fonts of this website are hosted on the website itself. When a page loads, no fonts, scripts or other files are retrieved from other parties. Form.taxi is only contacted when you send the contact form.", "Les polices de caractères de ce site sont hébergées sur le site lui-même. Lors du chargement d’une page, aucune police, aucun script ni aucun autre fichier n’est récupéré auprès d’autres parties. Form.taxi n’est contacté que lorsque vous envoyez le formulaire de contact.", "Die Schriftarten dieser Website liegen auf der Website selbst. Beim Laden einer Seite werden keine Schriftarten, Skripte oder anderen Dateien von anderen Anbietern abgerufen. Form.taxi wird erst kontaktiert, wenn Sie das Kontaktformular absenden.", "Los tipos de letra de esta web están alojados en la propia web. Al cargar una página no se obtienen tipos de letra, scripts ni otros archivos de otros proveedores. Solo se contacta con Form.taxi cuando usted envía el formulario de contacto."],
    ["Cookies", "Cookies", "Cookies", "Cookies", "Cookies"],
    ["Deze website plaatst geen tracking- of advertentiecookies. Bezoekersstatistieken worden, als ze gebruikt worden, zonder cookies en geanonimiseerd verzameld. De website onthoudt uw taalkeuze in de lokale opslag van uw browser. Bij het versturen van het contactformulier wordt de actuele taal ook aan Form.taxi doorgegeven.", "This website places no tracking or advertising cookies. Visitor statistics, if used, are collected without cookies and anonymised. The website remembers your language choice in your browser’s local storage. When you submit the contact form, the current language is also sent to Form.taxi.", "Ce site ne place aucun cookie de suivi ni publicitaire. Les statistiques de fréquentation, lorsqu’elles sont utilisées, sont collectées sans cookies et de manière anonymisée. Le site mémorise votre choix de langue dans le stockage local de votre navigateur. Lors de l’envoi du formulaire de contact, la langue actuelle est également transmise à Form.taxi.", "Diese Website setzt keine Tracking- oder Werbe-Cookies. Besucherstatistiken werden, sofern sie verwendet werden, ohne Cookies und anonymisiert erhoben. Die Website speichert Ihre Sprachwahl im lokalen Speicher Ihres Browsers. Beim Absenden des Kontaktformulars wird die aktuelle Sprache auch an Form.taxi übermittelt.", "Esta web no instala cookies de seguimiento ni de publicidad. Las estadísticas de visitas, si se utilizan, se recogen sin cookies y de forma anonimizada. La web recuerda su elección de idioma en el almacenamiento local de su navegador. Al enviar el formulario de contacto, el idioma actual también se transmite a Form.taxi."],
    ["Uw rechten", "Your rights", "Vos droits", "Ihre Rechte", "Sus derechos"],
    ["U hebt recht op inzage, verbetering, wissing, beperking, bezwaar en overdraagbaarheid. Stuur hiervoor een e-mail naar info@scas.be of een brief. U kunt ook een klacht indienen bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel.", "You have the right to access, rectification, erasure, restriction, objection and data portability. To exercise these rights, send an email to info@scas.be or a letter. You can also lodge a complaint with the Data Protection Authority, Drukpersstraat 35, 1000 Brussels.", "Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité. Pour l’exercer, envoyez un e-mail à info@scas.be ou un courrier. Vous pouvez également introduire une réclamation auprès de l’Autorité de protection des données, Drukpersstraat 35, 1000 Bruxelles.", "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Datenübertragbarkeit. Senden Sie dafür eine E-Mail an info@scas.be oder einen Brief. Sie können auch eine Beschwerde bei der Datenschutzbehörde einreichen, Drukpersstraat 35, 1000 Brüssel.", "Tiene derecho de acceso, rectificación, supresión, limitación, oposición y portabilidad. Para ello, envíe un correo electrónico a info@scas.be o una carta. También puede presentar una reclamación ante la Autoridad de Protección de Datos, Drukpersstraat 35, 1000 Bruselas."],
    ["U kunt in het bijzonder op elk moment bezwaar maken tegen de verwerking van uw gegevens op basis van gerechtvaardigd belang.", "In particular, you may object at any time to the processing of your data based on legitimate interest.", "Vous pouvez en particulier vous opposer à tout moment au traitement de vos données fondé sur l’intérêt légitime.", "Insbesondere können Sie der Verarbeitung Ihrer Daten auf Grundlage des berechtigten Interesses jederzeit widersprechen.", "En particular, puede oponerse en cualquier momento al tratamiento de sus datos basado en el interés legítimo."],
    ["Alle rechten voorbehouden", "All rights reserved", "Tous droits réservés", "Alle Rechte vorbehalten", "Todos los derechos reservados"],
    ["Deze website gebruikt geen tracking cookies", "This website uses no tracking cookies", "Ce site n’utilise aucun cookie de suivi", "Diese Website verwendet keine Tracking-Cookies", "Esta web no utiliza cookies de seguimiento"],
    ["Risk &amp; Compliance", "Risk &amp; Compliance", "Risk &amp; Compliance", "Risk &amp; Compliance", "Riesgo y cumplimiento"],
    ["Informatieveiligheid &amp; privacy", "Information security &amp; privacy", "Sécurité de l’information &amp; vie privée", "Informationssicherheit &amp; Datenschutz", "Seguridad de la información y privacidad"],
    ["Informatieveiligheid &amp; Privacy", "Information security &amp; Privacy", "Sécurité de l’information &amp; Privacy", "Informationssicherheit &amp; Datenschutz", "Seguridad de la información y privacidad"],
    ["EHS &amp; Preventie", "EHS &amp; Prevention", "EHS &amp; Prévention", "EHS &amp; Prävention", "EHS y prevención"],
    ["Interim Management", "Interim Management", "Management intérimaire", "Interim-Management", "Gestión interina"],
    ["Over", "About", "À propos", "Über", "Sobre"],
    ["Over SCAS", "About SCAS", "À propos de SCAS", "Über SCAS", "Sobre SCAS"],
    ["SCAS implementeert en auditeert geïntegreerde managementsystemen: ISO 9001, 14001, 27001, 45001 en 50001. Pragmatisch, op maat en met auditervaring sinds 2010.", "SCAS implements and audits integrated management systems: ISO 9001, 14001, 27001, 45001 and 50001. Pragmatic, tailored and with audit experience since 2010.", "SCAS met en place et audite des systèmes de management intégrés : ISO 9001, 14001, 27001, 45001 et 50001. Pragmatique, sur mesure et avec une expérience d’audit depuis 2010.", "SCAS implementiert und auditiert integrierte Managementsysteme: ISO 9001, 14001, 27001, 45001 und 50001. Pragmatisch, maßgeschneidert und mit Auditerfahrung seit 2010.", "SCAS implanta y audita sistemas de gestión integrados: ISO 9001, 14001, 27001, 45001 y 50001. Pragmático, a medida y con experiencia en auditoría desde 2010."],
    ["ISO 19011 · ISO-managementsystemen · FSMA · FAGG · FAVV · GDP", "ISO 19011 · ISO management systems · FSMA · FAGG · FAVV · GDP", "ISO 19011 · systèmes de management ISO · FSMA · FAGG · FAVV · GDP", "ISO 19011 · ISO-Managementsysteme · FSMA · FAGG · FAVV · GDP", "ISO 19011 · sistemas de gestión ISO · FSMA · FAGG · FAVV · GDP"],
    ["ISO 45001 · VCA** · EHS Compliance · Welzijn op het werk", "ISO 45001 · VCA** · EHS Compliance · Wellbeing at work", "ISO 45001 · VCA** · EHS Compliance · Bien-être au travail", "ISO 45001 · VCA** · EHS-Compliance · Wohlbefinden am Arbeitsplatz", "ISO 45001 · VCA** · cumplimiento EHS · bienestar en el trabajo"],
    ["Welzijnswet · VCA** · NIS2 · DORA · GDPR · GDP · FSMA · ISAE 3402 · ISO 31000", "Wellbeing Act · VCA** · NIS2 · DORA · GDPR · GDP · FSMA · ISAE 3402 · ISO 31000", "Loi bien-être · VCA** · NIS2 · DORA · GDPR · GDP · FSMA · ISAE 3402 · ISO 31000", "Welzijnswet · VCA** · NIS2 · DORA · DSGVO · GDP · FSMA · ISAE 3402 · ISO 31000", "Welzijnswet · VCA** · NIS2 · DORA · RGPD · GDP · FSMA · ISAE 3402 · ISO 31000"],
    ["Home", "Home", "Accueil", "Startseite", "Inicio"],
    ["VCA** en ISO 45001", "VCA** and ISO 45001", "VCA** et ISO 45001", "VCA** und ISO 45001", "VCA** e ISO 45001"],
    ["GDP, FAGG en FAVV", "GDP, FAGG and FAVV", "GDP, FAGG et FAVV", "GDP, FAGG und FAVV", "GDP, FAGG y FAVV"],
    ["ISO 31000 en ISO 22301", "ISO 31000 and ISO 22301", "ISO 31000 et ISO 22301", "ISO 31000 und ISO 22301", "ISO 31000 e ISO 22301"],
    ["Het verhaal", "The story", "Son parcours", "Die Geschichte", "La historia"],
  ];
  const VERTALING = new Map(VERTALINGEN.map(([nl, ...talen]) => [nl, talen]));
  const TALEN = ['nl', 'en', 'fr', 'de', 'es'];
  const TAAL_KOLOM = { en: 0, fr: 1, de: 2, es: 3 }; // plaats van de vertaling in een regel van VERTALINGEN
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
    return (talen && talen[TAAL_KOLOM[LANG]]) || null;
  }
  function vertaal(nl, ...args) {
    const v = vertaling(ontdoen(nl));
    const tekst = v ?? nl;
    return args.length ? tekst.replace(/\{(\d+)\}/g, (m, i) => (i < args.length ? args[i] : m)) : tekst;
  }

  /* ---------------------------------------------------------- vaste teksten van de pagina verzamelen */
  const INLINE = new Set(['A', 'ABBR', 'B', 'BDI', 'BR', 'CITE', 'CODE', 'EM', 'I', 'KBD', 'MARK', 'Q', 'S', 'SMALL', 'SPAN', 'STRONG', 'SUB', 'SUP', 'TIME', 'TSPAN', 'U']);
  const OVERSLAAN = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'TEXTAREA', 'TITLE']); // TITLE: de paginatitel zet zetTitel() per route en taal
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
    zetTitel();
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
    toonFormulier();                                       // ook na een eerdere verzending: formulier weer zichtbaar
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

  /* ---------------------------------------------------------- contactformulier (Form.taxi) */
  // Verzending via het publieke Form.taxi-endpoint (geen sleutel of token nodig).
  // Alleen op de productiehosts wordt echt verzonden; overal elders (lokaal, Claude-preview,
  // github.io) blijft het bij een duidelijke simulatiemelding. Zonder werkend JavaScript blijft
  // de verzendknop uitgeschakeld en heeft het formulier geen action: er gaat dan niets weg.
  const form = $('#contact-form');
  const success = $('#form-success');
  const verzendKnop = $('#c-submit');
  const formStatus = $('#form-status');
  const ENDPOINT = 'https://form.taxi/s/w0he0fi0';
  const LIVE_HOSTS = ['scas.be', 'www.scas.be'];
  const LIVE = LIVE_HOSTS.includes(location.hostname);
  const MAX_TEKENS = 10000;                                // Form.taxi: maximaal 10.000 tekens per veld
  const TIMEOUT_MS = 20000;
  const ONDERWERP_NL = {                                   // onderwerp altijd in het Nederlands in de mail aan Kurt
    implementatie: 'Implementatie van een managementsysteem', audit: 'Audit', interim: 'Interim management',
    ehs: 'EHS en preventie', info: 'Informatieveiligheid en privacy', pensioen: 'Pensioenfonds',
    risk: 'Risk & compliance', zelfscan: 'Resultaat van de zelfscan', andere: 'Iets anders'
  };
  const VERPLICHT = [$('#c-name'), $('#c-email'), $('#c-message'), $('#c-consent')];
  let bezig = false;
  let melding = null;                                      // { sleutel, soort, args }: zo kan een taalwissel de melding vertalen
  function toonStatus(sleutel, soort = '', ...args) {
    melding = sleutel ? { sleutel, soort, args } : null;
    formStatus.textContent = sleutel ? vertaal(sleutel, ...args) : '';
    formStatus.className = 'form-status' + (soort ? ' is-' + soort : '');
  }
  function zetValidatie() {                                // meldingen in de taal van de website, niet van de browser
    VERPLICHT.forEach(el => {
      el.setCustomValidity('');
      if (el.type === 'checkbox') {
        if (!el.checked) el.setCustomValidity(vertaal('Bevestig dat u de privacyverklaring hebt gelezen.'));
      } else if (!el.value.trim()) {
        el.setCustomValidity(vertaal('Vul dit veld in.'));
      } else if (el.validity.typeMismatch) {
        el.setCustomValidity(vertaal('Vul een geldig e-mailadres in.'));
      }
    });
  }
  VERPLICHT.forEach(el => el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => el.setCustomValidity('')));
  const verzendLengte = tekst => tekst.replace(/\r?\n/g, '\r\n').length; // regeleinden gaan als CRLF over de lijn
  $('#form-preview').hidden = LIVE;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (bezig) return;                                     // dubbelklik of Enter tijdens het verzenden
    toonStatus(null);
    zetValidatie();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const lengte = verzendLengte($('#c-message').value);
    if (lengte > MAX_TEKENS) {
      toonStatus('Uw vraag is te lang ({0} tekens; maximaal 10.000). Kort de tekst in. Er wordt niets automatisch ingekort.', 'fout', lengte);
      $('#c-message').focus();
      return;
    }
    if (!LIVE) {
      toonStatus('Simulatie: in deze voorbeeldweergave is niets verstuurd. Gebruik het formulier op www.scas.be of mail naar info@scas.be.', 'info');
      return;
    }
    const data = new FormData(form);
    data.set('topic', ONDERWERP_NL[$('#c-subject').value] || $('#c-subject').value);
    data.set('_lang', LANG);
    data.set('_replyto', $('#c-email').value.trim());      // antwoorden vanuit Outlook gaat naar de bezoeker
    bezig = true;
    verzendKnop.disabled = true;
    toonStatus('Bezig met verzenden…');
    const stop = new AbortController();
    const wekker = setTimeout(() => stop.abort(), TIMEOUT_MS);
    let uitkomst = 'fout';
    try {
      const antwoord = await fetch(ENDPOINT, {
        method: 'POST', body: data, headers: { Accept: 'application/json' }, credentials: 'omit', signal: stop.signal
      });
      let json = null;
      try { json = await antwoord.json(); } catch (err) { json = null; } // geen of ongeldige JSON = geen succes
      if (antwoord.status === 200 && json && json.success === true) uitkomst = 'ok';
    } catch (err) {
      uitkomst = err && err.name === 'AbortError' ? 'onzeker' : 'fout';
    } finally {
      clearTimeout(wekker);
      bezig = false;
      verzendKnop.disabled = false;
    }
    if (uitkomst === 'ok') {
      form.reset();                                        // pas leegmaken na een bevestiging van Form.taxi
      toonStatus(null);
      form.hidden = true;
      success.hidden = false;
      success.focus();
    } else if (uitkomst === 'onzeker') {
      toonStatus('Het verzenden duurde te lang. Misschien is uw bericht toch aangekomen. Uw tekst staat er nog; mail bij twijfel naar info@scas.be in plaats van opnieuw te verzenden.', 'fout');
    } else {
      toonStatus('Uw bericht kon niet worden verzonden. Uw tekst staat er nog. Probeer het later opnieuw of mail naar info@scas.be.', 'fout');
    }
  });
  $('#form-again').addEventListener('click', () => {
    form.reset();
    toonStatus(null);
    success.hidden = true;
    form.hidden = false;
    $('#c-name').focus();
  });
  // Na een geslaagde verzending staat het bedankpaneel in de plaats van het formulier. Wie daarna een resultaat
  // van de zelfscan of de regelgevingswijzer wil bespreken, krijgt het formulier terug, zonder het leeg te maken:
  // de overgenomen tekst blijft staan.
  function toonFormulier() {
    if (!form.hidden) return;
    toonStatus(null);
    success.hidden = true;
    form.hidden = false;
  }
  verzendKnop.disabled = false;                            // pas nu is de verzendlogica gekoppeld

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
    toonFormulier();                                       // ook na een eerdere verzending: formulier weer zichtbaar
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

  /* ---------------------------------------------------------- taalafhankelijke afbeeldingen */
  // Infographics met tekst bestaan per taal: img/<naam>-<taal>.png. Alle afbeeldingen, ook die op
  // verborgen pagina's, krijgen bij het laden en bij elke taalwissel de juiste bron en maten, zodat
  // een pagina die later wordt geopend meteen de juiste taal toont. loading="lazy" blijft staan:
  // de browser haalt alleen de variant van de getoonde taal op, en pas wanneer ze in beeld komt.
  const TAALBEELD_MATEN = {
    'ehs': { nl: [1767, 890], en: [1767, 890], fr: [1767, 890], de: [1767, 890], es: [1767, 890] },
    'informatieveiligheid-kaders': { nl: [1731, 909], en: [1731, 909], fr: [1730, 909], de: [1731, 909], es: [1731, 909] },
    'interim-aanpak': { nl: [2048, 684], en: [2048, 684], fr: [2048, 684], de: [2048, 684], es: [2048, 684] },
    'pensioen-functies': { nl: [1774, 887], en: [1774, 887], fr: [1774, 887], de: [1774, 887], es: [1774, 887] },
    'pensioen-waarom': { nl: [2048, 682], en: [2048, 682], fr: [2048, 682], de: [2048, 682], es: [2048, 682] },
  };
  function zetTaalBeelden() {
    $$('img[data-taalbeeld]').forEach(img => {
      const naam = img.dataset.taalbeeld;
      const maten = TAALBEELD_MATEN[naam];
      if (!maten) return;
      const taal = maten[LANG] ? LANG : 'nl';
      const bron = `img/${naam}-${taal}.png`;
      if (img.getAttribute('src') === bron) return;
      img.setAttribute('width', maten[taal][0]);
      img.setAttribute('height', maten[taal][1]);
      img.setAttribute('src', bron);
    });
  }

  /* ---------------------------------------------------------- paginatitel per route en taal */
  // Kolommen: nl, en, fr, de, es (zelfde volgorde als TALEN). Onbekende of lege hash = home.
  const PAGINATITELS = {
    home: ["Home", "Home", "Accueil", "Startseite", "Inicio"],
    diensten: ["Diensten", "Services", "Services", "Leistungen", "Servicios"],
    managementsystemen: ["Managementsystemen", "Management systems", "Systèmes de management", "Managementsysteme", "Sistemas de gestión"],
    audits: ["Audits", "Audits", "Audits", "Audits", "Auditorías"],
    interim: ["Interim management", "Interim management", "Management intérimaire", "Interim-Management", "Gestión interina"],
    ehs: ["EHS & preventie", "EHS & prevention", "EHS & prévention", "EHS & Prävention", "EHS y prevención"],
    informatieveiligheid: ["Informatieveiligheid & privacy", "Information security & privacy", "Sécurité de l’information & vie privée", "Informationssicherheit & Datenschutz", "Seguridad de la información y privacidad"],
    pensioenfondsen: ["Pensioenfondsen", "Pension funds", "Fonds de pension", "Pensionsfonds", "Fondos de pensiones"],
    'risk-compliance': ["Risk & Compliance", "Risk & Compliance", "Risk & Compliance", "Risk & Compliance", "Riesgo y cumplimiento"],
    werkwijze: ["Werkwijze", "Approach", "Méthode", "Vorgehensweise", "Metodología"],
    over: ["Over Kurt", "About Kurt", "À propos de Kurt", "Über Kurt", "Sobre Kurt"],
    zelfscan: ["Zelfscan", "Self-scan", "Autoscan", "Selbstcheck", "Autoevaluación"],
    contact: ["Contact", "Contact", "Contact", "Kontakt", "Contacto"],
    privacy: ["Privacyverklaring", "Privacy statement", "Déclaration de confidentialité", "Datenschutzerklärung", "Política de privacidad"],
  };
  function zetTitel() {
    const namen = PAGINATITELS[currentRoute()] || PAGINATITELS.home;
    document.title = 'SCAS – ' + namen[TALEN.indexOf(LANG)];
  }

  /* ---------------------------------------------------------- taalkeuze (rechts bovenaan) */
  const taalKeuze = $('#lang-select');
  function zetTaal(taal) {
    LANG = TALEN.includes(taal) ? taal : 'nl';
    try { localStorage.setItem('scas-taal', LANG); } catch (err) { /* niet opgeslagen */ }
    document.documentElement.lang = LANG;
    taalKeuze.value = LANG;
    pasVasteTekstAan();
    zetTaalBeelden();
    zetTitel();
    renderTekst();
    bouwRisico();
    zetTabelLabels();
    updateWijzer();
    update();
    drawVisibleRadars();
    if (melding) toonStatus(melding.sleutel, melding.soort, ...melding.args);
  }
  taalKeuze.addEventListener('change', () => zetTaal(taalKeuze.value));
  zetTaal(LANG);

  render();
})();
