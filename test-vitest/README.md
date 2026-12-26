# Test server configureren

Deze map bevat de testconfiguratie voor de API-server. Instellingen kunnen op meerdere manieren worden opgegeven.

## Voorkeursvolgorde

1. Omgevingsvariabelen, bijvoorbeeld uit een `.env`-bestand of uit het systeem
2. Standaardwaarden

## Beschikbare configuratieopties

| Optie | Omgevingsvariabele | Standaardwaarde | Beschrijving |
|---|---|---|---|
| Host | `TEST_SERVER_HOST` | `localhost` | Serverhost |
| Poort | `TEST_SERVER_PORT` | `3002` | Serverpoort |
| Base URL | `TEST_SERVER_BASE_URL` | Automatisch gegenereerd | Volledige server URL |
| Start timeout | `TEST_SERVER_START_TIMEOUT` | `30000` | Wachttijd voor serverstart in milliseconden |
| Debug mode | `TEST_SERVER_DEBUG` | `false` | Schakelt uitgebreide logging in |

## Voorbeelden

### Omgevingsvariabelen gebruiken

Maak in de map `test-vitest` een `.env`-bestand:

```bash
# Kopieer het voorbeeld
cp env.example .env

# Pas de gewenste configuratie aan
TEST_SERVER_HOST=127.0.0.1
TEST_SERVER_PORT=3003
TEST_SERVER_DEBUG=true
```

### Instellingen via het systeem instellen

```bash
export TEST_SERVER_PORT=3003
export TEST_SERVER_DEBUG=true
npm test
```

Ook op één regel kan dit:

```bash
TEST_SERVER_PORT=3003 TEST_SERVER_DEBUG=true npm test
```

### Vooraf gedefinieerde scripts

Start de server met de standaardinstellingen:

```bash
npm run start-server
npm test
```

Gebruik een aangepaste poort:

```bash
npm run test:port-3003
npm run test:port-3004
```

Schakel debug mode in:

```bash
npm run test:debug
```

Gebruik een aangepaste host en poort:

```bash
npm run test:custom-host
```

Start de server op een andere poort:

```bash
npm run start-server:port-3003
```

### Programmatisch gebruiken

```javascript
import serverManager from './tests/helpers/server-manager.js'
import { updateConfig } from './config.js'

updateConfig('port', 3003)
updateConfig('host', '127.0.0.1')
updateConfig('debug', true)

const baseUrl = await serverManager.startServer()
console.log('Server draait op:', baseUrl)
```

## Beschikbare NPM scripts

| Script | Beschrijving | Ingestelde omgevingsvariabelen |
|---|---|---|
| `npm test` | Voert tests uit met de standaardinstellingen | Geen |
| `npm run test:port-3003` | Voert tests uit op poort 3003 | `TEST_SERVER_PORT=3003` |
| `npm run test:port-3004` | Voert tests uit op poort 3004 | `TEST_SERVER_PORT=3004` |
| `npm run test:debug` | Voert tests uit met debug mode | `TEST_SERVER_DEBUG=true` |
| `npm run test:custom-host` | Gebruikt host `127.0.0.1` en poort 3003 | `TEST_SERVER_HOST=127.0.0.1 TEST_SERVER_PORT=3003` |
| `npm run start-server` | Start de server met de standaardinstellingen | Geen |
| `npm run start-server:debug` | Start de server met debug mode | `TEST_SERVER_DEBUG=true` |
| `npm run start-server:port-3003` | Start de server op poort 3003 | `TEST_SERVER_PORT=3003` |

## Prioriteit van configuratie

De configuratie wordt in deze volgorde toegepast:

1. Omgevingsvariabelen, zoals `TEST_SERVER_PORT=3003`
2. Vaste standaardwaarden in `config.js`

## `.env`-bestand instellen

1. Kopieer het voorbeeldbestand: `cp env.example .env`
2. Pas de gewenste instellingen aan in `.env`
3. Het bestand wordt automatisch geladen bij het starten van de tests

## Debug mode

Als debug mode actief is (`TEST_SERVER_DEBUG=true`), worden onder meer het volgende getoond:

- Gedetailleerde configuratie-informatie
- Voortgang van het starten van de server
- Aanvullende diagnostische informatie

## Basisgebruik

```bash
# Standaardinstellingen (localhost:3002)
npm test

# Aangepaste poort via een omgevingsvariabele
TEST_SERVER_PORT=3003 npm test

# Aangepaste host en poort
TEST_SERVER_HOST=127.0.0.1 TEST_SERVER_PORT=3003 npm test

# Debug mode
TEST_SERVER_DEBUG=true npm test
```

## Geavanceerd gebruik

```bash
# Aangepaste base URL
TEST_SERVER_BASE_URL=http://localhost:3003 npm test

# Aangepaste start timeout
TEST_SERVER_START_TIMEOUT=60000 npm test

# Meerdere opties combineren
TEST_SERVER_HOST=127.0.0.1 TEST_SERVER_PORT=3003 TEST_SERVER_DEBUG=true npm test
```

## Problemen oplossen

### De server start niet

- Controleer of de poort al in gebruik is
- Controleer of de host bereikbaar is
- Verhoog de start timeout indien nodig

### De configuratie wordt niet toegepast

- Controleer of de omgevingsvariabelen correct zijn ingesteld
- Controleer of het `.env`-bestand op de juiste locatie staat
- Stel de omgevingsvariabelen in voordat je de tests start

### Diagnostische informatie bekijken

- Schakel debug mode in voor aanvullende informatie
- Controleer de uitvoer in de console
- Controleer of het `.env`-bestand wordt geladen
