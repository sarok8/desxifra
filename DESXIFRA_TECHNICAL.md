# Desxifra — Arquitectura tècnica i especificacions

**Versió:** 0.2 · 25 de desembre de 2026  
**Estat:** arquitectura D06/D07 validada; contractes tècnics i implementació pendents.
**Llegenda:** [V] validat explícitament · [P] proposta · [O] obert.

## 1. Decisions tecnològiques — D06 [V]

| ID | Decisió |
|---|---|
| D06.1 | Repositori públic des del principi. |
| D06.2 | Llicència del codi GPL v3. |
| D06.3 | Sense comptes de jugador, dades personals locals. |
| D06.4 | Publicació automàtica diària. |
| D06.5 | Taller privat inicialment, públic més endavant. |
| D06.6 | GitHub Pages com a allotjament inicial. |
| D06.7 | Exportar i importar estadístiques personals. |

D05.5 i D11.9 fixen CC BY-NC-SA 4.0 Internacional per als jeroglífics. Separar llicències de programari i continguts. No hi ha repositoris creats ni configurats com a part d'aquesta consolidació.

## 2. Arquitectura — D07 [V]

| ID | Decisió |
|---|---|
| D07.1 | Dos repositoris: joc públic i taller privat. |
| D07.2 | React + TypeScript. |
| D07.3 | PWA des de v1. |
| D07.4 | IndexedDB. |
| D07.5 | Publicació a les 00.00 h (Europe/Madrid). |
| D07.6 | Joc sense connexió amb enigmes descarregats prèviament. |
| D07.7 | Analítica anònima respectuosa amb la privacitat. |

La topologia està validada; les eines de build, protocols de transferència i configuració són propostes.

Aplicació estàtica, sense servidor propi ni base de dades remota de jugadors, gràcies a l'absència de comptes i classificacions. El codi i els enigmes publicats es poden distribuir públicament; el banc futur necessita una frontera de publicació.

```mermaid
flowchart TD
  subgraph PRIV["Desxifra Studio — espai privat proposat"]
    S[Taller de creació] --> B[Banc i originals privats]
    B --> V[Validació humana i calendari]
    V --> A[Publicador diari]
  end
  subgraph PUB["desxifra — repositori públic"]
    C[Motor del joc i interfície]
    P[Arxiu de jeroglífics ja publicats]
    C --> PAGE[Desplegament a GitHub Pages]
    P --> PAGE
  end
  A -->|Només contingut aprovat i amb data vençuda| P
  PAGE --> J[Navegador del jugador]
  J <--> L[(Persistència local)]
  L <--> F[Exportar i importar fitxer personal]
```

**[V]** Dos repositoris inicials, noms proposats: `desxifra` (públic) i `desxifra-studio` (privat). En obrir el taller, separar el codi de l'editor de les dades privades, potencialment amb un tercer repositori públic exclusiu per al taller. No convertir simplement a públic l'espai privat amb l'historial dels enigmes futurs. Els noms i la futura obertura del taller s'han de concretar; la topologia inicial està validada.

La publicació del repte diari no és necessàriament el llançament del propi web. En desenvolupament es poden usar exemples sintètics de prova no destinats al banc anual.

## 3. Tecnologies i components

| Component | Tecnologia |
|---|---|
| Interfície i motor | React + TypeScript [V]; HTML i CSS com a base web. |
| Eines de desenvolupament | Vite. |
| Composició i gràfics | SVG, PNG i WebP. |
| Continguts | JSON versionat i esquemes de validació. |
| Editor | Composició vectorial SVG; importació d'imatges. |
| Persistència | IndexedDB [V]; migracions proposades. |
| Allotjament | GitHub Pages [V]. |
| Automatització | GitHub Actions. |
| Instal·lació al mòbil | PWA des de la primera versió [V], amb joc offline per als continguts descarregats. |
| Control de versions | Git, GitHub. |

Verificar versions, límits i detalls vigents de la plataforma contra documentació oficial en implementar. React és la biblioteca validada; no s'han escollit dependències concretes de l'editor ni la resta d'eines. Prioritzar dependències mínimes, codi llegible, portabilitat i accessibilitat.

## 4. Estructura candidata dels repositoris [P]

