# Portfolio – WPFW

Voor opdracht 3 heb ik een backend gemaakt voor mijn portfolio met ASP.NET Core Web API (.NET 10).

Met deze API kan ik projecten en blogposts toevoegen, bekijken, aanpassen en verwijderen. De gegevens worden opgeslagen in SQL Server met EF Core. Bij opdracht 3 was mijn website nog niet gekoppeld aan de API en testte ik de backend via Swagger.

Voor opdracht 4 heb ik de API beveiligd met ASP.NET Core Identity. Gebruikers kunnen zich registreren en inloggen. Ik heb ook rollen toegevoegd en de API getest met xUnit.

Voor opdracht 5 heb ik mijn portfolio omgezet naar React met Vite en gekoppeld aan de bestaande backend. Projecten en blogposts worden nu rechtstreeks uit de database opgehaald en op mijn website getoond. Als ik ben ingelogd als Editor of Admin, kan ik deze ook via de website toevoegen, aanpassen en verwijderen.

Mijn oude website staat nog in de hoofdmap van Portfolio. De React-versie staat in de map frontend.

## Wat heb je nodig?

- .NET 10 SDK (ik heb versie 10.0.403 gebruikt)
- SQL Server Express
- Windows-authenticatie voor SQL Server
- SSMS om de database te bekijken en testrollen toe te kennen
- De EF Core CLI-tool dotnet-ef voor de migraties
- Node.js en npm
- VS Code of een andere code-editor

## Hoe heb ik het ingedeeld?

Ik heb gekozen voor controllers en de code verdeeld in verschillende mappen. Zo heeft ieder onderdeel zijn eigen taak en blijft de code overzichtelijk.

PortfolioApi bevat de backend van mijn website.

- Controllers: ontvangen de aanvragen en geven een antwoord terug.
- Services: voeren de acties uit, zoals toevoegen en verwijderen.
- Data: bevat PortfolioDbContext voor de database.
- Entities: de gegevens die in de database worden opgeslagen.
- Dtos: de gegevens die de API ontvangt en teruggeeft.
- Migrations: bevat de databasewijzigingen van EF Core.
- Properties: instellingen voor het starten van de API.
- Program.cs: stelt de API, services, Identity en database in.

PortfolioApi.Tests bevat mijn xUnit-tests.

Voor opdracht 5 heb ik de map frontend toegevoegd. Binnen deze map heb ik de React-code ook verdeeld over verschillende mappen.

- api: bevat de functies waarmee React aanvragen naar de backend stuurt.
- auth: bevat AuthContext, waarin ik de inlogstatus en rollen bijhoud.
- components: bevat herbruikbare onderdelen, zoals kaarten, formulieren en de navigatiebalk.
- pages: bevat de verschillende pagina's van mijn website.
- App.jsx: bevat de routes en algemene indeling van de applicatie.
- main.jsx: het startpunt van React.
- public: bevat mijn afbeeldingen en CSS.
- vite.config.js: bevat de instellingen van Vite en de proxy.
- package.json: bevat de benodigde packages en scripts.

## SQL Server en de database

Bij opdracht 3 gebruikte ik een database met de naam PortfolioDb op SQL Server Express. Daarvoor gebruikte ik EnsureCreated() in Program.cs.

Voor opdracht 4 heb ik een aparte database gemaakt met de naam PortfolioDbOpdracht4Migrations. Hiervoor gebruik ik EF Core Migrations in plaats van EnsureCreated(). Mijn oude database blijft bestaan.

Voor opdracht 5 gebruik ik dezelfde database als bij opdracht 4.


Dit is een voorbeeld van het verbindingsgedeelte. Andere instellingen in het bestand kunnen blijven staan. Als SQL Server op een andere servernaam draait, moet je Server aanpassen.


Als dotnet ef niet wordt herkend, kan ik de tool eerst installeren:

```powershell
dotnet tool install --global dotnet-ef --version 10.0.14
```

De migraties maken de tabellen voor projecten en blogposts aan, maar ook de Identity-tabellen, zoals AspNetUsers, AspNetRoles en AspNetUserRoles.

In __EFMigrationsHistory houdt EF Core bij welke migraties zijn uitgevoerd.

In SSMS vind ik de tabellen onder:

Databases → PortfolioDbOpdracht4Migrations → Tables

## Hoe start je de API?

