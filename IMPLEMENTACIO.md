# Estat de treball · F03 i F04 · 25/12/2026

- F01: sis documents v0.2 incorporats (còpia pública sense detalls familiars; originals conservats al taller).
- F02: marca validada, paquet visual incorporat. Propostes de producció segons manual F02.
- F03: repositoris creats amb visibilitat correcta; llicències i estructura inicial. Entorn Vite, dependències fixades amb package-lock i compilació verificada.
- F04: primera iteració de prototip, no fase finalitzada.

Dev-02.03, DEV-03.01–04: motor de normalització, flux bàsic joc, pista, abandonament, rejoc/pràctica, arxiu de demostració, IndexedDB, còpia de dades i estadístiques bàsiques. Cinc proves unitàries executades amb Node 24, totes correctes. Compilació i flux bàsic al navegador verificats; pendent persistència/import complet, concurrència, calendari real i vuit assoliments. Les regles d'articles, ratxes i còpies són implementacions candidates, no noves decisions [V]. La recuperació no retrocedeix abans de la primera activitat; assignació del buit més recent, fins a 30 dies.

DEV-03.07: manifest i icones, però encara falta service worker, precàrrega i prova offline. DEV-03.08: mode fosc inicial; sons pendents. DEV-03.09: cap analítica instal·lada. Publicador diari encara no activat. GitHub Actions i GitHub Pages actius per a l'alfa de desenvolupament; cap contingut futur inclòs.

Dependències fixades amb npm i lockfile. Vite és proposta tècnica coherent amb v0.2. Les tres demostracions no són part del pilot ni del banc anual.

## F04 · Desplegament alfa · 25/12/2026

- URL: https://sarok8.github.io/desxifra/ — demostracions, no llançament oficial.
- GitHub Actions: `.github/workflows/pages.yml`; npm ci, proves, compilació i desplegament només a main, amb permisos mínims i versions d'accions fixades per SHA. Inclou llicències a l'artefacte.
- Primera execució [#1](https://github.com/sarok8/desxifra/actions/runs/51824317140) superada (build i deploy). Compilació local superada, 5/5 proves unitàries. Verificació en navegador d'escriptori: càrrega, resposta incorrecta, pista única, encert i explicació, estadístiques, arxiu i mode fosc. Pendent prova en dispositiu mòbil real i offline.
- S'ha establert noindex/nofollow durant l'alfa com a decisió de producció provisional (no és control d'accés). No hi ha corpus de producció ni publicació diària.

## 26/12/2026 · Retorn privat, PWA i catàleg diari

DEV-07.02: Òscar valida formulari privat i anònim sense compte. Implementació de producció: Formspree, endpoint per variable de compilació; no es demana identitat ni s'envien respostes o estadístiques. Sense configurar la bústia només hi ha còpia manual, sense enviament. Queden la configuració i prova de recepció real. No es garanteix anonimat tècnic davant el proveïdor.
DEV-03.07/DEV-04.04: catàleg públic amb data civil catalana i SVG, mode demostració separat, memòria cau offline versionada, comprovació de build contra futurs. Proves unitàries (9/9), compilació i prova de navegador Chromium a 390 px: enviament simulat, mode fosc, resolució, arxiu i recàrrega offline superats. Pendent dispositiu real i verificació integral amb calendari real. L'automatització privada està desactivada. No s'ha publicat cap jeroglífic real.
Vegeu [guia de posada en viu](POSADA_EN_VIU.md).

## 26/12/2026 · Beta autoritzada
DEV-03.06/DEV-07.02: Òscar autoritza beta en viu de set dies, del 26/12/2026 a l'01/01/2027 (nivell del dia de la setmana). Només peces originals amb revisió aprovada del pilot. Dificultat en proves, no calibratge validat. Formspree configurat i recepció real comprovada (execució Pages #4). Catàleg beta explícit, arxiu preservat i noindex; la reserva anual no es publica. El primer repte s'exporta directament; els següents requereixen el publicador beta privat. L'activació de l'any continua bloquejada. Les peces beta ja conegudes s'hauran de tenir en compte en preparar la reserva anual i la transició de l'arxiu.
