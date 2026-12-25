# Desxifra — Document mestre de disseny del joc (GDD)

**Versió:** 0.2 · 25 de desembre de 2026  
**Estat:** blocs 1–11 validats; detalls d'implementació identificats.
**Responsable del projecte:** Òscar Martínez Ciuró.

> Mira. Pensa. Desxifra.

## 1. Propòsit

Desxifra és un joc diari de jeroglífics clàssics en català. Neix com un petit ritual quotidià, obert a qualsevol persona que vulgui jugar. El valor principal és el plaer de mirar, pensar, descobrir i tornar-hi, amb una experiència de joc personal i sense competició.

El projecte combina llengua, cultura, disseny gràfic i tecnologia oberta. El llançament públic requerirà una reserva de **365 jeroglífics originals validats**.

### Convenció documental

- **[V] Validat:** decisió explícita de l'usuari al fil.
- **[P] Proposta:** criteri suggerit al fil o en aquesta consolidació; no s'ha de tractar com a requisit tancat.
- **[O] Obert:** decisió encara no presa.
- Els identificadors D01–D11 agrupen les decisions dels onze blocs. Els canvis s'han de registrar amb la seva justificació i validació. Aquest document no acredita que el joc estigui implementat.

## 2. Naturalesa dels jeroglífics — D01 [V]

| ID | Decisió |
|---|---|
| D01.1 | Jeroglífics clàssics construïts amb lletres, números, símbols i dibuixos. |
| D01.2 | Joc i continguts exclusivament en català. |
| D01.3 | Solucions: paraules, expressions, frases fetes, noms propis i referències culturals. |
| D01.4 | Tots els jeroglífics tenen una pregunta introductòria obligatòria. |

La tipologia és clàssica: les operacions de posició, repetició, lectura o fonètica són recursos interns de construcció, no categories de joc addicionals. Una pregunta vincula la composició a una resposta deduïble. La cultura popular, la llengua, la literatura, les arts, la història, la ciència o la geografia poden aportar varietat.

**[P]** Públic general, sense assumir coneixements especialitzats excepte si la pregunta i la dificultat els contextualitzen. No cal limitar-se a referències catalanes, però cal que es puguin interpretar en català.

## 3. Mecànica — D02 [V]

| ID | Decisió |
|---|---|
| D02.1 | Intents il·limitats. |
| D02.2 | Una única pista per jeroglífic. |
| D02.3 | Dificultat progressiva de dilluns a diumenge. |
| D02.4 | En abandonar, es mostra la solució. |
| D02.5 | Estadístiques personals, sense classificació competitiva. |

### 3.1. Flux de partida

1. Es presenta la pregunta i el jeroglífic.
2. La persona escriu la resposta i la comprova.
3. Si no és correcta, pot provar de nou sense penalització en forma de límit d'intents.
4. Si ho necessita, pot revelar la pista única.
5. Si la resposta és correcta, es registra el jeroglífic com a resolt.
6. Si decideix abandonar, es revela la resposta i es registra l'abandonament.
7. Si interromp la partida sense abandonar, en conserva el progrés i la pot reprendre.

**[V] D05.3:** la solució té sempre una explicació. **[P]** Mostrar-la tant després d'encertar com després d'abandonar, juntament amb la resposta, sense revelar-la mentre la partida estigui oberta.

```mermaid
flowchart TD
  A[Pregunta i jeroglífic] --> B[Introduir resposta]
  B --> C{És correcta?}
  C -->|Sí| D[Resolt]
  C -->|No| E[Continuar pensant]
  E --> B
  E --> F[Revelar pista única]
  F --> B
  A --> G[Interrompre i reprendre més tard]
  E --> G
  G --> A
  A --> H[Abandonar]
  E --> H
  D --> I[Resposta i explicació]
  H --> I
  I --> J[Actualitzar historial]
```