Open de hoofdmap Portfolio in VS Code en voer in de terminal uit:

```powershell
dotnet restore .\PortfolioApi\PortfolioApi.csproj
dotnet run --project .\PortfolioApi\PortfolioApi.csproj --launch-profile http
```

Als de API is gestart, kun je Swagger openen op:

`http://localhost:5168/swagger`

Dit adres hoort bij mijn lokale startinstellingen. Als de terminal een andere poort laat zien, moet je die poort gebruiken.

Met Ctrl + C stop je de API weer.

## Hoe start je de React-frontend?

Laat de API draaien en open een tweede terminal vanuit de hoofdmap Portfolio.

Voer de volgende opdrachten uit:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Daarna kun je de website openen op:

`http://localhost:5173`

Ik gebruik npm.cmd omdat PowerShell op mijn computer het uitvoeren van npm.ps1 blokkeert. Als je deze beperking niet hebt, kun je ook npm install en npm run dev gebruiken.

De frontend en backend moeten allebei draaien om de website volledig te kunnen gebruiken.

## Hoe heb ik React gekoppeld aan de backend?

Mijn React-applicatie draait lokaal op poort 5173 en mijn backend op poort 5168.

In vite.config.js heb ik een proxy ingesteld. Wanneer React een aanvraag stuurt naar bijvoorbeeld /api/Projects, stuurt Vite deze aanvraag door naar mijn ASP.NET-backend.

Hierdoor hoef ik niet bij iedere aanvraag het volledige adres van de backend te schrijven.

Als ik de poort van mijn backend verander, moet ik ook de proxy-instelling aanpassen.

De aanvragen naar de backend staan in aparte JavaScript-bestanden in de map api. Ik heb hiervoor onder andere projects.js, blogposts.js, auth.js en client.js gemaakt.

In client.js heb ik een algemene functie gemaakt waarmee ik HTTP-verzoeken naar de API kan sturen. Hierdoor hoef ik niet bij iedere aanvraag dezelfde code opnieuw te schrijven.

## Wat kan de API doen?

Voor projecten heb ik de volgende routes:

- GET /api/Projects: alle projecten bekijken.
- GET /api/Projects/{id}: één project bekijken.
- POST /api/Projects: een project toevoegen.
- PUT /api/Projects/{id}: een project aanpassen.
- DELETE /api/Projects/{id}: een project verwijderen.

Voor blogposts heb ik dezelfde acties:

- GET /api/Blogposts: alle blogposts bekijken.
- GET /api/Blogposts/{id}: één blogpost bekijken.
- POST /api/Blogposts: een blogpost toevoegen.
- PUT /api/Blogposts/{id}: een blogpost aanpassen.
- DELETE /api/Blogposts/{id}: een blogpost verwijderen.

Bij toevoegen krijg ik 201 Created. Bij ophalen krijg ik 200 OK. Bij aanpassen en verwijderen krijg ik 204 No Content.

Als een ID niet bestaat, krijg ik 404 Not Found. Bij ongeldige invoer kan ik 400 Bad Request terugkrijgen.

## Hoe heb ik React gebruikt?

Ik heb mijn website verdeeld in verschillende pagina's en componenten. Hierdoor hoef ik niet steeds dezelfde HTML en JavaScript te schrijven.

Met React Router heb ik de volgende routes gemaakt:

- / voor de homepage.
- /projects voor het projectenoverzicht.
- /projects/:id voor de detailpagina van een project.
- /blogposts voor het blogoverzicht.
- /blogposts/:id voor de detailpagina van een blogpost.
- /login voor inloggen.
- /register voor registreren.

Met React Router kan ik tussen de pagina's wisselen zonder de hele website opnieuw te laden.

Ik gebruik bijvoorbeeld ProjectCard om een project te tonen. Via props geef ik de gegevens van het project door aan het component.

Met useState houd ik gegevens bij die kunnen veranderen, zoals de inhoud van een formulier, de opgehaalde projecten en foutmeldingen.

Met useEffect haal ik de gegevens op wanneer een pagina wordt geopend of wanneer de gegevens opnieuw moeten worden geladen.

Ik heb ook verschillende meldingen toegevoegd voor wanneer gegevens nog worden geladen, wanneer er geen gegevens zijn of wanneer er iets misgaat.

