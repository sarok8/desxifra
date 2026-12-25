# Desxifra · Manual d'identitat F02

**Versió de producció:** 0.1 · 25 de desembre de 2026  
**Base:** documentació Desxifra v0.2 (D04 i D10; D01–D11).  
**Estat:** originals i tokens proposats per a revisió; no són una aprovació nova. Cap repositori creat o modificat.

## 1. Decisions i abast

| ID | Decisió validada [V] |
|---|---|
| D04.1–5 | Desxifra; editorial contemporània; logotip amb X vermella; Paper #F5F3EC, Tinta #202020, Incògnita #D94C36 i Descoberta #337C66; «Mira. Pensa. Desxifra.» |
| D10.1–2 | Space Grotesk; icona B, X Paper sobre Incògnita. |
| D10.3–4 | Jeroglífics minimalistes, monocromàtics, color semàntic; dibuix vectorial, geomètric i sintètic. |
| D10.5–8 | Cantonades lleument arrodonides; mode fosc v1; sense animacions; sons de confirmació opcionals. |
| D10.9–10 | Set nivells discrets; Avui · Arxiu · El meu joc · Ajuda. |

Altres requisits aplicats: D09 calendari doble, recuperacions diferenciades, assoliments ocults fins a obtenir-los, sense temps ni intents; D07 PWA i offline amb recursos descarregats; D11 quatre famílies gramaticals.

**[P]** Decisions de producció noves: pesos 400/700; tracking de marca −2,5 a 88 unitats; X geomètrica; mides, ràdios i tokens detallats; variants cromàtiques accessibles; plafó constant Paper; catàleg i icones; criteris de contrast. Requereixen revisió visual. Els exemples no són enigmes validats ni aporten solucions futures.

## 2. Logotip i símbol (VIS-01/02)

Els originals a brand/ logotip-paper.svg i logotip-dark.svg són traçats reals de Space Grotesk Bold (sense dependència de font). La X continua Incògnita en els dos modes. Hi ha versions amb lema i monocromes. Logotip-editable.svg permet editar el text amb Space Grotesk instal·lada. No deformar, girar ni modificar la lletra X de la marca. Respectar proporcions i ús cromàtic.

Espai de protecció proposat: marge intern SVG de 16 unitats a escala de la marca, equivalent aproximadament a una cinquena part de la mida tipogràfica original. No situar elements dins aquest espai. Amplada recomanada mínima: 120 px per marca; 220 px si inclou lema. En espais petits, utilitzar el símbol. El lema es mostra separat en la composició vertical. No cal repetir-lo al joc.

El símbol geomètric X té viewBox 100 × 100 i diagonals de 13 unitats de gruix amb extrems quadrats. Geometria independent del glif X del logotip: representa la incògnita en format icona. No usar la X sola com a indicador d'error (icona funcional diferenciada i etiqueta).

## 3. PWA (VIS-03)

- Icona B opaca, quadrada, sense cantonades incorporades (el dispositiu aplica la seva màscara).
- SVG base, PNG 16/32/48/180/192/512, PNG maskable 512 i ICO multiresolució.
- El PNG 180 és apple-touch-icon; 192/512 són recursos PWA. Manifest-icons.json és un fragment, no un manifest complet.
- Copiar els recursos al directori públic i adaptar les rutes al base path del desplegament GitHub Pages; verificar el manifest real, instal·lació i màscares dels dispositius. La X se situa dins el cercle segur central (radi 40%).
- No incloure el banc privat a recursos de la PWA.

## 4. Color i modes (VIS-04/06)

Els quatre colors de marca es mantenen intactes als tokens de marca. El contrast del vermell i verd de marca no és suficient per a text petit en tots els fons, de manera que la UI utilitza variants semàntiques.

| Token | Paper | Fosc |
|---|---|---|
| background | #F5F3EC | #202020 |
| surface | #FFFFFF | #292929 |
| text | #202020 | #F5F3EC |
| muted | #66645D | #B9B7AD |
| border | #7C7970 | #8F8D83 |
| accent / danger | #B33324 | #F58A78 |
| accent-hover | #8F281D | #FFAB9C |
| on-accent | #FFFFFF | #202020 |
| success / focus | #24634F | #78C5AA |
| on-success | #FFFFFF | #202020 |
| recovered-bg | #E3EEE6 | #344B42 |
| puzzle-bg / puzzle-ink | #F5F3EC / #202020 | #F5F3EC / #202020 |

Tokens/desxifra.tokens.json és la font de valors; tokens/tokens.css conté marca i geometria; themes/paper.css i themes/dark.css assignen semàntica. Importar fonts, tokens, temes i components. L'atribut data-theme paper o dark força preferència, si manca s'utilitza el mode del sistema. Persistir preferència local en implementar. No aplicar filtre invert() a cap jeroglífic.

Els colors semàntics serveixen per a text, controls i estats. Sempre afegir etiqueta o símbol: «Resolt», «Amb pista», «Recuperat», «Abandonat», «En curs», «Pendent». No usar únicament vermell/verd. El logotip és un ús de marca, no una etiqueta funcional; si enllaça a Avui, proporcionar nom accessible i focus visible.

## 5. Tipografia i geometria (VIS-05)

Space Grotesk v2.000: fitxers TTF originals Regular 400 i Bold 700, OFL 1.1 íntegra i copyright adjunt. S'han verificat els caràcters catalans bàsics (accents, dièresis, ç, punt volat i apòstrof). CSS @font-face local; no CDN ni peticions externes. TTF sense conversió; WOFF2 no inclòs (optimització opcional).

