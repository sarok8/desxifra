# Desxifra — Full de ruta

**Versió:** 0.2 · 25 de desembre de 2026  
**Estat:** onze blocs validats; planificació proposada, sense dates de compromís ni repositoris creats.
**Llegenda:** [V] validat explícitament · [P] proposta · [O] obert.

## 1. Punt de partida

Onze blocs validats: D01–D06 (concepte i disseny), D07 (arquitectura definitiva), D08 (normalització), D09/9.5 (ratxes, estadístiques i assoliments), D10 (sistema visual) i D11 (metodologia editorial). Això no significa que el projecte s'hagi desenvolupat o que totes les especificacions de detall estiguin tancades.

La condició de llançament [V] és disposar de 365 jeroglífics validats amb pista única, pregunta i explicació, i un joc que respecti les decisions documentades. El pilot de 28 jeroglífics és [V] D11.1. Les fases, fites, objectius intermedis i IDs de tasca són [P].

## 2. Tres línies de treball

- **Disseny:** identitat, experiència, accessibilitat i llenguatge gràfic.
- **Tecnologia:** motor, interfície, dades personals, taller i publicació automàtica.
- **Continguts:** metodologia, prova pilot, producció, revisió, drets i calendari anual.

Les línies s'interrelacionen: el corpus pilot informa el motor i l'editor; el taller accelera els lots; les proves humanes refinen dificultat i disseny. La producció anual no ha d'esperar necessàriament el taller complet si la metodologia i la fitxa ja són operatives, però sí necessita control editorial.

## 3. Fases proposades

```mermaid
flowchart LR
  F1["F1 Consolidació"] --> F2["F2 Fonaments"]
  F2 --> F3["F3 Prototip i pilot"]
  F3 --> F4["F4 Taller"]
  F3 --> F5["F5 Banc anual"]
  F4 --> F5
  F5 --> F6["F6 Beta i prellançament"]
  F6 --> F7["F7 Llançament"]
```

| Fase | Resultat esperat | Criteri de sortida |
|---|---|---|
| F1. Consolidació | Sis documents de referència, decisions pendents identificades; futura creació de repositoris. | Documents revisats, arquitectura i abast inicial acordats, autorització de GitHub. |
| F2. Fonaments | Identitat definitiva, wireframes, estructura tècnica, esquema de continguts. | Logotip/tokens i contractes aprovats; base tècnica verificable. |
| F3. Prototip | Joc funcional i pilot de 28 reptes. | Flux de joc, arxiu, persistència i nivells provats; pilot revisat amb persones. |
| F4. Taller | Editor funcional, importacions i metodologia operativa. | Un repte pot passar de la idea a la fitxa programable sense exposar dades futures. |
| F5. Producció | Banc anual de 365 reptes validats. | Registre de revisió humana per peça, graella sense buits, drets i arxius verificats. |
| F6. Beta | Joc, dades, publicació i corpus preparats. | Proves tècniques i humanes superades; cap bloqueig; llançament autoritzat. |
| F7. Llançament | Joc disponible a GitHub Pages i publicació automàtica diària. | Primer enigma verificat, arxiu i còpies funcionals, monitoratge operatiu. |

Solapaments orientatius: disseny F1–F2; motor F2–F3; editor F3–F5; proves pilot F3–F4; producció F3–F6; beta formal F6; publicació F7. No hi ha estimació de calendari ni compromís de data.

### 3.1. Fites operatives proposades (sense reassignar F1–F7 ni DEV)

| Fita | Resultat | Fase vinculada |
|---|---|---|
| F01 | Documentació v0.2 (lliurada, pendent revisió) | F1 |
| F02 | Originals de marca | F2 |
| F03 | Repositoris i entorn | F1–F2 |
| F04 | Prototip funcional | F3 |
| F05 | 28 enigmes pilot | F3 |
| F06 | Taller funcional | F4 |
| F07 | Proves de jugabilitat | F3–F4 |
| F08 | Banc anual | F5 |
| F09 | Beta | F6 |
| F10 | Llançament públic v1.0 | F7 |

Les fites operatives són un mapa de lliurables; els IDs de tasca i les fases originals es mantenen.

## 4. Backlog inicial

Totes les tasques són propostes de planificació, llevat de les decisions de requisits que implementen. Prioritats: **P0** bloqueja fase o llançament, **P1** necessària per completar la funcionalitat, **P2** millora o evolució opcional. Estat inicial: **Pendent**, excepte DEV-01.01 (documentació v0.1 creada i actualitzada a v0.2, pendent de revisió).