Bij de detailpagina's gebruik ik AbortController. Hiermee kan ik een oude aanvraag stoppen wanneer de gebruiker naar een ander project of een andere blogpost gaat. Ik controleer ook of de opgehaalde gegevens bij het huidige ID horen.

## Hoe werkt het ophalen van projecten?

Als ik mijn projectenpagina open, roept ProjectsPage de functie getProjects aan uit projects.js.

Het verzoek gaat als volgt:

ProjectsPage → projects.js → Vite-proxy → ProjectsController → ProjectService → PortfolioDbContext → SQL Server

De gegevens worden uit de database opgehaald en via de API teruggestuurd als JSON.

React slaat deze gegevens op in de state en gebruikt ProjectCard om ieder project te tonen.

De controller praat dus niet zelf rechtstreeks met de database. Daarvoor gebruik ik de service en PortfolioDbContext.

Voor deze GET-aanvraag hoeft de gebruiker niet ingelogd te zijn.

## Hoe werkt het toevoegen van een project?

Wanneer ik als Editor of Admin ben ingelogd, kan ik een formulier openen om een project toe te voegen.

ProjectForm verzamelt de gegevens van het formulier en geeft deze door aan ProjectsPage. Vervolgens wordt createProject aangeroepen.

Het verzoek gaat als volgt:

ProjectForm → ProjectsPage → createProject → apiRequest → Vite-proxy → ASP.NET Core API → ProjectsController → ProjectService → PortfolioDbContext → SQL Server

Bij deze aanvraag worden de gegevens als JSON verstuurd. De browser stuurt ook de authenticatiecookie mee.

Identity gebruikt de cookie om te controleren welke gebruiker is ingelogd. Daarna controleert de policy CanManageContent of de gebruiker de rol Editor of Admin heeft.

Als de gebruiker de juiste rechten heeft en de invoer geldig is, wordt het project opgeslagen in SQL Server.

De API geeft daarna 201 Created terug. React haalt de projecten opnieuw op, zodat het nieuwe project meteen zichtbaar wordt.

Ook na het verversen van de pagina blijft het project aanwezig, omdat het in de database is opgeslagen.

## Registratie en inloggen

Voor opdracht 4 heb ik AuthController toegevoegd. Deze controller heeft vier routes:

- POST /api/Auth/register voor registreren.
- POST /api/Auth/login voor inloggen.
- POST /api/Auth/logout voor uitloggen.
- GET /api/Auth/me voor het ophalen van de ingelogde gebruiker.

Bij registratie geef ik een e-mailadres en wachtwoord op. Identity controleert de gegevens en slaat het wachtwoord op als een hash. Een nieuw account krijgt automatisch de rol Gast.

Bij het inloggen controleert SignInManager het wachtwoord. Als dat klopt, krijgt de gebruiker een authenticatiecookie.

Via /api/Auth/me kan ik controleren met welk account ik ben ingelogd en welke rollen dat account heeft.

Voor opdracht 5 heb ik registratie en inloggen ook op mijn React-website toegevoegd.

Ik gebruik AuthContext om op verschillende plaatsen in mijn applicatie te kunnen controleren welke gebruiker is ingelogd en welke rollen deze heeft.

Wanneer ik de pagina ververs, vraagt React via /api/Auth/me opnieuw de gegevens van de ingelogde gebruiker op. Hierdoor hoef ik niet opnieuw in te loggen zolang mijn cookie geldig is.

Bij het uitloggen wordt de sessie beëindigd en worden de beheerknoppen niet meer getoond.

In client.js gebruik ik credentials: 'include', zodat de browser de cookie kan meesturen bij aanvragen naar de API.

Ik sla geen wachtwoorden of authenticatietokens op in localStorage of sessionStorage.

## Rollen en beveiliging

Ik gebruik drie rollen:

- Gast: kan projecten en blogposts bekijken.
- Editor: kan projecten en blogposts bekijken, toevoegen, aanpassen en verwijderen.
- Admin: heeft voor deze API dezelfde schrijfrechten als Editor.

In Program.cs heb ik de policy CanManageContent gemaakt. Die staat alleen de rollen Editor en Admin toe.

In ProjectsController en BlogpostsController gebruik ik deze policy bij POST, PUT en DELETE. GET blijft openbaar.

In React controleer ik met AuthContext of de gebruiker beheerrechten heeft. Alleen Editor en Admin krijgen de knoppen voor toevoegen, aanpassen en verwijderen te zien.

