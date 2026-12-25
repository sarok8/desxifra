# Desxifra — Sistema d'identitat visual

**Versió:** 0.2 · 25 de desembre de 2026  
**Estat:** direcció i sistema visual validats (D04 i D10); originals i especificacions de contrast pendents.
**Llegenda:** [V] validat explícitament · [P] proposta · [O] obert.

## 1. Marca i caràcter

| ID | Decisió [V] |
|---|---|
| D04.1 | Nom: Desxifra. |
| D04.2 | Estètica editorial contemporània. |
| D04.3 | Logotip B («La X»): marca tipogràfica en minúscules amb la X vermella. |
| D04.4 | Paleta A, editorial càlida. |
| D04.5 | Lema: Mira. Pensa. Desxifra. |

La X representa la incògnita, allò que cal descobrir. La marca vol ser recognoscible, sòbria i lúdica sense infantilitzar. No s'ha verificat la disponibilitat comercial del nom, el domini o altres usos de marca; el nom escollit és el nom del projecte.

**[P]** Descriptor funcional: «Un jeroglífic cada dia.» La fórmula «365 dies. 365 jeroglífics. En català.» pot servir en la comunicació del llançament; no forma part del lema validat i haurà de ser coherent amb l'edició i el calendari real.

## 2. Paleta cromàtica

Els quatre valors són [V]. Els noms i els usos proposats són [P].

| Token proposat | Color | Nom | Ús |
|---|---|---|---|
| `--paper` | `#F5F3EC` | Paper | Fons principal càlid. |
| `--ink` | `#202020` | Tinta | Text, logotip i gràfica de jeroglífics. |
| `--unknown` | `#D94C36` | Incògnita | X de marca, accent i interaccions destacades. |
| `--discovery` | `#337C66` | Descoberta | Confirmació i estat resolt. |

```css
:root {
  --paper: #F5F3EC;
  --ink: #202020;
  --unknown: #D94C36;
  --discovery: #337C66;
}
```

**[P]** Blanc i grisos derivats només com a superfícies auxiliars, vores i estats. Evitar que l'accent competeixi amb els elements que formen la resposta. El color no pot ser l'única manera de distingir estats. Verificar contrast de text, icones i control de focus; no assumir que el vermell és adequat per a text petit simplement perquè forma part de la marca.

## 3. Logotip i aplicacions

Direcció [V]: text `desxifra`, amb les lletres en Tinta i la X en Incògnita, sense afegir un punt final a la versió seleccionada. No hi ha encara un fitxer vectorial mestre de la marca.

**[P]** Aplicacions a desenvolupar:
- Marca horitzontal en una línia.
- Marca amb lema separat, si hi ha espai suficient.
- Variant A: lletra X vermella sobre Paper (secundària proposada).
- Icona principal d'aplicació i favicon [V]: X Paper sobre Incògnita.
- Variant C: X Incògnita sobre Tinta (secundària proposada); monocroma Paper sobre Tinta com a recurs addicional.
- Versions accessibles en diverses mides, incloent icona PWA.

**[V] D10.1–2:** Space Grotesk i icona B Incògnita, X Paper sobre fons vermell. Pendents: proporcions, espai de protecció, mida mínima, geometria i exportacions finals. Les anteriors previsualitzacions del fil són esbossos, no originals vectorials aprovats.

## 4. Sistema tipogràfic i compositiu

**[V] Space Grotesk** com a família principal. Cal obtenir els fitxers originals, verificar la llicència i cobertura catalana (ela geminada, accents i dièresi), definir pesos, interlineat, mida i fallback. No donar per validats els esbossos del fil.

Principis:
- Jeroglífic com a element dominant: pregunta clara al damunt, zona de composició generosa, resposta i accions a sota.
- Marges coherents, alineacions netes, pocs nivells de jerarquia i espai en blanc.
- Disseny primer per a mòbil, ampliable a tauleta i escriptori sense estirar el jeroglífic indefinidament.
- Contrast de lectura, mida real de les lletres i objectius tàctils còmodes.
- Evitar decoració que es pugui confondre amb pistes del jeroglífic.
- [V] Sense animacions; sons de confirmació opcionals (mai imprescindibles). [P] Desactivats inicialment fins que el jugador els activi; mecanisme accessible i recursos originals/no musicals o amb drets verificats.

## 5. Jerarquia de la pantalla Avui [P]

```text
desxifra                           Avui · Arxiu · El meu joc · Ajuda
────────────────────────────────────────────────────
Jeroglífic 001                          Dilluns
Nivell de dificultat

Pregunta introductòria

┌──────────────────────────────────────────────────┐
│                                                  │
│          COMPOSICIÓ DEL JEROGLÍFIC                │
│                                                  │
└──────────────────────────────────────────────────┘

La teva resposta
[ Escriu la resposta                              ]
[ Desxifra                                         ]

Pista única                              Abandonar

Missatge de feedback / explicació quan correspongui
────────────────────────────────────────────────────
```