| ID | Fase | Prioritat | Tasca | Dependències / criteri de validació |
|---|---|---|---|---|
| DEV-01.01 | F1 | P0 | Consolidar sis documents Markdown | Fitxers v0.2 lliurats amb historial; distingir [V], [P], [O]. |
| DEV-01.02 | F1 | P0 | Revisar propostes pendents | D07–D11 validats; tancar només detalls oberts d'implementació. |
| DEV-01.03 | F1 | P0 | Concretar repositoris i avisos de llicència | T-P01, T-O02; autorització abans de crear-los. |
| DEV-01.04 | F1 | P1 | Preparar repositoris, README, llicències i issues | DEV-01.03; no executar en el lliurament de documentació. |
| DEV-02.01 | F2 | P0 | Finalitzar marca i tipografia | Space Grotesk i icona B validats; exportacions i drets verificats. |
| DEV-02.02 | F2 | P0 | Wireframes i components | V-P03–04; recorreguts mòbil/escriptori i teclat. |
| DEV-02.03 | F2 | P0 | Definir contractes de joc i model de dades | G-P01–04, T-P03–05; casos límit documentats. |
| DEV-02.04 | F2 | P0 | Inicialitzar motor, build i CI | DEV-01.04, React + TypeScript validats; tests executables. |
| DEV-02.05 | F2 | P1 | Establir plantilla gràfica i gramàtica | V-P05, E-P01–03; revisió d'exemples. |
| DEV-03.01 | F3 | P0 | Implementar el joc diari | D01/D02/D08/D09; intents il·limitats no comptabilitzats, pista textual, explicació, abandonament i repetició. |
| DEV-03.02 | F3 | P0 | Implementar arxiu i represa | D03.2–3; reobertura sense pèrdua de progrés. |
| DEV-03.03 | F3 | P0 | Calendari i estadístiques | D03.4/D03.6/D09; ratxes recuperables 30 dies, calendari doble, 8 assoliments, reinici doble. |
| DEV-03.04 | F3 | P0 | Dades locals i portabilitat | D06.3/D06.7/D07.4; IndexedDB, exportar/importar amb proves. |
| DEV-03.05 | F3 | P1 | Crear i revisar pilot de 28 | D11.1; quatre setmanes, quatre peces per nivell. |
| DEV-03.06 | F3 | P0 | Provar amb persones i ajustar dificultat | DEV-03.05; mostra de cada nivell, evidències i decisions registrades. |
| DEV-03.07 | F3 | P0 | PWA v1 i offline | D07.3/D07.6; política de memòria cau, actualització i data. |
| DEV-03.08 | F3 | P0 | Mode fosc i sons opcionals | D10; contrast, preferències, sense animacions. |
| DEV-03.09 | F3 | P0 | Analítica anònima i privacitat | D07.7/T-P07; proveïdor validat, garanties i proves. |
| DEV-04.01 | F4 | P0 | Definir abast mínim del taller | E-P05; prioritzar composició, importació i fitxa. |
| DEV-04.02 | F4 | P0 | Implementar editor i exportació gràfica | DEV-04.01; creació/desat/edició verificats. |
| DEV-04.03 | F4 | P0 | Banc privat i flux editorial | E-P03; aprovació humana i calendari. |
| DEV-04.04 | F4 | P0 | Provar publicador privat → arxiu públic | Amb contingut fictici, sense secrets ni futurs exposats. |
| DEV-05.01 | F5 | P0 | Preparar calendari anual i matriu temàtica | D11; matriu 365, especials substitueixen el repte, 366 si cal, data de llançament. |
| DEV-05.02 | F5 | P0 | Generar lots assistits i compondre originals | Protocol editorial; traçabilitat i diversitat. |
| DEV-05.03 | F5 | P0 | Revisar lingüística, gràfics, drets i dificultat | Revisió humana de tots, proves amb mostra de cada nivell. |
| DEV-05.04 | F5 | P0 | Completar 365 fitxes aprovades | Comptatge per estat; cap duplicat ni buit programat. |
| DEV-06.01 | F6 | P0 | Beta integral de joc i accessibilitat | V-P06, T-P06; proves i correccions. |
| DEV-06.02 | F6 | P0 | Provar publicació, recuperació i fronteres | 00.00 Europe/Madrid; proves de data, error, reintents i absència de futurs. |
| DEV-06.03 | F6 | P0 | Revisió final de llicències i privacitat | Dades locals, analítica anònima, GPL v3 i CC BY-NC-SA 4.0, atribucions i transparència IA. |
| DEV-06.04 | F6 | P0 | Revisió de criteris de llançament | Aprovació explícita; cap P0 obert. |
| DEV-07.01 | F7 | P0 | Publicar joc amb autorització | GitHub Pages funcional i automatització verificada. |
| DEV-07.02 | F7 | P1 | Seguiment inicial i correccions | Primeres edicions publicades i historial preservat. |
| DEV-07.03 | Evolució | P2 | Preparar obertura pública del taller | El taller serà públic més endavant [V]; data i model [O]. No exposar el banc. |