Het verbergen van deze knoppen is niet genoeg om de applicatie te beveiligen. Iemand kan namelijk ook rechtstreeks een aanvraag naar de API sturen.

Daarom controleert de backend zelf de rechten bij iedere schrijfactie.

Als iemand niet is ingelogd en een beveiligde schrijfactie probeert uit te voeren, geeft de API 401 Unauthorized terug.

Een ingelogde Gast krijgt bij dezelfde actie 403 Forbidden.

In client.js heb ik voor deze situaties begrijpelijke foutmeldingen toegevoegd.

## Hoe maak je testaccounts aan?

Nieuwe gebruikers kunnen bij registratie niet zelf Editor of Admin kiezen.

Voor mijn lokale tests heb ik accounts eerst als Gast geregistreerd en daarna handmatig een extra rol gegeven in SSMS.

Registreer bijvoorbeeld de volgende drie accounts via React of Swagger:

- gast@example.com
- editor@example.com
- admin@example.com

Kies zelf een geldig wachtwoord voor ieder account. De wachtwoorden worden niet in de repository opgeslagen.

Het Gast-account hoeft niet aangepast te worden.

Voor de andere twee accounts open ik een nieuw queryvenster in SSMS en voer ik het volgende uit:

```sql
USE PortfolioDbOpdracht4Migrations;

-- Geef het testaccount de rol Editor.
INSERT INTO AspNetUserRoles (UserId, RoleId)
SELECT u.Id, r.Id
FROM AspNetUsers u
CROSS JOIN AspNetRoles r
WHERE u.NormalizedEmail = 'EDITOR@EXAMPLE.COM'
  AND r.NormalizedName = 'EDITOR'
  AND NOT EXISTS (
      SELECT 1 FROM AspNetUserRoles ur
      WHERE ur.UserId = u.Id AND ur.RoleId = r.Id
  );

-- Geef het testaccount de rol Admin.
INSERT INTO AspNetUserRoles (UserId, RoleId)
SELECT u.Id, r.Id
FROM AspNetUsers u
CROSS JOIN AspNetRoles r
WHERE u.NormalizedEmail = 'ADMIN@EXAMPLE.COM'
  AND r.NormalizedName = 'ADMIN'
  AND NOT EXISTS (
      SELECT 1 FROM AspNetUserRoles ur
      WHERE ur.UserId = u.Id AND ur.RoleId = r.Id
  );
```

Daarna log ik uit en opnieuw in, zodat de cookie de nieuwe rollen bevat.

Via GET /api/Auth/me controleer ik of de rol goed is toegevoegd.

Ik gebruik deze SQL alleen voor mijn lokale testaccounts.

## DTO's en validatie

Ik gebruik aparte DTO's voor het toevoegen, aanpassen en teruggeven van projecten en blogposts. Bij het toevoegen stuur ik zelf geen ID mee. Die wordt door SQL Server gemaakt.

Voor opdracht 5 heb ik extra validatie toegevoegd aan de Create- en Update-DTO's.

Met Required controleert de backend of verplichte velden zijn ingevuld. Met StringLength(150) controleert de backend of de titel maximaal 150 tekens bevat.

De titel, beschrijving en categorie van een project zijn verplicht. Bij een blogpost zijn de titel en inhoud verplicht.

De GitHub-URL van een project mag leeg blijven.

In React gebruik ik onder andere required, maxLength en type="url" om de invoer van de gebruiker te controleren.

De backend controleert de invoer ook, omdat iemand de controle in de browser kan omzeilen.

Wanneer de backend een validatiefout teruggeeft, haal ik de foutmelding op in client.js. Deze melding wordt vervolgens bij het formulier getoond.

Bij het verwijderen van een project of blogpost vraag ik eerst om een bevestiging.

## Wat moet ik nog regelen voordat de website online gaat?

Op dit moment draait mijn applicatie lokaal. Voordat ik de applicatie online zet, moet ik nog rekening houden met de beveiliging van de verbinding tussen React en de backend.

Ik moet HTTPS gebruiken, zodat de gegevens versleuteld worden verstuurd.

Voor de authenticatiecookie moet ik controleren of de instellingen Secure, HttpOnly en SameSite geschikt zijn voor de manier waarop ik de website ga hosten.

Met HttpOnly kan JavaScript de cookie niet rechtstreeks uitlezen. Met Secure wordt de cookie alleen via een beveiligde verbinding verstuurd.