```text
desxifra/                         # PÚBLIC
  src/                            # motor i interfície
  content/                        # només enigmes publicats o exemples identificats
  assets/                         # recursos públics
  schemas/                        # contractes de dades
  scripts/                        # validació i empaquetatge públics
  tests/                          # fixtures sense respostes futures
  docs/                           # disseny i documentació sense espòilers
  .github/workflows/              # CI i desplegament
  README.md
  AGENTS.md
  LICENSE
  LICENSE-CONTENT.md
  ROADMAP.md

desxifra-studio/                  # PRIVAT (validat)
  studio/                         # codi d'autoria
  bank/                           # originals i fitxes no publicades
  assets/                         # recursos de producció
  calendar/                       # planificació privada
  schemas/                        # contractes compartits
  scripts/                        # preparació i publicació controlada
  tests/                          # proves del flux privat
  .github/workflows/
```

Els fitxers de codi i dades tenen contractes documentats per evitar divergències entre repositoris. La documentació no ha d'incloure secrets, ni els originals, ni el calendari amb respostes futures.

## 5. Model de contingut candidat [P]

Cada enigma té un identificador immutable. La data de publicació és independent de l'identificador. Separar fitxa editorial (privada) i fitxa de joc (pública quan es publica).

| Camp | Tipus proposat | Visibilitat |
|---|---|---|
| schemaVersion, id, revision | versió, cadena, enter | Pública quan publicat |
| publishDate | data civil YYYY-MM-DD | Pública quan publicat |
| question | text no buit | Pública quan publicat |
| artwork | referència relativa, tipus, descripció alternativa | Pública quan publicat |
| answer | text canònic | Pública quan publicat, oculta en UI fins que correspon |
| acceptedAnswers | variants dialectals autoritzades, no sinònims | Pública quan publicat, oculta en UI |
| hint | text únic i breu [V] | Pública quan publicat, oculta en UI fins a petició |
| explanation | text no buit | Pública quan publicat, oculta en UI fins a resolució/abandonament |
| difficulty | enter 1–7 | Pública quan publicat |
| topic, operations, tags | taxonomia i llistes | Selecció pública; la UI no revela pistes no autoritzades |
| attribution, contentLicense | metadades i identificació de drets | Pública quan publicat |
| editorialStatus, approval, testNotes | estat, revisió i evidències | Privada |
| sourceFiles, generationNotes | originals i procedència | Privada, excepte atribució necessària |

Els camps, tipus, valors i esquema definitiu es validaran en prototip; no són una implementació. Les dades publicades són visibles inspeccionant el codi del navegador. La interfície només n'amaga voluntàriament pista i solució. No prometre que una criptografia o ofuscació client impedeix a un jugador consultar les solucions; amb una aplicació purament estàtica no disposem d'una autoritat remota que les custodiï durant el joc.

**[P]** Aquesta limitació és probablement acceptable per a un joc no competitiu, però cal validar-ho. Es distingeix de revelar inadvertidament jeroglífics futurs, que sí s'ha d'evitar.

## 6. Motor del joc i persistència [P]

### 6.1. Estats

| Estat | Transició |
|---|---|
| no_iniciat | Iniciar la partida. |
| en_curs | Intent incorrecte, revelar pista o interrompre: continua en curs. |
| resolt | Primera resposta acceptada; pràctica posterior no computable. |
| abandonat | Revelar solució; es pot reprendre com a nou joc computable si encara no s'ha resolt. Confirmació proposada. |

Una interrupció no és abandonament. Es manté el progrés en tornar a l'edició. La pista es conserva revelada un cop utilitzada, sense generar-ne una altra. A l'encert i abandonament es proposa mostrar explicació i resposta. [V] D09: abandonat → nou joc → resolt (conservar abandonament); resolt → pràctica sense incrementar estadístiques. Persistir l'estat i historial separadament de la sessió de pràctica.

### 6.2. Model de dades del jugador [P]

| Camp | Funció |
|---|---|
| puzzleId | Identificador del repte, clau de partida. |
| status | Estat actual; pràctica separada de les estadístiques. |
| hintUsed | Booleà per partida; política d'acumulació pendent en reintents d'abandonats. |
| currentDraft | Resposta en edició opcional; persistència pendent. |
| firstSolvedDate | Data civil real de primera resolució, immutable per repetir. |
| abandonmentHistory | Historial de dates d'abandonament, no sobreescriure en resoldre. |
| puzzleRevision | Revisió amb què s'ha resolt. |
| recoveryAllocation | Enllaç únic entre primera resolució addicional i dia recuperat. |
| achievements | IDs estables i data de descoberta; sense duplicar en importacions. |
| settings | Mode visual, sons opcionals i configuració d'analítica si escau. |

