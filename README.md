<a id="introduction"></a>

<div align="center">

<img src="./assets/readme/hero.svg" alt="GAD — GUI · API · DEMO. De app die bewust kapot moet kunnen." width="100%"/>

<br/>

<a href="https://github.com/jaktestowac/gad-gui-api-demo/stargazers"><img src="https://img.shields.io/github/stars/jaktestowac/gad-gui-api-demo?style=for-the-badge&logo=github&logoColor=white&label=stars&labelColor=1a1033&color=b45309" alt="GitHub stars"/></a>
<a href="https://github.com/jaktestowac/gad-gui-api-demo/network/members"><img src="https://img.shields.io/github/forks/jaktestowac/gad-gui-api-demo?style=for-the-badge&logo=github&logoColor=white&label=forks&labelColor=1a1033&color=5b3fd6" alt="GitHub forks"/></a>
<a href="https://hub.docker.com/r/jaktestowac/gad"><img src="https://img.shields.io/docker/pulls/jaktestowac/gad?style=for-the-badge&logo=docker&logoColor=white&label=docker%20pulls&labelColor=1a1033&color=0369a1" alt="Docker pulls"/></a>
<a href="https://discord.gg/mUAqQ7FUaZ"><img src="https://img.shields.io/badge/discord-join%20us-5b3fd6?style=for-the-badge&logo=discord&logoColor=white&labelColor=1a1033" alt="Discord"/></a>

<a href="https://github.com/jaktestowac/gad-gui-api-demo/releases"><img src="https://img.shields.io/github/package-json/v/jaktestowac/gad-gui-api-demo?style=for-the-badge&label=version&labelColor=1a1033&color=c2185b" alt="Versie"/></a>
<a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-20%20%7C%2022-1b7f3b?style=for-the-badge&logo=nodedotjs&logoColor=white&labelColor=1a1033" alt="Node.js 20 | 22"/></a>
<a href="./LICENSE"><img src="https://img.shields.io/github/license/jaktestowac/gad-gui-api-demo?style=for-the-badge&labelColor=1a1033&color=c2185b" alt="Licentie"/></a>

<br/>

