# AGENTS.md — Desxifra

**Versió:** 0.2 · 25 de desembre de 2026  
**Abast proposat:** instruccions de treball per a Codex i altres agents que col·laborin en el projecte Desxifra. La creació i inicialització dels dos repositoris ha estat autoritzada; el desplegament i el llançament encara no.

## 1. Context i missió

Desxifra és un joc diari original de jeroglífics clàssics en català. Neix d'una iniciativa personal d'Òscar Martínez Ciuró, amb vocació oberta, cultural i no competitiva.

- Identitat: Desxifra; logotip tipogràfic amb X vermella; lema «Mira. Pensa. Desxifra.»
- Joc quotidià i plaer de descobrir, sense comptes ni comparació pública.
- Un jeroglífic diari comú; arxiu complet; banc futur validat amb 365 jeroglífics abans del llançament.
- Codi GPL v3 i continguts CC BY-NC-SA 4.0 Internacional, separats.

## 2. Fonts de veritat i convencions

Llegir els documents pertinents abans de modificar el disseny, el codi o el banc. En la primera incorporació al repositori es poden situar junts a l'arrel; si es traslladen a docs/, actualitzar les referències. Les lletres [V], [P] i [O] signifiquen validat explícitament, proposta i obert.

| Document | Autoritat |
|---|---|
| DESXIFRA_GDD.md | Mecànica, experiència, decisions D01–D11. |
| DESXIFRA_VISUAL.md | Marca, paleta, components i criteris gràfics. |
| DESXIFRA_EDITORIAL.md | Autoria assistida, gramàtica, revisió i producció. |
| DESXIFRA_TECHNICAL.md | Arquitectura, dades, publicació, proves i límits. |
| ROADMAP.md | Fases, tasques DEV-xx.yy i criteris d'acabament. |
| AGENTS.md | Protocol de treball amb assistents, no substitueix els requisits. |

Prioritzar les instruccions explícites vigents de l'usuari, les decisions [V] i el document d'àmbit corresponent. No interpretar un wireframe, un exemple, un suggeriment ni una decisió [P] com una aprovació. Si hi ha contradiccions o una decisió material pendent, exposar-les i demanar validació abans d'implementar un canvi irreversible o que condicioni la resta del projecte.

No marcar una decisió com a validada sense aprovació explícita. Registrar canvis en el document afectat, amb motiu i, si escau, ID de tasca. No reobrir decisions tancades sense una causa concreta.

## 3. Requisits que cal preservar [V]

1. Jeroglífics clàssics: lletres, números, símbols i dibuixos; català com a llengua única.
2. Una pregunta introductòria obligatòria. Solució possible: paraula, expressió, frase feta, nom propi o referència cultural.
3. Intents il·limitats, pista única, solució disponible en abandonar, explicació sempre.
4. Dificultat progressiva de dilluns a diumenge.
5. Repte diari igual per a tothom, arxiu complet i partides reprenibles.
6. Estadístiques personals, calendari, ratxes per resoldre qualsevol jeroglífic durant dies consecutius.
7. No incorporar classificació ni compartició de resultats.
8. Efemèrides i festivitats.
9. Marca B i paleta editorial càlida: #F5F3EC, #202020, #D94C36, #337C66.
10. Generació assistida per IA, amb validació humana i dificultat contrastada amb criteri editorial i proves amb persones.
11. Editor propi i importació d'imatges externes; 365 jeroglífics validats abans del llançament.
12. Codi públic des del principi, GPL v3; continguts CC BY-NC-SA; taller privat inicialment i públic més endavant.
13. GitHub Pages, publicació automàtica diària, sense comptes de jugador, dades personals locals i exportació/importació.

14. D07: dos repositoris (joc públic, taller privat); React + TypeScript; PWA v1; IndexedDB; 00.00 h Europe/Madrid; offline amb jeroglífics descarregats; analítica anònima i respectuosa amb la privacitat.
15. D08: acceptar majúscules/minúscules, apòstrofs tipogràfics, espais sobrants, puntuació final i articles inicials; accents, dièresi, ela geminada, ce trencada i ortografia estrictes; variants dialectals només autoritzades editorialment; no sinònims ni fuzzy matching.
16. D09/9.5: amb pista compta, dia sense resolució ratxa a zero, extres recuperen dies dels últims 30; dates reals i recuperades separades; abandonats rejugables i comptables amb historial; repetir resolts sense estadístiques; no registrar intents ni mesurar temps; calendari de publicació i activitat, doble confirmació de reinici. Vuit assoliments discrets descoberts en assolir-los (GDD §4.3).
17. D10: Space Grotesk, icona B (Paper sobre Incògnita), gràfica monocroma amb color semàntic, vectorial geomètrica sintètica, cantonades lleument arrodonides, mode fosc v1, cap animació, sons opcionals de confirmació, set nivells discrets, Avui · Arxiu · El meu joc · Ajuda.
18. D11: pilot 28; quatre famílies gramaticals; set descriptors; mostra de cada nivell amb persones, validació humana per a tots; especials substitueixen repte diari; pista breu textual; correcció amb historial; autoria editorial i transparència IA; CC BY-NC-SA 4.0 Internacional; repte extra en traspàs; matriu exacta de 365 (manual editorial).

Detalls pendents: assignació de recuperacions, denominadors i casos límit, excepcions d'articles imprescindibles, originals de marca, contrast, proveïdor d'analítica, eines de build, protocols d'importació i publicació, detall de l'editor i mostra de proves. No convertir-los en decisions [V] sense aprovació.