**[P]** Confirmar l'abandonament abans de revelar la resposta. **[V] D09:** es pot tornar a jugar un jeroglífic abandonat i comptar-lo com a resolt si s'encerta, conservant l'historial; es pot repetir un jeroglífic resolt sense incrementar estadístiques. No comptabilitzar intents ni mesurar el temps de resolució.

### 3.2. Ritme setmanal

| Dia | Nivell proposat | Denominació orientativa |
|---|---:|---|
| Dilluns | 1 | Molt fàcil |
| Dimarts | 2 | Fàcil |
| Dimecres | 3 | Accessible |
| Dijous | 4 | Mitjà |
| Divendres | 5 | Exigent |
| Dissabte | 6 | Difícil |
| Diumenge | 7 | Expert |

La progressió setmanal, l'escala numèrica i els set descriptors són **[V] D11.3**. La dificultat d'un jeroglífic arxivat es manté vinculada al seu dia original, no al dia en què es juga. La calibració es farà per criteri editorial i proves amb persones.

### 3.3. Verificació lingüística — D08 [V]

| ID | Criteri | Regla |
|---|---|---|
| D08.1 | Majúscules i minúscules | Acceptar automàticament. |
| D08.2 | Accents | Exigir la forma correcta. |
| D08.3 | Dièresi | Exigir la forma correcta. |
| D08.4 | Apòstrofs tipogràfics | Acceptar automàticament. |
| D08.5 | Espais sobrants | Acceptar automàticament. |
| D08.6 | Puntuació final | Acceptar automàticament. |
| D08.7 | Articles inicials | Acceptar automàticament. |
| D08.8 | Variants dialectals | Només si l'autor les especifica. |
| D08.9 | Sinònims | Exigir la resposta prevista. |
| D08.10 | Errors tipogràfics | Exigir la forma correcta. |
| D08.11 | Ela geminada | Exigir la forma correcta. |
| D08.12 | Ce trencada | Exigir la forma correcta. |

Conservar i mostrar la resposta canònica amb ortografia correcta [P]. No acceptar per similitud. Exemples: «Camió» i «el camió» acceptats per a «camió»; «camio» no; «raim» no per a «raïm»; «collegi» no per a «col·legi»; «placa» no per a «plaça»; «espill» per a «mirall» només si s'ha autoritzat editorialment. G-P01 queda tancat pel que fa a la política. Queda obert el tractament tècnic dels articles que són part imprescindible d'una expressió o nom propi (proposta: excepció editorial), els signes finals exactes i la normalització Unicode; no alterar la política validada.

## 4. Experiència quotidiana — D03 [V]

| ID | Decisió |
|---|---|
| D03.1 | Un jeroglífic nou cada dia, el mateix per a tothom. |
| D03.2 | Arxiu complet dels jeroglífics anteriors, tots accessibles. |
| D03.3 | Possibilitat de reprendre partides inacabades. |
| D03.4 | Calendari personal i estadístiques. |
| D03.5 | Sense funcionalitat de compartir resultats. |
| D03.6 | Ratxes consecutives: resoldre qualsevol jeroglífic durant dies consecutius, també de l'arxiu. |
| D03.7 | Jeroglífics especials vinculats a festivitats i efemèrides. |

### 4.1. Ratxes i regles complementàries — D09 [V]

| ID | Decisió |
|---|---|
| D09.1 | Resoldre amb pista manté la ratxa. |
| D09.2 | Un dia sense cap resolució interromp la ratxa (torna a zero). |
| D09.3 | Resoldre diversos jeroglífics el mateix dia permet recuperar dies perduts. |
| D09.4 | Es poden tornar a jugar i puntuar jeroglífics abandonats. |
| D09.5 | No comptabilitzar intents. |
| D09.6 | No mesurar temps de resolució. |
| D09.7 | Assoliments discrets vinculats al progrés. |
| D09.8 | Dues vistes de calendari: publicació i activitat. |
| D09.9 | Reinici d'estadístiques amb doble confirmació. |
| D09.10 | Recuperació limitada als darrers 30 dies. |
| D09.11 | Repetir un repte resolt és permès sense incrementar estadístiques. |
| D09.12 | Un abandonat resolt després compta com a resolt i conserva l'historial d'abandonament. |
| D09.13 | Els assoliments es descobreixen quan s'aconsegueixen. |
| D09.14 | Catàleg inicial dels vuit assoliments proposats. |

