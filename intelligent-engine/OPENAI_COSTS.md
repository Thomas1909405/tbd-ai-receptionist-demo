# TBD AI Solutions
## Intelligent Engine – Kostenplanung und Teststrategie

Stand: 04.12.2026
Projekt: TBD AI Receptionist
Entwicklungsbranch: v2-intelligent-engine
Umgebung: TEST

---

## 1. Aktueller Finanzstatus

- OpenAI API-Konto vorhanden
- API-Schlüssel erstellt
- API-Schlüssel verschlüsselt in Cloudflare gespeichert
- Monatliches API-Schlüssel-Ausgabenlimit: 5 USD
- Verfügbares Guthaben: 0 USD
- Bisherige API-Ausgaben: 0 USD
- KI-Anbindung noch nicht aktiviert
- Keine Guthabenaufladung ohne ausdrückliche Freigabe
- Keine automatische Guthabenaufladung vorgesehen

Das Ausgabenlimit ist keine Guthabeneinzahlung.
Die Durchsetzung des Limits kann zeitverzögert erfolgen.

---

## 2. OpenAI Modellpreise

Preisstand laut eingesehener Preisübersicht vom 04.12.2026.
Preise in USD pro 1 Million Token im Standard-Tarif.

| Modell | Input | Cached Input | Output |
|---|---:|---:|---:|
| GPT-6.2 Astra | 8.00 | 0.40 | 40.00 |
| GPT-6.2 Sol | 2.00 | 0.10 | 10.00 |
| GPT-6.1 Terra | 1.00 | 0.05 | 5.00 |
| GPT-6 Luna | 0.10 | 0.01 | 0.50 |

Bevorzugtes Testmodell: GPT-6 Luna.

Die tatsächliche Modellverfügbarkeit und Antwortqualität
müssen noch durch echte API-Tests bestätigt werden.

---

## 3. Kalkulationsgrundlage

Annahmen pro KI-Anfrage:

- 2.000 Input-Token
- 300 Output-Token
- Wechselkurs: 1 USD = 6,50 DKK
- Keine Berücksichtigung von Cache-Rabatten

Geschätzte Kosten pro Anfrage:

- 0,00035 USD
- 0,002275 DKK

| Anzahl Anfragen | Geschätzte Kosten DKK |
|---:|---:|
| 100 | 0,23 |
| 500 | 1,14 |
| 1.000 | 2,28 |
| 1.500 | 3,41 |
| 5.000 | 11,38 |
| 10.000 | 22,75 |
| 14.285 | 32,50 |
| 15.000 | 34,13 |
| 50.000 | 113,75 |
| 100.000 | 227,50 |
| 1.000.000 | 2.275,00 |

Mit 5 USD Startguthaben sind unter diesen Annahmen
rechnerisch rund 14.285 KI-Anfragen möglich.

Dies ist keine garantierte Anzahl.
Tokenverbrauch, Preise, Wechselkurse, Steuern,
Infrastrukturkosten und API-Limits können abweichen.

Ein Gast kann mehrere KI-Anfragen verursachen.

---

## 4. Betriebsmodi

### OFF

- KI vollständig deaktiviert
- Keine OpenAI-Anfragen
- Keine API-Kosten

### MOCK

- Simulierte KI-Antworten
- Kostenlose API-unabhängige Entwicklung
- Designentwicklung
- Buchungstests
- Funktionstests
- Fehlerbehandlung
- Automatisierte Wiederholungstests

### LIVE

- Echte KI-Anfragen
- Natürliches Sprachverständnis
- Mehrsprachige Kommunikation
- Gesprächszusammenhänge
- Qualitätskontrolle
- Messung des tatsächlichen Tokenverbrauchs
- Messung der tatsächlichen Kosten

LIVE darf ausschließlich kontrolliert aktiviert werden.
Keine automatische Umschaltung von MOCK auf LIVE.

---

## 5. Entwicklungsstrategie

### Phase 1 – Technische Vorbereitung

- Geschütztes Backend
- MOCK-Modus
- Zentraler KI-Schalter
- Anfragebegrenzung
- Tokenbegrenzung
- Kostenkontrolle
- Fehlerbehandlung
- Automatisierte Tests

