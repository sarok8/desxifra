# Desxifra — Manual editorial i producció de jeroglífics

**Versió:** 0.2 · 25 de desembre de 2026  
**Estat:** model i metodologia D05/D11 validats; protocol operatiu de proves i taller pendents.
**Llegenda:** [V] validat explícitament · [P] proposta · [O] obert.

## 1. Decisions de partida — D05 [V]

| ID | Decisió |
|---|---|
| D05.1 | Generació assistida per IA, amb validació humana. |
| D05.2 | Combinar editor visual propi amb imatges creades externament i importades. |
| D05.3 | Cada jeroglífic té sempre una explicació de la solució. |
| D05.4 | Reserva de 365 jeroglífics abans del llançament públic. |
| D05.5 | Llicència dels jeroglífics: Creative Commons BY-NC-SA. |
| D05.6 | Validació de dificultat combinant criteri editorial i proves amb persones. |

Els continguts són exclusivament en català i de tipologia clàssica. La pregunta introductòria és obligatòria. Cada repte té una pista única. Les solucions poden ser paraules, expressions, frases fetes, noms propis i referències culturals. El nivell de dificultat augmenta de dilluns a diumenge. Hi haurà reptes vinculats a festivitats i efemèrides. Vegeu [GDD](DESXIFRA_GDD.md).

La IA és un suport per a la ideació, la composició i la revisió preliminar; no substitueix la decisió editorial humana ni les proves. No es pot presentar un lot generat com un lot validat.

## 2. Els tres espais de Desxifra [P]

| Espai | Funció |
|---|---|
| Taller | Idear, compondre, editar i previsualitzar enigmes. |
| Banc | Conservar originals, fitxes, revisió, proves i calendarització. |
| Joc | Publicar el repte del dia i l'arxiu dels ja publicats. |

El taller serà privat inicialment i públic més endavant [V]. El banc futur es mantindrà privat segons l'arquitectura D07 fins i tot quan el codi del taller sigui públic, per preservar la sorpresa del joc. No incloure enigmes futurs en exemples, issues, captures, previsualitzacions o fitxers de prova públics.

## 3. Cicle de vida editorial [P]

| Estat | Descripció | Condició per avançar |
|---|---|---|
| Idea | Concepte, expressió o resposta potencial. | Hi ha una possible construcció gràfica deduïble. |
| Esborrany | Pregunta, gràfic, resposta i primera explicació. | Fitxa completa amb pista i informació de recursos. |
| Revisió | Contrast lingüístic, gràfic i editorial; proves de dificultat. | Superar la revisió humana. |
| Validat | Repte original, resoluble i revisat. | Aprovació humana, recursos i llicències comprovats. |
| Programat | Assignació a una data concreta. | Coherència de nivell, calendari i absència de conflictes. |
| Publicat | Repte accessible al joc i després a l'arxiu. | Publicació verificada i conservació de la versió. |

Els rebutjats o retirats es poden conservar privadament amb motiu i possible revisió. **[V] D11.7:** corregir i conservar l'historial de versions. Documentar motiu, versió i impacte sobre partides existents; no substituir silenciosament el repte ni perdre l'ID.

### 3.1. Flux de producció assistida

1. **Banc de conceptes.** Seleccionar objectius lingüístics i culturals, categories i nivells que falten.
2. **Generar candidats amb IA.** Sol·licitar construccions alternatives per a cada concepte, no una única solució presumptament correcta.
3. **Filtrar.** Descartar calcs, incoherències, ambigüitats irresolubles, repeticions de mecànica i referències sense fonament.
4. **Compondre visualment.** Produir l'original editable o importar un recurs amb drets adequats.
5. **Revisar.** Control lingüístic, coherència de l'enigma, verificació de llicència i accessibilitat.
6. **Provar.** Persones que no coneguin la resposta; recollir dificultat percebuda i deduccions.
7. **Validar i calendaritzar.** Només amb aprovació humana i fitxa completa.
8. **Publicar i observar.** Supervisar l'automatització i gestionar errors de contingut sense perdre l'historial.

### 3.2. Fitxa mínima [P]

| Camp | Contingut |
|---|---|
| ID i versió | Identificador estable, independent de la data. |
| Pregunta | Text introductori obligatori. |
| Composició | Original editable i recurs final; descripció visual alternativa. |
| Solució canònica | Grafia correcta en català o del nom propi. |
| Variants acceptades | Variants dialectals només quan l'autor les especifica; no acceptar sinònims o errors. Aplicar D08. |
| Pista | Una de sola, text breu [V], diferenciada de la pregunta i de l'explicació. |
| Explicació | Descomposició completa de totes les pistes visuals i lingüístiques. |
| Dificultat | Nivell provisional, nivell validat i motiu. |
| Tema i etiquetes | Categoria principal, operacions, festivitat/efemèride si escau. |
| Autoria i procedència | Concepció, assistència d'IA, recursos, atribucions i drets. |
| Estat i dates | Idea, revisió, aprovació, data prevista i publicació real. |
| Proves | Resultats anonimitzats o agregats i notes de revisió humana. |