La ratxa es basa en l'activitat de resolució real i pot reconstruir-se mitjançant les recuperacions. No compta l'abandonament per si sol. El dia real i el dia recuperat han de ser distingibles; no alterar l'activitat real. El canvi de dia es proposa en Europe/Madrid, coherent amb D07.5. No comptar més d'una primera resolució per repte, inclòs un abandonat recuperat.

**[P] Algorisme candidat, pendent de prova i validació:** primera resolució única cobreix avui; cadascuna de les addicionals cobreix un dia sense cobertura dins dels 30 dies anteriors, prioritzant el buit més recent. No donar crèdits futurs ni repetir assignacions. Un dia perdut trenca la ratxa fins que es recupera. Ex.: dilluns–dijous resolts, divendres buit, dissabte dues primeres resolucions: dissabte cobert i divendres recuperat, ratxa de sis dies. Confirmar límit inclusiu, tractament de l'inici de joc, fusos en activitat, rècord recalculat, importacions i efecte de correccions. La recuperació no implica modificar les dates originals dels enigmes.

### 4.2. Pantalles i navegació

| Pantalla | Funció |
|---|---|
| Avui | Accés directe al jeroglífic del dia; pregunta, gràfic, resposta, pista i abandonament. |
| Arxiu | Navegació per dates i estat de les partides; recuperar qualsevol repte publicat. |
| El meu joc | Calendari i estadístiques personals. |
| Ajuda (Com es juga) | Normes i exemples de pràctica separats del banc anual. |
| Sobre el joc | Propòsit, autoria, llicències, repositori i informació de dades locals. |

**[V] D10.10:** navegació principal Avui · Arxiu · El meu joc · Ajuda. «Sobre el joc» pot integrar-se a Ajuda [P]. No es necessita un compte de jugador, comunitat interna ni fluxos socials. Mòbil com a dispositiu prioritari [P].

### 4.3. Estadístiques i assoliments

**[V]** Calendari de publicació i d'activitat real, ratxes i assoliments; no registrar intents ni temps de resolució. Reinici amb doble confirmació. **[P]** Jeroglífics iniciats, resolts i abandonats, pendents, percentatge de resolució (proposta: únics resolts / únics finalitzats), resolts amb i sense pista, ratxa actual i millor ratxa. Distingir visualment la recuperació de l'activitat real i conservar l'historial d'abandonament sense duplicar el total. La repetició no modifica els mèrits. Definir els denominadors i estats visuals amb casos límit.

Catàleg [V] D09.14 (descoberta només en assolir-los):

| Assoliment | Condició |
|---|---|
| La primera clau | Primer jeroglífic resolt. |
| Una setmana de descoberta | Ratxa de 7 dies. |
| Un cicle complet | Ratxa de 30 dies. |
| Per intuïció | 10 jeroglífics sense pista. |
| Arqueologia de jeroglífics | 25 jeroglífics de l'arxiu. |
| Segones oportunitats | Resoldre un jeroglífic abandonat anteriorment. |
| Cent descobertes | 100 jeroglífics diferents resolts. |
| Un any de descobertes | 365 jeroglífics diferents resolts. |

Sense punts competitius, rànquings ni compartició. [P] Definir si un abandonat amb solució ja revelada pot comptar com a «sense pista», data de desbloqueig en importacions, persistència de rècords i efecte exacte del reinici; els assoliments no es dupliquen per repetir.