No registrar intents ni mesurar el temps de resolució [V]. Conservar dates civils imprescindibles per a l'activitat i l'historial, no durades o registradors de temps. Computar estadístiques d'IDs únics i deduir la ratxa de dates reals i dies recuperats. Una primera resolució amb pista compta; abandonament sol no. D09 valida recuperació dels darrers 30 dies amb resolucions addicionals; les dates recuperades no canvien la data real. [P] Algorisme del GDD §4.1: cobrir avui i dedicar extres a buits recents, una assignació única per repte, no crèdits futurs. Definir i provar límits de finestra, importacions, dies consecutius, rècord, primera activitat, canvi de zona/hora i dates duplicades. Doble confirmació de reinici [V]; contracte de reset i efecte sobre configuració pendents.

La comparació lingüística aplica D08 (GDD §3.3): case-insensitive, apòstrofs tipogràfics equivalents, compactar espais, ignorar puntuació final i articles inicials; accents, dièresi, ela geminada, ce trencada i ortografia estrictes; variants dialectals explícites, no sinònims ni fuzzy matching. [P] NFC sense eliminar diacrítics; casos d'articles imprescindibles i signes exactes pendents. Provar cada regla amb parells positius i negatius.

### 6.3. Exportació i importació

**[V]** Funcionalitat obligatòria. Proposta de contracte:
- Fitxer JSON amb format identificable, versió d'esquema, data d'exportació i registres personals.
- Exportar partides i dades necessàries per reconstruir estadístiques i ratxes.
- Validar tipus, estats, dates i mida del fitxer abans d'importar; no executar contingut importat.
- Aplicar migracions si és una versió admesa.
- Mostrar resum previ i confirmar si afecta dades existents. No esborrar automàticament les dades originals.
- Decidir amb l'usuari si la importació fusiona o substitueix; definir conflictes per ID i resolucions del mateix repte abans d'implementar.
- Informar que les dades són locals al navegador/origen i poden desaparèixer si se n'esborra l'emmagatzematge. Sense sincronització entre dispositius.
- Provar l'anada i tornada exportació → importació, còpia malmesa, versió desconeguda i migracions.

## 7. Publicació diària i arxiu [P]

Automatització candidata en dues etapes:
1. Al repositori privat, validar calendari i fitxa aprovada; seleccionar únicament contingut de la data autoritzada i pendents de recuperació si el job anterior ha fallat.
2. Transferir la projecció pública del repte i només els recursos necessaris; actualitzar índex i arxiu; executar proves i desplegar el web públic.

**[V] D07.5:** objectiu de publicació 00.00 h de `Europe/Madrid`. L'automatització ha de respectar l'embargament fins a aquesta hora. No prometre una execució exacta a mitjanit; diferenciar hora programada de disponibilitat efectiva. Verificar mecanisme de programació, zona horària, recuperació i condicions actuals de GitHub Actions quan es configuri. En cas de retard, conservar visible l'última edició amb un missatge clar; no seleccionar reptes futurs com a substitució.

Controls:
- Cap repte sense aprovació humana pot passar al flux públic.
- Bloquejar dates futures, duplicats de data, metadades incompletes i actius absents.
- Operació idempotent (reintents no dupliquen una edició).
- Registre de publicació, comprovació del desplegament, avís privat en fallada i recuperació manual.
- Secrets només al gestor corresponent, permisos mínims, mai al codi client.
- Excloure originals privats, notes de proves, registres de generació i fitxers futurs del build, logs i artefactes públics.
- Evitar filtracions en commits i historial: la supressió posterior no és una garantia.
- Revisió de còpies en anys bixests, canvi d'hora i dies especials.

L'arxiu públic creix amb els reptes que s'han publicat. Les dades de jugador no són part del flux de publicació. Les respostes ja publicades es poden trobar als fitxers públics, tal com s'explica a l'apartat 5.

## 8. Seguretat, accessibilitat i qualitat [P]