Proposta: text 16 px / 1,5; metadades 14 px / 1,5; preguntes 24–32 px / 1,18; títols de pantalla 32 px; jerarquia amb 700. No usar pesos intermedis inexistents. Escala d'espaiat 4/8/16/24/32/48 px; ràdios 4, 8 i 12 px. Amplada màxima de joc 720 px, marge mòbil 16 px. Controls principals mínim 44 px d'alçada i amplada quan siguin icones independents; evitar objectius petits o superposats. Respectar zoom i preferències del sistema. Cap transició/animació CSS.

## 6. Iconografia (VIS-07)

Família original d'icones lineals, viewBox 24 × 24, traç 1,8 i extrems arrodonits. Els fitxers independents i sprite vectorial són editables. Per heretar currentColor usar SVG inline o sprite; en img el color ve del document intern (no hereta CSS de la pàgina). Per React es recomana convertir a component SVG amb aria-hidden quan hi ha etiqueta visible. Si l'icona és l'únic control, nom accessible obligatori.

Les vuit icones d'assoliments: clau, setmana, cicle, intuicio, arqueologia, segones, cent i any. El catàleg mostra totes perquè serveix al desenvolupament; el joc només les mostrarà quan s'aconsegueixin. La icona recuperat no és la mateixa que la d'activitat real.

## 7. Components (VIS-08)

Components/components.css ofereix primitives i estats amb tokens. CATÀLEG.html és una mostra navegable, independent del motor; hi ha commutació Paper/fosc i mostra de pista desplegable. La resta són mostres estàtiques o estats desactivats, no persistència ni joc. Els paràmetres de producció es poden revisar abans d'integrar a React.

| Component | Especificació |
|---|---|
| Marca, capçalera i navegació | Avui, Arxiu, El meu joc, Ajuda. Estat actiu amb subratllat i text. |
| Metadades | Data, número i indicador discret 1–7 amb text explícit. |
| Plafó | 16:10, jeroglífic ampli, fons Paper invariant. |
| Formulari | Etiqueta real, placeholder no substitueix etiqueta; botó primari Desxifra; error relacionat i feedback anunciat. |
| Pista i abandonament | Pista textual única; abandonament secundari, revelar resposta només quan correspon. |
| Feedback | Correcte, error i offline amb icona + text; usar aria-live respectuós, no so exclusiu. |
| Arxiu | Dates i estats; permet represa i rejoc segons GDD. |
| Calendari | Dues vistes i distinció entre publicació, activitat real i recuperació. |
| Estadístiques | Comptadors locals, percentatges i ratxes sense cronòmetre ni intents. |
| Preferències | Paper/fosc, so opcional; el so inicialment desactivat és proposta. |
| Portabilitat | Exportar/importar amb validació; reinici amb doble confirmació. |

No s'inclou so d'àudio en aquesta fase gràfica. No fer reproducció automàtica. Els sons es dissenyaran durant integració, i qualsevol ús serà opcional amb feedback visual equivalent.

## 8. Plantilles vectorials (VIS-09)

Puzzle-templates/ conté buit.svg i un exercici de cada família: transformació, espacialitat, quantitat i interpretació. Totes viewBox 800 × 500, grup elements, fons Paper i tinta fixa. Àrea segura proposada: 64 px de marge; composicions centrades, no decorar si indueix lectura falsa. Text reconeixible, sense cal·ligrafia, traços simples; usar negre/tinta i color únicament si forma part de la deducció.

Flux: editar al taller, revisar en 320 px d'amplada i ampliació, documentar la lectura visual en text alternatiu sense revelar la resposta; si un color és semàntic, proporcionar una pista perceptiva equivalent quan sigui viable. Conservar original editable (text viu) i generar export final a camins per eliminar dependències de font quan es publiqui. Sanejar recursos importats (sense scripts, links externs, fonts externes ni HTML arbitrari).

## 9. Verificacions i límits (VIS-10)

- Qa/CONTRASTOS.md i JSON: valors calculats de 38 combinacions funcionals Paper/Fosc, tots superen 4,5:1 o 3:1 segons l'ús. Els originals de marca no es canvien.
- Es comproven només combinacions explícites del sistema, no tots els criteris WCAG 2.2 AA del futur joc. Cal prova de contrast per a contingut semàntic singular, teclat, lector de pantalla, reflow a 320 px, zoom, estats reals, importació i diàlegs tècnics.
- Previsualització del catàleg HTML inclosa, revisió responsiva al navegador pendent: el motor local no està disponible. Recursos SVG i dimensions de PNG verificats per separat.
- Sense simulació de dades reals, jeroglífics publicats, cookies, xarxes ni analítica.
- Identitat original de producció nova [P]; validació formal de marca i revisió al dispositiu abans de marcar DEV-02.01/02 com a fet.

## 10. Drets i traçabilitat

GPL v3 per al futur codi i CC BY-NC-SA 4.0 Internacional per als jeroglífics; aquesta documentació no declara una llicència definitiva específica per a la marca i recursos UI (aprovar-la amb Òscar). El paquet no inclou cap material de tercers fora de les fonts OFL 1.1. No atribuir autoria humana directa a recursos generats amb assistència d'IA; el catàleg és una proposta original creada amb IA a partir de decisions editorials d'Òscar.

Documentació de base: AGENTS.md, DESXIFRA_GDD.md, DESXIFRA_VISUAL.md, DESXIFRA_EDITORIAL.md, DESXIFRA_TECHNICAL.md, ROADMAP.md v0.2. L'original de cada document continua intacte. W3C: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html i https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