## 5. Identitat — D04 [V]

- **Nom:** Desxifra.
- **Direcció:** imatge editorial contemporània.
- **Marca B:** logotip tipogràfic en minúscules, amb la X vermella.
- **Paleta A:** #F5F3EC, #202020, #D94C36 i #337C66.
- **Lema:** «Mira. Pensa. Desxifra.»

D10 [V]: Space Grotesk, icona B Incògnita, jeroglífics minimalistes monocromàtics amb color semàntic, dibuixos vectorials geomètrics sintètics, cantonades lleugerament arrodonides, mode fosc des de v1, sense animacions, sons opcionals de confirmació, set nivells amb indicació discreta i navegació Avui · Arxiu · El meu joc · Ajuda.

Vegeu [document visual](DESXIFRA_VISUAL.md).

## 6. Producció i llançament — D05 [V]

Generació assistida per IA amb validació humana; editor propi combinat amb importació d'imatges externes; sempre amb explicació; banc inicial de 365 jeroglífics; continguts CC BY-NC-SA; dificultat contrastada amb criteri editorial i proves.

D11 [V]: pilot de 28 (4 setmanes), quatre famílies gramaticals, set nivells, proves amb una mostra de cada nivell, especials substitueixen el repte diari, pista de text breu, correccions versionades, crèdits editorials i transparència IA, CC BY-NC-SA 4.0 Internacional, un repte extra en traspàs i matriu temàtica de 365 validada.

El banc no es considera complet fins que els enigmes estiguin realment validats. Vegeu [manual editorial](DESXIFRA_EDITORIAL.md). Les peces d'exemple del fil eren demostracions d'interfície i no formen part del banc validat.

## 7. Arquitectura i privacitat — D06 [V]

Codi públic des del principi sota GPL v3; jugadors sense comptes i dades locals; publicació automàtica diària; taller privat inicialment i públic més endavant; GitHub Pages; exportació i importació d'estadístiques personals.

D07 [V]: dos repositoris (joc públic i taller privat), React + TypeScript, PWA v1, IndexedDB, publicació a les 00.00 h (Europe/Madrid), joc sense connexió amb els continguts descarregats i analítica anònima respectuosa amb la privacitat.

Vegeu [arquitectura tècnica](DESXIFRA_TECHNICAL.md). No s'han creat repositoris ni s'han publicat continguts en aquesta fase.

## 8. Criteris d'èxit

- Un dia de joc és una experiència immediata i comprensible.
- Cada repte té pregunta, gràfic, resposta, pista única i explicació coherents.
- El nivell de dificultat segueix el ritme setmanal.
- L'arxiu, les partides inacabades i les ratxes funcionen conjuntament.
- Les dades pertanyen al jugador i es poden exportar i importar.
- El llançament es fa amb la reserva anual validada, no amb una promesa de generar-la després.

## 9. Registre de pendents i resolucions

| ID original | Estat v0.2 |
|---|---|
| G-P01 | Validat D08; oberts detalls d'articles imprescindibles i normalització tècnica. |
| G-P02 | Validat D09; algorisme de recuperació, zona d'activitat i casos límit pendents. |
| G-P03 | Repeticions i abandonats validats D09; confirmació d'abandonament proposada. |
| G-P04 | D09 validat; denominadors, estats i detall del reinici pendents. |
| G-P05 | Navegació D10 validada; accessibilitat i composició pendents. |
| G-O01 | Traspàs resolt D11.10; data de llançament oberta. |

Consulteu també [full de ruta](ROADMAP.md) i [instruccions per a agents](AGENTS.md).

## Historial de versions

- **0.1 · 25/12/2026:** consolidació dels blocs 1–6; propostes identificades.
- **0.2 · 25/12/2026:** incorporació de D07–D11, regles de ratxes i recuperació, normalització i catàleg d'assoliments; resolució de G-P01–05 i G-O01 en els termes indicats.