## 4. Gramàtica dels jeroglífics — D11.2 [V]

| Família validada | Operacions |
|---|---|
| Transformació | Addició, subtracció, substitució, inversió. |
| Espacialitat | Contenció, posició, orientació, superposició. |
| Quantitat | Repetició, agrupació, numeració, absència. |
| Interpretació | Fonètica, associació, símbols, significats. |

La taula de recursos següent desenvolupa aquestes famílies.

Els recursos s'apliquen dins de la tipologia clàssica validada, amb una lectura verbal i visual justificable.

| Operació | Recurs de construcció |
|---|---|
| Addició | Sumar lletres, síl·labes, paraules o figures. |
| Subtracció | Eliminar parts indicades d'una paraula. |
| Substitució | Canviar una lletra o símbol de manera inequívoca. |
| Inversió | Llegir una seqüència en sentit contrari. |
| Repetició | Fer aparèixer diverses vegades el mateix element. |
| Contenció | Llegir la relació entre un element i allò que el conté. |
| Posició | Sobre, sota, entre, davant, darrere. |
| Absència | Detectar un element que hauria de ser-hi. |
| Orientació | Girar o capgirar un element amb significat. |
| Fonètica | Fer servir sons o noms de lletres amb una lectura catalana defensable. |
| Quantitat | Interpretar números, agrupacions i multiplicitats. |
| Associació | Relacionar dibuixos amb significats en el marc de la pregunta. |

Combinacions possibles, especialment en nivells superiors. Cada operació ha de deixar prou evidència al gràfic. Evitar la simple concatenació trivial de fragments que no presenti cap descobriment; els exemples G + AT o L + ou del fil eren esbossos i no candidats validats.

## 5. Matriu anual de continguts — D11.11 [V]

Distribució aprovada de 365 peces. No rebaixar la qualitat per satisfer les quotes; qualsevol modificació s'ha de validar.

| Àmbit | Nombre validat |
|---|---:|
| Llengua i frases fetes | 80 |
| Vida quotidiana | 65 |
| Cultura popular i tradicions | 40 |
| Geografia i territori | 35 |
| Literatura i arts | 35 |
| Natura i animals | 30 |
| Gastronomia | 30 |
| Història i personatges | 25 |
| Ciència i tecnologia | 25 |
| **Total** | **365** |

Festivitats i efemèrides són etiquetes transversals, no una desena categoria. **[V] D11.5:** el repte especial substitueix el repte del dia, sense edició extra. Exemples orientatius: Reis (6 gener), dia de la llengua materna (21 febrer), Sant Jordi (23 abril), Sant Joan (24 juny), Diada (11 setembre), Castanyada (31 octubre) i Nadal (25 desembre). També aniversaris d'artistes, escriptors, científics, invents i fets històrics verificats. Confirmar cada referència i data, així com la correspondència amb la dificultat del dia.

### 5.1. Distribució per dificultat