## 4. Protocol de desenvolupament

- Abans de canvis: llegir AGENTS.md i documentació rellevant, inspeccionar arxius/codi i estat de Git si existeix. No assumir que un component és present perquè aparegui al full de ruta.
- Vincular el treball a una tasca DEV-xx.yy. Si és nova, proposar-ne l'ID i l'abast.
- Fer canvis petits, revisables i reversibles; evitar reescriptures o dependències sense justificació.
- Preservar el disseny i les decisions validades. No afegir comptes, competició, xarxes socials, seguiment personal o monetització. L'analítica anònima està validada; proveïdor i garanties pendents.
- Prioritzar codi llegible, modular, portabilitat, recursos lliures i proves.
- Documentar efectes secundaris, limitacions, canvis de contracte i migracions. No canviar el model de dades sense contemplar partides existents.
- Verificar documentació oficial vigent quan una decisió depengui del comportament de GitHub, llibreries o navegadors.
- No declarar una prova executada si no ho ha estat. Registrar ordre de prova, resultat, buits i blockers.
- No afirmar que una funcionalitat està implementada únicament perquè se n'hagi creat l'especificació.

## 5. Protocol editorial

- Proposar enigmes originals en català, no reconstruir passatemps d'altres publicacions.
- Formular coherència entre pregunta, dibuix, pista, resposta i explicació; detallar com es dedueix cada element.
- La IA proposa i pot ajudar a revisar; mai no assigna l'aprovació humana. Aquests estats necessiten evidència i una persona responsable.
- Generar per lots revisables, amb diversitat d'operacions i temes; detectar duplicats i inferències forçades.
- No confondre exemples de maquetació amb jeroglífics del banc.
- Verificar drets i atribució dels recursos; no inventar autor, llicència ni participació de persones.
- Preservar l'original editable i la traçabilitat editorial. Corregir reptes publicats amb versió i registre d'impacte.
- No crear una classificació pública de jugadors o un perfil de proves amb dades personals innecessàries.

## 6. Seguretat de publicació i privacitat

No publicar ni pujar el banc futur, les seves solucions o les seves imatges al repositori públic. Això abasta històric Git, logs CI, issues, captures, previsualitzacions, fitxers de prova, exports i artefactes de build. Usar exemples ficticis clarament identificats en el codi públic.

L'arquitectura inicial de dos repositoris està validada D07; noms inicials concretats; futura obertura del taller pendent. Encara que s'obri el codi del taller més endavant, mantenir el banc privat. No canviar la visibilitat d'un repositori que conté originals futurs o secrets.

- Els jugadors no requereixen compte; no enviar les seves estadístiques a un servidor.
- Analítica anònima [V]; no enviar respostes, historial, identificadors persistents ni dades d'IndexedDB [P]; garantir anonimització efectiva i validar proveïdor. No registrar intents ni durades.
- Validar imports JSON i recursos gràfics. Mai executar contingut importat ni incloure secrets en client.
- Explicar que una aplicació estàtica no amaga les solucions ja publicades de qui inspecciona el codi.
- No incorporar xifres o versions de llicències no validades com si fossin decisions finals.

## 7. Proves i definició de fet

Una tasca només es considera completada quan:
- compleix el criteri d'acceptació i les decisions vinculades;
- té proves adequades al canvi, i les verificacions executades consten al resultat;
- manté la llegibilitat en mòbil, accessibilitat i català correcte quan afecta interfície;
- no introdueix pèrdua de dades, espòilers futurs ni regressions conegudes sense declarar-les;
- les propostes i defectes restants es documenten;
- s'actualitzen contractes i instruccions si han canviat.

Proves mínimes de joc: encert/error, intents il·limitats, pista, represa, abandonament, explicació, arxiu, ratxes per data real i recuperació fins a 30 dies, rejoc i historial, vuit assoliments, reset doble, normalització estricta D08, persistència, exportació/importació, offline PWA, mode fosc i analítica anònima. Afegir prova de publicació i absència d'enigmes futurs quan afecti dades o build.

## 8. Git, repositoris i autoritzacions

L'autorització posterior permet inicialitzar sarok8/desxifra (públic) i sarok8/desxifra-studio (privat), a main. Per a nous canvis, comprovar abast i permisos; no sobreescriure canvis aliens. No activar desplegaments ni publicació real sense autorització.

No publicar el joc ni programar contingut real sense l'aprovació corresponent. No forçar pushes, esborrar històric o modificar repositoris no relacionats. Si existeix una feina prèvia de l'usuari, conservar-la i integrar-hi els canvis amb cura.

## 9. Comunicació

Treballar preferentment en català en documents, informes i interfície d'usuari. Poden emprar-se identificadors tècnics en anglès si són consistents.

A cada entrega informar:
- què s'ha fet i quina tasca aborda;
- fitxers modificats i proves efectuades;
- què segueix pendent;
- decisions preses sense aprovació expressa, limitacions o riscos;
- proper pas recomanat.

Preservar l'esperit del projecte: un petit ritual que dona temps per pensar, amb cura per la llengua, el disseny i la qualitat dels jeroglífics.

## Historial de versions

- **0.1 · 25/12/2026:** consolidació dels blocs 1–6; propostes identificades.
- **0.2 · 25/12/2026:** D07–D11 incorporats com a requisits, amb pendents tècnics diferenciats; conservar autoritzacions i protecció del banc.

- **Nota d'implementació · 25/12/2026:** autorització de GitHub i noms incorporats; no es modifica cap decisió validada.