No és un disseny final ni un joc implementat. El lema es pot reservar per a la informació de marca; el prototip no necessita repetir-lo en cada acció. Cal confirmar la posició del feedback perquè sigui immediatament perceptible, també amb lector de pantalla.

## 6. Catàleg mínim de components [P]

| Component | Estat/variants que cal dissenyar |
|---|---|
| Capçalera i navegació | Avui, Arxiu, El meu joc, Ajuda [V]; informació integrada a Ajuda [P]. |
| Metadades del repte | Data, número, nivell; efemèride si aporta context. |
| Plafó del jeroglífic | SVG o imatge, càrrega correcta, error i ampliació si cal. |
| Formulari | Buit, actiu, focus, resposta incorrecta, resolt. |
| Botó primari | «Desxifra»; habilitat i deshabilitat quan correspongui. |
| Pista | Disponible i revelada; una sola pista per repte. |
| Abandonament | Acció secundària i confirmació proposada. |
| Feedback | Error de resposta, encert, explicació i error tècnic. |
| Arxiu | Dates, cerca o filtres si són útils; estats inequívocs. |
| Calendari | Llegenda textual, estat visual i informació de cada data. |
| Estadístiques | Comptadors, ratxes i percentatges (sense rànquing). |
| Portabilitat | Exportar, importar, validar fitxer i donar feedback. |

**[V]** Set nivells amb una indicació discreta. [P] Text i set petites marques progressives, no confiar únicament en el color.

## 7. Llenguatge gràfic dels enigmes

**[V]** Minimalista, monocromàtic, ús del color només amb funció semàntica; dibuixos vectorials, geomètrics i sintètics. Els detalls següents són criteris de producció proposats.

- Dibuixos originals, siluetes o traços nets, evitant ambigüitats no intencionades.
- SVG preferent per a text, números, símbols, formes, composicions espacials i pictogrames vectorials. PNG/WebP si es justifica la importació rasteritzada.
- Dimensions i marges normalitzats; conservar el document editable quan sigui possible.
- Cap element ornamental dins de la composició si pot alterar-ne la lectura.
- El color és un recurs de l'enigma només quan té una funció editorial explícita.
- Revisió del gràfic en mida mòbil i amb ampliació.
- Descripció alternativa que presenti els elements i les seves relacions sense avançar la solució, comprovant que representa el mateix repte.

L'editor i els continguts comparteixen criteris visuals, però el taller no necessita la mateixa composició que el joc públic.

## 8. Decisions del sistema visual — D10 [V]

| ID | Decisió |
|---|---|
| D10.1 | Space Grotesk. |
| D10.2 | Icona principal B, X Paper sobre Incògnita. |
| D10.3 | Jeroglífics minimalistes, monocromàtics; color semàntic. |
| D10.4 | Dibuixos vectorials, geomètrics i sintètics. |
| D10.5 | Cantonades lleugerament arrodonides. |
| D10.6 | Mode fosc des de v1. |
| D10.7 | Sense animacions. |
| D10.8 | Sons opcionals de confirmació. |
| D10.9 | Set nivells amb indicació discreta. |
| D10.10 | Avui · Arxiu · El meu joc · Ajuda. |

[P] Mode Paper: fons #F5F3EC i tinta #202020; mode fosc: fons #202020 i tinta #F5F3EC, amb variants accessibles dels accents si cal. No invertir automàticament els colors semàntics del jeroglífic: preservar-ne la lectura (p. ex. plafó Paper en ambdós modes). Definir tokens semàntics i contrast verificat; no afirmar que les combinacions compleixen WCAG sense prova. [P] Dues vistes al calendari amb recuperacions i activitat real diferenciades, estat de repte amb text/icona, i vuit assoliments descoberts quan s'aconsegueixin (GDD D09). Dissenyar confirmació doble de reinici. Els sons opcionals no substituiran el feedback visual/textual.

| ID original | Estat v0.2 |
|---|---|
| V-P01 | Família validada; pesos, fitxers, llicència i cobertura pendents. |
| V-P02 | Icona B validada; originals vectorials i exportacions pendents. |
| V-P03 | Geometria i mode fosc validats; tokens, contrast, focus i mides pendents. |
| V-P04 | Navegació validada; wireframes i flux pendents. |
| V-P05 | Estil validat; plantilla base pendent. |
| V-P06 | Proves d'accessibilitat pendents. |
| V-O01 | Disponibilitat del nom i adreça oberta. |

Referències internes: [GDD](DESXIFRA_GDD.md), [manual editorial](DESXIFRA_EDITORIAL.md), [full de ruta](ROADMAP.md).

## Historial de versions

- **0.1 · 25/12/2026:** consolidació dels blocs 1–6; propostes identificades.
- **0.2 · 25/12/2026:** D10 validat; mode fosc, Space Grotesk, icona B, navegació, estil, absència d'animacions i sons opcionals incorporats.