- No demanar credencials. [V] Analítica anònima i respectuosa amb la privacitat. [P] GoatCounter escollit per Òscar el 02/01/2027. Integració limitada a una visita general al joc públic: ruta fixa, sense paràmetres de consulta ni referents explícits, esdeveniments desactivats. No transmetre respostes, pistes, abandons, intents, durades, historial, identificadors de reptes ni contingut IndexedDB. Política de privacitat i opció de desactivació a Ajuda. Revisar al tauler de GoatCounter que «Individual pageviews» estigui desactivat i desactivar les dimensions agregades que no calguin. Segons el proveïdor, IP i User-Agent s'utilitzen temporalment en memòria per agrupar visites; no s'emmagatzemen de manera persistent. Vegeu [privacitat](https://www.goatcounter.com/help/privacy) i [API JavaScript](https://www.goatcounter.com/help/js).
- Evitar HTML no fiable; tractar els textos com a text. Validar i sanejar SVG i imatges importats; no permetre scripts o referències externes arbitràries.
- Comprovar recorreguts amb teclat, lector de pantalla, dispositius tàctils i ampliació.
- PWA obligatòria des de v1 [V]: servei offline per als continguts descarregats prèviament; política de memòria cau [P] amb app shell, índex i actius versionats, indicar connexió i disponibilitat real. No mostrar un repte antic com si fos l'actual, no predescarregar futurs ni sincronitzar dades personals amb servidor. Provar ús offline, canvi de dia, reconnexió i actualització de recursos. Mode fosc i sons opcionals, sense animacions [V].
- CI: comprovació de tipus, lint, proves unitàries i d'integració, build i verificació de continguts.
- Proves E2E: encert, errors il·limitats, pista, ajornar/reprendre, abandonar, arxiu, càlcul de ratxa, canvi de data, exportació/importació i errors.
- Prova de publicació amb banc fictici i rellotge controlable abans d'activar el banc real.
- Verificació de dependències i llicències.
- Prova negativa: ni l'artefacte de desplegament ni el repositori públic contenen enigmes futurs.

## 9. Llicències

- [V] Programari GPL v3. Confirmar abans d'incloure el text si es vol només versió 3 o versió 3 i posteriors.
- [V] Continguts CC BY-NC-SA 4.0 Internacional. Confirmar atribucions concretes i drets, no aplicar-la al codi.
- [P] LICENSE per al codi i LICENSE-CONTENT.md per al contingut; avisos particulars per a recursos de tercers.
- [O] Revisar drets i compatibilitat de fonts, imatges, biblioteques i distribució del taller.

## 10. Registre de pendents tècnics

| ID original | Estat v0.2 |
|---|---|
| T-P01 | Dos repositoris validats; estratègia futura d'obertura i permisos pendents. |
| T-P02 | React/TypeScript, PWA, IndexedDB i navegació validats; build, dependències i detall d'editor pendents. |
| T-P03 | Esquema i revisions a concretar; correccions versionades obligatòries D11.7. |
| T-P04 | Hora 00.00 i Europe/Madrid validats; disparador, canvi d'hora, retard i recuperació pendents. |
| T-P05 | Exportació/importació obligatòries; fusió, migracions, conflictes i assignacions de ratxa pendents. |
| T-P06 | Proves del motor, accessibilitat i frontera de publicació pendents. |
| T-O01 | Limitació del client estàtic sobre solucions ja publicades explicitada; acceptació operativa pendent. |
| T-O02 | CC 4.0 validada; GPL només v3 o v3+ i drets de recursos pendents. |
| T-O03 | Noms exactes de repositoris i adreça final oberts. |
| T-P07 | GoatCounter escollit; verificar configuració agregada i recompte real abans de donar la tasca per tancada. |
| T-P08 | Regles detallades de recuperació, assoliments, reinici i imports pendents de proves. |
| T-P09 | Mode fosc, sons i PWA: originals, contrast, controls i política offline pendents. |

Vegeu [GDD](DESXIFRA_GDD.md), [manual editorial](DESXIFRA_EDITORIAL.md), [full de ruta](ROADMAP.md) i [AGENTS.md](AGENTS.md).

## Historial de versions

- **0.1 · 25/12/2026:** consolidació dels blocs 1–6; propostes identificades.
- **0.2 · 25/12/2026:** D07–D11 incorporats; React, PWA, IndexedDB, publicació a mitjanit, offline, analítica, model de recuperació i versions coherents amb GDD.