### Phase 2 – Professionelles Produkt

- Hochwertiges Chatbot-Design
- Professionelles Branding
- WOW-Effekt
- Benutzerfreundliche Menüführung
- Auswahlbuttons für häufige Anliegen
- Optimierung für Smartphone, Tablet und PC
- Individuelle Campingplatzprofile
- Mehrsprachigkeit
- Buchungsprozesse
- Einfache Website-Integration

### Phase 3 – Kontrollierte KI-Tests

Nach ausdrücklicher Freigabe:

- Einmaliges Startguthaben von 5 USD
- Keine automatische Guthabenaufladung
- Erste echte KI-Anfragen
- Messung von Kosten und Antwortqualität
- FAQ100-Testprogramm
- Tests in fünf Sprachen
- Unterschiedliche natürliche Formulierungen
- Tests durch externe Testpersonen

FAQ100-Ziel:

100 Themen x 5 Sprachen x 3 Formulierungen
= 1.500 Testanfragen

### Phase 4 – Automatisierung

- Selbstständiger Produktkauf
- Automatisierte Registrierung
- Lizenzverwaltung
- Selbstständige Kundeneinrichtung
- Individuelle Chatbot-Konfiguration
- Automatisierte technische Unterstützung
- Anleitungen und Schulungsvideos
- Persönliche Unterstützung als kostenpflichtige Option

---

## 6. Zentrale API-Verwaltung

Während der Entwicklungsphase wird ausschließlich
das zentrale API-Konto von TBD AI Solutions verwendet.

Separate Kundenkonten sind derzeit nicht erforderlich.

Das zentrale Testguthaben dient später nach Freigabe für:

- Interne Entwicklungstests
- Automatisierte KI-Tests
- Externe Testpersonen
- Produktdemonstrationen
- Präsentationen für potenzielle Kunden

---

## 7. Spätere Kundenverwaltung

Vor dem Produktivbetrieb sind folgende Funktionen
zu entwickeln und zu überprüfen:

- Eindeutige Kunden-ID
- Sichere Trennung der Kundendaten
- Anfragezähler pro Campingplatz
- Tokenverbrauch pro Campingplatz
- Kostenübersicht pro Campingplatz
- Tages- und Monatslimits
- Automatische Verbrauchswarnungen
- Schutz vor Missbrauch
- Automatische Sperre bei Limitüberschreitung
- Datenschutzkonzept
- Kontrollierte Produktivfreigabe

Diese Funktionen sind geplant und noch nicht
vollständig implementiert.

---

## 8. Wirtschaftliches Rechenbeispiel

Annahme:

Ein Campingplatz verursacht 100 KI-Anfragen pro Tag.

- 3.000 Anfragen pro Monat
- Geschätzte KI-Kosten: 6,83 DKK pro Monat

100 Campingplätze mit identischem Verbrauch:

- 300.000 Anfragen pro Monat
- Geschätzte KI-Kosten: 682,50 DKK pro Monat

Diese Beispielrechnung enthält ausschließlich
die angenommenen KI-Tokenkosten.

Weitere Betriebskosten sind separat zu kalkulieren.

---

## 9. Unternehmensstrategie

Produkt zuerst.
Service auf Wunsch.
Automatisierung von Anfang an.

Ziel ist ein skalierbares Softwareprodukt,
das möglichst selbstständig gekauft, eingerichtet
und genutzt werden kann.

Wir betreuen das Produkt und nicht jeden
einzelnen Campingplatz täglich persönlich.

Einmal entwickeln.
Tausendfach verkaufen.
Automatisiert ausliefern.
Zentral verbessern.

---

## 10. Nächster Entwicklungsschritt

Intelligent Engine V0.3 – Mock Edition

- Bestehenden Zugriffsschutz erhalten
- MOCK-Modus entwickeln
- LIVE-Modus gesperrt halten
- Anfragezähler vorbereiten
- Kostenkontrolle vorbereiten
- Keine echten OpenAI-Anfragen

Aktuelles API-Ausgabenziel: 0 DKK

---

TBD AI Solutions
TBD AI Receptionist
MISSION FINCA