Als de frontend en backend op verschillende origins draaien, moet ik CORS goed instellen. Hierbij moet ik alleen de juiste frontend-origin toestaan.

Ik moet ook rekening houden met CSRF. Omdat de browser de authenticatiecookie automatisch kan meesturen, bestaat het risico dat een andere website probeert om namens een ingelogde gebruiker een aanvraag uit te voeren.

Voor deployment moet ik daarom controleren welke CSRF-beveiliging nodig is en waar nodig antiforgery-tokens gebruiken.

De verbindingsgegevens van de productiedatabase en andere geheime instellingen mogen niet in de repository staan.

De Vite-proxy die ik nu gebruik is bedoeld voor lokale ontwikkeling. Bij deployment moet ik opnieuw bepalen hoe de frontend en backend met elkaar communiceren.

Deze onderdelen moeten nog gecontroleerd en ingericht worden voordat de applicatie online wordt gezet.

## Testen

Bij opdracht 3 heb ik alle endpoints getest in Swagger. Eerst heb ik een project en blogpost toegevoegd, daarna opgehaald en aangepast.

Daarna heb ik de API opnieuw gestart en gecontroleerd of de aangepaste gegevens er nog waren. Als laatste heb ik de items verwijderd en met GET gecontroleerd dat ik 404 terugkreeg.

Voor opdracht 4 heb ik naast de Swagger-tests ook een apart xUnit-testproject gemaakt: PortfolioApi.Tests.

Deze tests starten de API met WebApplicationFactory en gebruiken een tijdelijke SQLite-database. Daardoor veranderen ze niets aan mijn normale SQL Server-database.

Ik heb de tests verdeeld over de volgende bestanden:

- ProjectsTests.cs en BlogpostsTests.cs controleren de openbare GET-routes, onbekende ID's en beveiligde POST-routes.
- AuthTests.cs controleert registratie, inloggen en de rechten van Gast.
- CrudAuthorizationTests.cs controleert de rechten van Editor en Admin en of toevoegen, aanpassen en verwijderen werken.
- AuthValidationTests.cs controleert ongeldige invoer, rollen en het gebruik van de authenticatiecookie.

Mijn tests gebruiken Arrange, Act en Assert. Ik controleer niet alleen de statuscodes, maar bij de CRUD-tests ook of de gegevens daadwerkelijk zijn toegevoegd, aangepast of verwijderd.

Mijn testset bestaat uit 27 tests. Hiermee controleer ik onder andere de statuscodes 200, 201, 204, 400, 401, 403 en 404.

Voor opdracht 5 heb ik de bestaande tests opnieuw uitgevoerd om te controleren of de wijzigingen geen problemen hebben veroorzaakt in de backend.

Daarnaast heb ik via de React-website getest of ik projecten en blogposts kan toevoegen, bekijken, aanpassen en verwijderen.

Ik heb ook registratie, inloggen, uitloggen, de verschillende rollen, het behouden van de sessie na het verversen van de pagina en de validatie van formulieren getest.

## Hoe voer je de backendtests uit?

Vanuit de hoofdmap Portfolio voer ik het volgende uit:

```powershell
dotnet test .\PortfolioApi.Tests\PortfolioApi.Tests.csproj
```

Het resultaat van mijn laatste test op 4 december 2026:

```text
PortfolioApi.Tests test net10.0 succeeded (8,7s)

Test summary: total: 27, failed: 0, succeeded: 27, skipped: 0, duration: 8,6s

Build succeeded in 15,0s
```

Alle 27 bestaande backendtests zijn geslaagd.

## Hoe maak je een productiebuild van React?

Vanuit de hoofdmap Portfolio voer ik het volgende uit:

```powershell
cd frontend
npm.cmd run build
```

Hiermee maakt Vite een productieversie van mijn React-applicatie. Deze wordt opgeslagen in de map frontend/dist.

Het resultaat van mijn laatste build op 4 december 2026:

```text
vite v8.4.1 building client environment for production...
109 modules transformed.
computing gzip size...
dist/index.html                  0.56 kB | gzip: 0.34 kB
dist/assets/index-BstL0diW.js   278.76 kB | gzip: 86.60 kB

built in 378ms
```

De React-build is geslaagd. De applicatie is hiermee nog niet online gepubliceerd.