**🇳🇱 [Nederlands](./README.md)** &nbsp;·&nbsp; 🇬🇧 [English](https://github.com/jaktestowac/gad-gui-api-demo) &nbsp;·&nbsp; 🇵🇱 [Polski](https://github.com/jaktestowac/gad-gui-api-demo)

<br/>

### 🦎 Een speelveld voor testers, vol bewust ingebouwde bugs 🐛

<sub>GUI · REST API · WebSockets · Swagger · feature flags · bug flags · games · en enkele <b>serieuze designfouten</b>. Kun jij ze vinden? 😉</sub>

</div>

<img src="./assets/readme/divider.svg" width="100%" alt=""/>

## ⚡ Snel aan de slag

```bash
git clone https://github.com/jaktestowac/gad-gui-api-demo.git
cd gad-gui-api-demo
npm i
npm run start
```

> [!IMPORTANT]
> Open **[http://localhost:3000](http://localhost:3000)** en begin met testen en automatiseren in **🦎 GAD**.
>
> Voorkeur voor containers? &nbsp;`docker run -p 3000:3000 -d jaktestowac/gad`

<img src="./assets/readme/stats.svg" width="100%" alt="GAD in cijfers"/>

## 🧭 Inhoud

<table>
<tr>
<td valign="top">

**🚀 Verkennen**

- [Wat is GAD?](#-wat-is-gad)
- [Moduleoverzicht](#moduleoverzicht)
- [Functionaliteit](#-functionaliteit)

</td>
<td valign="top">

**🛠️ Uitrollen**

- [Lokaal](#-lokaal-uitrollen) *(aanbevolen)*
- [CLI-opties](#cli-opties)
- [Docker](#-uitrollen-met-een-docker-image)
- [Render](#uitrollen-op-render)
- [Glitch](#-uitrollen-op-glitch-verouderd) *(verouderd)*

</td>
<td valign="top">

**💚 Community**

- [Happy Automation!](#-happy-automation)
- [Contact en support](#-contact-en-support)
- [Leermateriaal](#-leermateriaal)

</td>
</tr>
</table>

<img src="./assets/readme/divider.svg" width="100%" alt=""/>

<a id="-wat-is-gad"></a>

## 🦎 Wat is GAD?

**GAD** is uitsluitend ontwikkeld voor testdoeleinden. Het is een full-stack sandbox waarin een grafische interface, REST API, geïntegreerde Swagger-documentatie en verschillende toepassingsdomeinen samenkomen. De app bevat bewust **deliberate bugs** 🐛 en uitdagingen die aansluiten bij de complexiteit van praktijkprojecten.

GAD is geschikt voor:

| 🎯 | Doelgroep of toepassing |
| :-: | :-- |
| 🧑‍💻 | **Testautomatisering leren** met Playwright, Cypress, Selenium, Postman, Supertest, enzovoort |
| 🔍 | **QA-technieken verfijnen**: exploratory testing, bug hunting en API-contractcontroles |
| 🏗️ | **Frameworks bouwen** voor realistische applicaties met meerdere domeinen |
| 🎤 | **Workshops en interviews**: reproduceerbare datasets en bugs die aan of uit kunnen staan |

<a id="moduleoverzicht"></a>

## 🗺️ Moduleoverzicht

<div align="center">
<img src="./assets/readme/modules.svg" width="100%" alt="GAD moduleoverzicht"/>
</div>

<a id="-functionaliteit"></a>

## ✨ Functionaliteit

<table>
<tr>
<td width="50%" valign="top">

### 📝 Testers Blog

Het hoofdonderdeel van de app.

- **Resources**: artikelen, users, comments, labels, bookmarks en flashposts
- **Engagement**: likes, comments en tags
- **Inzicht**: statistieken en charts
- **Authentication** en **authorization** met user roles

</td>
<td width="50%" valign="top">

### 🧪 Practice Pages

Meer dan 180 oefeningpagina's:

- Iframes, file uploads en drag & drop
- Dynamische elementen, banners en pop-ups
- 2-factor authentication en captcha
- Labels, surveys en front-end- en back-endlogica
- Veel andere uitdagende widgets

</td>
</tr>
<tr>
<td valign="top">

### 🧩 Sub-applicaties

Volledige miniproducten voor end-to-endtesting:

- 📚 **Book Shop**: catalogus, orders, payments en roles
- 🎓 **Learning**: courses, lessons, progress en certificates
- 💬 **GadTalk**: social network met feeds en followers
- 🐞 **Bug Hatch**: issue tracker met analytics
- 📈 **Projects**: dashboards en ROI-calculators

</td>
<td valign="top">

### 🎮 Games Arcade

Meer dan 25 games met scores en highscores:

- Sudoku, Minesweeper, Maze en Hangman
- Tic-tac-toe, hot-seat, bot en API-driven versies
- Quiz, Memorizer, Pong, Bug Eater en Regex Challenge
- Geschikt voor het testen van canvas, timing en state

</td>
</tr>
<tr>
<td valign="top">

### ⚙️ Dynamische configuratie

Pas de applicatie eenvoudig aan vanuit de UI:

- 🚩 **Feature flags**: functionaliteit in- of uitschakelen
- 🐛 **Bug flags**: bugs indien nodig inschakelen
- 🔒 **Read-only mode**, aangepaste poort en SSL
- 🗃️ Meerdere **datasets**, van tiny en big tot empty en interview

</td>
<td valign="top">

### 🛠️ Admin Backoffice en API

- 💾 **Database reset / restore** via REST endpoints
- 🧮 **SQL playground** voor het proberen van queries
- 📘 **Swagger-documentatie** voor de volledige API
- ⚡ Back-end met **REST** en **WebSockets**
- 🛰️ Losse **microservices**, waaronder QR, hasher, URL shortener en GraphQL todo

</td>
</tr>
</table>

<img src="./assets/readme/divider.svg" width="100%" alt=""/>

## 🚀 Uitrollen

| Methode | Geschikt voor | Status |
| :-- | :-- | :-: |
| 💻 [Lokaal](#-lokaal-uitrollen) | Dagelijks leren en ontwikkelen | ✅ **Aanbevolen** |
| 🐋 [Docker](#-uitrollen-met-een-docker-image) | Lokale uitvoeringen en CI/CD-pipelines | ✅ |
| ☁️ [Render](#uitrollen-op-render) | Eenvoudige cloud-demo | ⚠️ Gedeeltelijk |
| 🎏 [Glitch](#-uitrollen-op-glitch-verouderd) | – | ❌ Verouderd |

<a id="-lokaal-uitrollen"></a>

### 💻 Lokaal uitrollen

**Vereisten**

- Node.js geïnstalleerd, getest met **v20** en **v22**
- Git geïnstalleerd

#### Eerste gebruik

1. Open de hoofdmap van het project in `cmd` of de terminal.
2. Clone het repository:
   ```bash
   git clone ...
   ```
3. Installeer de modules:
   ```bash
   npm i
   ```
4. Start GAD:
   ```bash
   npm run start
   ```

De applicatie is beschikbaar op `http://localhost:3000`.

#### Versie bijwerken

<details>
<summary><b>📦 ZIP-package gebruiken</b></summary>

1. Download het repository als ZIP.
2. Pak het bestand uit en vervang je lokale GAD-map.
3. Voer `npm i` uit in de hoofdmap.
4. Start GAD met `npm run start`.

</details>

<details>
<summary><b>🌿 Een gekloonde repository gebruiken</b></summary>

1. Open de hoofdmap van het project.
2. Haal de laatste wijzigingen op met `git pull`.
3. Voer `npm i` uit.
4. Start GAD met `npm run start`.

</details>

<details>
<summary><b>♻️ Lokale wijzigingen gebruiken, bijvoorbeeld in de database</b></summary>

Je kunt alle lokale wijzigingen verwijderen en vervolgens de nieuwe versie ophalen. Hierbij **gaan alle lokale wijzigingen en gegevens verloren**.

1. Open de hoofdmap van het project.
2. Voer uit:
   ```bash
   git reset --hard HEAD
   git pull
   ```
3. Voer `npm i` uit.
4. Start GAD met `npm run start`.

</details>

<a id="cli-opties"></a>

### ⌨️ CLI-opties

> [!TIP]
> De CLI (Command Line Interface) laat je via commando's in de terminal met de applicatie communiceren.

| Optie | Beschrijving |
| :-- | :-- |
| `READ_ONLY=1` | Start in read-only mode. Alle `POST`, `PUT` en `PATCH` requests worden uitgeschakeld, behalve login. |
| `PORT=3001` | Start op de gekozen poort. GAD gebruikt standaard poort `3000`. |
| `DB="db_name"` | Gebruik het gekozen databasebestand. GAD gebruikt standaard `db.json`. Voorbeeld in PowerShell: `$env:DB="db-base-big"; npm run start` |

> [!WARNING]
> Omgevingsvariabelen die in de terminal zijn ingesteld, worden door de applicatie gebruikt. Verwijder ongewenste omgevingsvariabelen voordat je GAD start zonder opties.

**Voorbeelden voor het starten met CLI-opties:**

<table>
<tr><th>PowerShell</th><th>Bash</th><th>Windows Cmd</th></tr>
<tr>
<td>

```powershell
$env:PORT=3001; npm run start
```

</td>
<td>

```bash
PORT=3001 npm run start
```

</td>
<td>

```bat
set PORT=3001 && npm run start
```

</td>
</tr>
</table>

<a id="-uitrollen-met-een-docker-image"></a>

### 🐋 Uitrollen met een Docker image

Deze methode kan lokaal en in CI/CD-diensten worden gebruikt, zoals GitHub Actions en GitLab CI.

**Vereiste:** de nieuwste Docker-versie.

Start de nieuwste image:

```bash
docker run -p 3000:3000 -d jaktestowac/gad
```

Of start een specifieke versie:

```bash
docker run -p 3000:3000 -d jaktestowac/gad:2.5.5
```

De applicatie draait daarna op `http://localhost:3000/`.

Meer informatie en images: [🐋 hub.docker.com/r/jaktestowac/gad](https://hub.docker.com/r/jaktestowac/gad)

<a href="https://hub.docker.com/r/jaktestowac/gad/tags"><img src="https://img.shields.io/docker/v/jaktestowac/gad?sort=semver&style=for-the-badge&logo=docker&logoColor=white&label=latest%20image&labelColor=1a1033&color=0369a1" alt="Nieuwste Docker image"/></a>
<a href="https://hub.docker.com/r/jaktestowac/gad"><img src="https://img.shields.io/docker/pulls/jaktestowac/gad?style=for-the-badge&logo=docker&logoColor=white&label=pulls&labelColor=1a1033&color=0369a1" alt="Docker pulls"/></a>
<a href="https://hub.docker.com/r/jaktestowac/gad/tags"><img src="https://img.shields.io/docker/image-size/jaktestowac/gad/latest?style=for-the-badge&logo=docker&logoColor=white&label=image%20size&labelColor=1a1033&color=5b3fd6" alt="Docker image-grootte"/></a>

<a id="uitrollen-op-render"></a>

### ☁️ Uitrollen op Render

Render is een PaaS die lijkt op Heroku en een gratis tier biedt. Via een deploy-knop kan GAD in één keer worden geïnstalleerd.

1. Maak een gratis account aan op `https://dashboard.render.com/register`.
2. Klik na registratie op de deploy-knop:

   [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/jaktestowac/gad-gui-api-demo)

3. Geef de app een naam.
4. Klik op `Apply`.
5. Wacht tot de deployment gereed is en open het project `GUI API Demo`.
6. Open de applicatie via de link onder de projectnaam en het repository.
7. Geniet van maximaal 750 gratis service-uren per maand.

> [!NOTE]
> GAD werkt mogelijk niet volledig op Render vanwege platformbeperkingen. Er wordt gewerkt aan de hoogst mogelijke compatibiliteit.

<a id="-uitrollen-op-glitch-verouderd"></a>

### 🎏 Uitrollen op Glitch (verouderd)

> [!WARNING]
> **Deze deploymentmethode is verouderd en wordt niet meer aanbevolen.**
>
> Glitch heeft het [platformbeleid](https://blog.glitch.com/post/changes-are-coming-to-glitch/) aangepast. Deze methode werkt mogelijk niet meer zoals verwacht. Gebruik liever een andere deploymentmethode.

<details>
<summary>Verouderde instructies</summary>

<br/>

~~Geen account nodig, maar het project wordt na 5 dagen verwijderd.~~

~~Na het klikken op de knop hieronder duurt het één à twee minuten voordat de deployment gereed is.~~

~~[![Remix on Glitch](https://cdn.glitch.me/2703baf2-b643-4da7-ab91-7ee2a2d00b5b%2Fremix-button-v2.svg)](https://glitch.com/edit/#!/import/github/jaktestowac/gad-gui-api-demo)~~

~~Klik op de onderste knop `🔎 PREVIEW` en kies `👯 Preview in a new window` om de website te openen.~~

</details>

<img src="./assets/readme/divider.svg" width="100%" alt=""/>

<a id="-happy-automation"></a>

## 🎉 Happy Automation!

Hopelijk heb je veel plezier met het testen en automatiseren van deze applicatie. De uitdagingen en functionaliteit zijn ontworpen om je testvaardigheden te ontwikkelen én om te leren door te doen.

Heb je verbeterideeën of kom je een probleem tegen? Open dan een issue in ons [GitHub repository](https://github.com/jaktestowac/gad-gui-api-demo/issues). Je feedback helpt GAD voor iedereen beter te maken.

📢 We kijken uit naar je bijdragen. Veel plezier met testen! 🦎

<a id="-contact-en-support"></a>

## 📞 Contact en support

<div align="center">

<a href="https://jaktestowac.pl"><img src="https://img.shields.io/badge/website-jaktestowac.pl-007c91?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=1a1033" alt="Website"/></a
</div>

- 📧 **Support**: kijk op onze website voor contactgegevens

<a id="-leermateriaal"></a>

## <div align="center">
<a href="https://aitesters.pl">
<img src="./assets/aitesters-header-photo.jpg" alt="AI Testers Logo" height="400"/>
</a>
</div>

Versterk je vaardigheden door AI-kennis te combineren met populaire tools in de IT-sector.
Ontdek hoe je met AI sneller werkt en een professioneel testautomatiseringsframework bouwt. 😉

- [AI_Testers](https://aitesters.pl) - Hoofdpagina van het AI_Testers-programma
- [AI_Testers LinkedIn](https://www.linkedin.com/company/aitesters) - Volg ons op LinkedIn

### 🇬🇧 Engelse resources

- [VS Code Extensions](https://marketplace.visualstudio.com/publishers/jaktestowac-pl) - Onze gratis Playwright-plugins

_PS. Volg onze [website](https://jaktestowac.pl) en [GitHub](https://github.com/jaktestowac) voor meer resources en updates._

<img src="./assets/readme/divider.svg" width="100%" alt=""/>

<div align="center">

<img src="./assets/gad-header.png" alt="GAD" width="120"/>

**Ondersteund door het team van [jaktestowac.pl](https://www.jaktestowac.pl)** 💚❤️

[🔝 Terug naar boven](#introduction)

</div>