La reserva de 365 equival a 52 setmanes completes i un dia addicional. El dia addicional dependrà de la data inicial. Assignar el nivell segons el dia de publicació (dilluns 1 fins a diumenge 7 com a escala validada). No generar 53 unitats de cadascun dels set nivells sense comprovar les dates. Si la cobertura anual inclou un 29 de febrer, preparar un jeroglífic addicional [V] D11.10 (366 si es cobreix l'any bixest complet).

### 5.2. Pilot de 28 jeroglífics — D11.1 [V]

Una primera col·lecció de quatre setmanes, quatre enigmes de cada nivell, permet contrastar:
- varietat d'operacions i temes;
- preguntes, pistes i explicacions;
- lectura visual en mòbil;
- escala de dificultat;
- ús real del joc, arxiu, ratxes i taller.

Fer el pilot com a prova privada amb voluntaris; la participació és voluntària. Els enigmes pilot només comptaran dins dels 365 si passen les mateixes revisions i no perjudiquen la sorpresa dels futurs jugadors. El pilot no és un llançament públic reduït.

## 6. Escala de dificultat — D11.3 [V]

| Nivell | Dia | Descriptor validat |
|---|---|---|
| 1 | Dilluns · Molt fàcil | Interpretació directa. |
| 2 | Dimarts · Fàcil | Una operació senzilla. |
| 3 | Dimecres · Accessible | Una o dues deduccions. |
| 4 | Dijous · Mitjà | Combinació d'operacions. |
| 5 | Divendres · Exigent | Diverses deduccions relacionades. |
| 6 | Dissabte · Difícil | Interpretació complexa o menys evident. |
| 7 | Diumenge · Expert | Construcció enginyosa amb múltiples lectures. |

La dificultat no ha de provenir d'un dibuix il·legible, paraules inventades, errors, coneixement privat o salts arbitraris. Les proves han de recollir si la persona resol sense pista, amb pista o abandona, interpretacions alternatives, elements confusos i dificultat percebuda. **[V] D11.4:** provar amb persones una mostra de cada nivell de dificultat; tots els jeroglífics requereixen revisió humana però no necessàriament prova individual. Pendents la mida de la mostra, nombre de persones, llindars i incorporació de resultats. No mesurar temps de resolució en el joc [V]; avaluar deduccions i dificultat percebuda.

## 7. Fitxa de control de qualitat [P]

- [ ] Resposta correcta en català.
- [ ] Pregunta que orienta sense revelar.
- [ ] Tots els elements gràfics tenen una funció.
- [ ] Solució deduïble, sense salts arbitraris.
- [ ] Alternatives plausibles contemplades o ambigüitats resoltes.
- [ ] Pista útil sense donar directament la resposta.
- [ ] Explicació completa, clara i comprensible.
- [ ] Nivell assignat contrastat amb criteri editorial i proves.
- [ ] Llegibilitat en mòbil i descripció alternativa sense revelar la resposta.
- [ ] No duplica un jeroglífic existent.
- [ ] Recursos gràfics amb drets i llicències compatibles.

**[P]** Afegir comprovacions automatitzades de camps obligatoris, duplicats exactes, dates, fitxers i llicències; les comprovacions no substitueixen el criteri lingüístic ni l'aprovació humana.

## 8. Taller de creació [P]

Editor especialitzat en composicions clàssiques, no una eina gràfica generalista. Funcions candidates:
- Afegir lletres, símbols, números, formes i dibuixos.
- Importar SVG/PNG/WebP validats.
- Mou, escala, gira, repeteix, superposa i ordena capes.
- Alineació i retícula opcionals; agrupació i desfer/refer.
- Editar la fitxa de contingut: pregunta, resposta, variants, pista, explicació, nivell i llicència.
- Previsualitzar el repte com el veurà el jugador, sense mostrar dades editorials.
- Desar esborrany, exportar original i gràfic, revisar i programar.

Cal acordar funcionalitats mínimes, gestió dels originals i mecanisme de persistència privada. L'editor no ha de publicar sense validació humana. L'accés futur per a qualsevol persona no implica automàticament acceptar contribucions externes al banc oficial.

## 9. Drets i llicències

**[V]** CC BY-NC-SA 4.0 Internacional (D11.9) per als jeroglífics; GPL v3 per al codi. **[V] D11.8:** autoria editorial i transparència sobre l'ús d'IA. **[O]** text d'atribució, titulars i procedència dels recursos.

Usar composicions originals i materials amb drets compatibles; no copiar jeroglífics d'altres publicacions ni reutilitzar dibuixos de procedència desconeguda. No atribuir drets que el projecte no tingui. Documentar la generació assistida per IA i l'aportació humana sense presumir que qualsevol resultat és subjecte de drets d'autor. Abans del llançament cal validar el règim de cada recurs i incorporar avisos de llicència separats.

## 10. Registre D11 i pendents editorials

| ID | Decisió [V] |
|---|---|
| D11.1 | Pilot de 28, quatre setmanes. |
| D11.2 | Quatre famílies gramaticals. |
| D11.3 | Set nivells i descriptors. |
| D11.4 | Proves amb persones d'una mostra de cada nivell. |
| D11.5 | Especials substitueixen el repte del dia. |
| D11.6 | Pista de text breu. |
| D11.7 | Correccions amb historial de versions. |
| D11.8 | Autoria editorial i transparència IA. |
| D11.9 | CC BY-NC-SA 4.0 Internacional. |
| D11.10 | Peça addicional els anys de traspàs. |
| D11.11 | Matriu anual de nou àmbits (365). |

| ID original | Estat v0.2 |
|---|---|
| E-P01 | Matriu i gramàtica validades; fitxa operativa de control pendent. |
| E-P02 | Escala i mostra validades; protocol, llindars i mida de mostra pendents. |
| E-P03 | Fitxa, estats i procés de revisió detallats però encara proposats; validació humana obligatòria. |
| E-P04 | Pilot validat; mida i seqüència dels lots pendents. |
| E-P05 | Abast i funcionament del taller pendents. |
| E-O01 | CC 4.0 i crèdits validats; atribucions concretes i contribucions externes obertes. |
| E-O02 | Traspàs i especials resolts; data inicial i efemèrides concretes obertes. |

Vinculació: [disseny del joc](DESXIFRA_GDD.md), [identitat visual](DESXIFRA_VISUAL.md), [arquitectura](DESXIFRA_TECHNICAL.md), [full de ruta](ROADMAP.md).

## Historial de versions

- **0.1 · 25/12/2026:** consolidació dels blocs 1–6; propostes identificades.
- **0.2 · 25/12/2026:** D11 validat, matriu de 365, pilot, tipus de pista, escala, gramàtica, mostreig, crèdits, llicència i correccions incorporats.
