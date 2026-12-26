# Desxifra · Posada en viu
26/12/2026

**Alfa pública:** https://sarok8.github.io/desxifra/ — demostracions, no llançament oficial.
El banc és privat, a `sarok8/desxifra-studio`. No pujar-hi el banc al repositori públic.

## 1. Activar la bústia privada de retorn (una vegada)

1. Crea un compte d'administrador i un formulari a [Formspree](https://formspree.io/). El compte és només per a l'equip editorial, no per als jugadors. Configura la recepció privada dels avisos i verifica les notificacions.
2. Copia l'identificador de l'endpoint `https://formspree.io/f/IDENTIFICADOR` (només IDENTIFICADOR). No cal una clau secreta.
3. Al [repositori públic](https://github.com/sarok8/desxifra/settings/variables/actions): Settings → Secrets and variables → Actions → Variables → New repository variable. Nom: `DESXIFRA_FEEDBACK_FORM_ID`; valor: l'identificador.
4. [Actions](https://github.com/sarok8/desxifra/actions) → Desxifra alfa · GitHub Pages → Run workflow → main. Espera que build i deploy siguin verds.
5. Obre l'alfa, prem «Avisa d’un problema», envia un avís de prova i confirma que apareix a la bústia privada. Sense identificador configurat, el joc només permet copiar l'avís i indica que no l'ha enviat.

No es demana nom, correu, compte, resposta ni estadístiques. Només s'envien identificador, revisió, nivell, data del repte, motiu i comentari voluntari; Formspree pot tractar dades tècniques de connexió. No incloure dades personals als comentaris. Si no hi ha connexió, es pot reintentar o copiar l'avís. El formulari no modifica reptes automàticament: l'equip editorial revisa el motiu i versió i registra les correccions; una dificultat inadequada requereix revisió humana. El proveïdor de formulari és una decisió de producció substituïble.

## 2. Revisió abans del llançament real

- Validar els 170 candidats restants del banc (169 ordinaris i 1 de traspàs; 196 ordinaris ja aprovats editorialment).
- Provar una mostra de cada nivell amb persones i documentar el calibratge; revisar calendari, festivitats, drets i revisions. Les adaptacions de referència amb drets pendents queden excloses.
- Fixar la data del primer repte i preparar el calendari privat de 365 dies (366 si inclou un 29 de febrer).
- Comprovar instal·lació i joc offline en mòbil real, persistència/portabilitat de dades, accessibilitat i recepció real dels avisos. Proves de navegador i unitàries superades, però no substitueixen aquestes proves. Analítica anònima i sons opcionals encara pendents.
- Autorització explícita d'Òscar abans d'activar el llançament.

## 3. Activar la publicació diària (només quan el punt 2 sigui complet)

1. Segueix la [guia privada de publicació](https://github.com/sarok8/desxifra-studio/blob/main/publication/README.md): prepara i valida el calendari. Posa `publicationAuthorized: true` només després de l'autorització.
2. Crea un fine-grained personal access token a GitHub amb permís Contents: Read and write **només** al repositori públic desxifra. Desa'l al repositori **privat** Settings → Secrets and variables → Actions → Secrets → New repository secret: `DESXIFRA_PUBLICATION_TOKEN`. No comparteixis el token.
3. Al mateix repositori privat, crea la variable Actions `DESXIFRA_PUBLICATION_ENABLED` amb valor `true`. Abans d'aquest pas l'automatització no executa el publicador.
4. El publicador privat intenta publicar a les 00.00 (Europe/Madrid) i reintenta a les 00.20 i 01.15. Actions i Pages poden arribar amb retard, per tant les 00.00 són l'objectiu, no una garantia. Es pot executar manualment des d'Actions. Només s'exporten reptes amb data ja arribada. El workflow del joc construeix l'arxiu públic; en mode real les demostracions no compten.
5. Verifica el repte a l'URL pública i a Actions dels dos repositoris. Si hi ha error, desactiva la variable privada fins a resoldre'l. No copiis el banc anual al públic.

GitHub Pages ja està activat (Settings → Pages → Source: GitHub Actions). No cal tornar-lo a activar. La compilació rebutja contingut futur i el publicador manté l'arxiu històric.

## Referències
- [GitHub Pages: font de publicació](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Actions: desplegaments i horaris](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions)
- [GitHub Actions: secrets](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions)
- [Formspree: enviaments AJAX](https://help.formspree.io/hc/en-us/articles/360013470814-Submit-forms-with-JavaScript-AJAX)