## 5. Criteris de llançament

- [ ] 365 jeroglífics validats humanament (366 si correspon), programables i amb revisions registrades; matriu aprovada i mostra provada de cada nivell.
- [ ] Un únic repte nou al dia i arxiu complet dels publicats.
- [ ] Pregunta i repte visual, intents il·limitats no registrats, normalització D08, pista única de text breu, solució i explicació; abandonament i repetició segons D09.
- [ ] Dificultat progressiva setmanal, efemèrides i calendari sense buits.
- [ ] Partides reprenibles, ratxes recuperables amb finestra de 30 dies, calendari doble, vuit assoliments, sense temps ni intents, reinici amb doble confirmació.
- [ ] Exportació/importació verificada i cap necessitat de compte de jugador.
- [ ] Space Grotesk, icona B, mode fosc, sons opcionals, sense animacions, textos en català i proves d'accessibilitat.
- [ ] PWA, IndexedDB, offline amb continguts descarregats i analítica anònima verificada.
- [ ] Repositori públic del joc amb llicències separades; banc futur protegit.
- [ ] Automatització diària a les 00.00 h (Europe/Madrid), recuperació davant de fallades i prova negativa de publicació de continguts futurs.
- [ ] Autorització explícita de llançament.

## 6. Riscos i mitigacions [P]

| Risc | Mesura proposada |
|---|---|
| 365 enigmes massa similars | Taxonomia, control de duplicats, lots amb diversitat d'operacions. |
| IA inventa una solució o referència | Validació humana, deducció explícita i verificació de referències. |
| Dificultat mal calibrada | Pilot i proves representatives; ajustar abans de calendaritzar. |
| Revelació anticipada | Dades privades, projecció pública mínima, comprovacions de build i historial. |
| Retard o error de publicació | Idempotència, supervisió i procediment de recuperació. |
| Pèrdua de dades locals | Exportació/importació i missatges clars de privacitat i portabilitat. |
| Drets gràfics incerts | Traçabilitat per recurs i verificació prèvia. |
| Taller excessivament complex | MVP especialitzat i abast afegit només quan es valida. |
| Calendari bixest o canvi d'hora | Planificació de dates civils, proves i reserva addicional si cal. |

## 7. Gestió de projecte [P]

Quan es creï GitHub, vincular issues als IDs DEV-xx.yy, usar milestones F1–F7 i estats Pendent / En curs / En revisió / Validat / Fet / Bloquejat. «Validat» indica aprovació d'una decisió o resultat; «Fet» només quan s'han completat les proves o entregables associats. No duplicar tasques ni donar per fetes les validacions. Les decisions pendents tenen IDs als quatre documents d'especificació.

Propers passos immediats: revisar v0.2, acordar decisions que bloquegen F1 i autoritzar l'acció sobre GitHub en una tasca separada. No es creen ni es modifiquen repositoris en aquesta entrega.

## 8. Documents de referència

- [DESXIFRA_GDD.md](DESXIFRA_GDD.md)
- [DESXIFRA_VISUAL.md](DESXIFRA_VISUAL.md)
- [DESXIFRA_EDITORIAL.md](DESXIFRA_EDITORIAL.md)
- [DESXIFRA_TECHNICAL.md](DESXIFRA_TECHNICAL.md)
- [AGENTS.md](AGENTS.md)

## Historial de versions

- **0.1 · 25/12/2026:** consolidació dels blocs 1–6; propostes identificades.
- **0.2 · 25/12/2026:** actualització del backlog i criteris d'acceptació amb D07–D11; 10 fites proposades vinculades a les 7 fases originals, sense reassignar IDs.

## Registre d'execució · 25/12/2026

F02: marca validada i recursos produïts. F03: repositoris sarok8/desxifra (públic) i sarok8/desxifra-studio (privat) creats; inicialització en curs. F04: prototip inicial de demostració, pendent de verificació integral. El full de ruta v0.2 es conserva com a historial de planificació; [IMPLEMENTACIO.md](IMPLEMENTACIO.md) conté l'estat operatiu. No hi ha desplegament ni llançament.

## Registre d'execució · 26/12/2026
DEV-03.07/DEV-04.04: catàleg i memòria cau, publicador privat preparat i provat amb fixtures sintètiques; verificació integral en producció pendent. DEV-07.02: botó d'avís privat sense compte validat, implementació i prova simulada fetes; configuració de bústia i prova real pendents. DEV-07.01: alfa pública, llançament real pendent de revisió, calendari i autorització. [Guia](POSADA_EN_VIU.md).
