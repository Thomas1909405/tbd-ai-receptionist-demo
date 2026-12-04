# TBD AI SOLUTIONS
## Intelligent Engine V0.4 – Durable Objects

Stand: 04.12.2026
Umgebung: TEST
Status: Technische Vorbereitung

---

## 1. Zielsetzung

Aufbau einer dauerhaften und automatisierten
Verbrauchs- und Kostenkontrolle für TBD AI Receptionist.

Die Verbrauchsdaten sollen auch nach einem
Neustart des Workers erhalten bleiben.

---

## 2. Technologieentscheidung

Cloudflare Durable Objects mit SQLite-Speicher.

Vorteile:

- Dauerhafte Datenspeicherung
- Konsistente Anfragezähler
- Verarbeitung gleichzeitiger Anfragen
- Automatische Skalierung
- Kundenspezifische Verbrauchserfassung
- Keine eigene Serververwaltung
- Im kostenlosen Workers-Tarif verfügbar

---

## 3. Kostenloser Cloudflare-Tarif

Preisstand laut Cloudflare-Dokumentation
vom 13.11.2026.

| Leistung | Kostenloses Kontingent |
|---|---:|
| Durable Object Requests | 100.000 pro Tag |
| Datenbank-Lesevorgänge | 5.000.000 Zeilen pro Tag |
| Datenbank-Schreibvorgänge | 100.000 Zeilen pro Tag |
| SQLite-Speicher | 5 GB insgesamt |
| Compute Duration | 13.000 GB-s pro Tag |

Die Kontingente gelten gemeinsam und nicht
pro einzelnem Campingplatz.

Eine Gästeanfrage kann mehrere interne
Anfragen und Speicheroperationen verursachen.

---

## 4. Verhalten bei Limitüberschreitung

Im kostenlosen Tarif werden weitere
betroffene Operationen abgelehnt,
wenn ein kostenloses Limit erreicht ist.

Keine automatische kostenpflichtige Mehrnutzung.

Die täglichen Kontingente werden
um 00:00 Uhr UTC zurückgesetzt.

Die Software muss solche Fehler kontrolliert
abfangen und verständlich kommunizieren.

---

## 5. Geplante Verbrauchskontrolle

### Globale Verbrauchserfassung

- Gesamtanzahl aller Anfragen
- Anzahl MOCK-Anfragen
- Anzahl echter KI-Anfragen
- Täglicher Verbrauch
- Monatlicher Verbrauch
- Tatsächlicher Tokenverbrauch
- Geschätzte und tatsächliche KI-Kosten

### Kundenbezogene Verbrauchserfassung

- Eindeutige Kunden-ID
- Anfragezähler pro Campingplatz
- Individuelle Tageslimits
- Individuelle Monatslimits
- Verbrauchswarnung bei 80 Prozent
- Automatische Sperre bei erreichtem Limit
- Sichere Trennung der Kundendaten

Alle Funktionen sind zunächst geplant.

---

## 6. Skalierungsbeispiele

Annahme:
100 Gästeanfragen pro Campingplatz und Tag.

| Campingplätze | Gästeanfragen pro Tag |
|---|---:|
| 1 | 100 |
| 10 | 1.000 |
| 50 | 5.000 |
| 100 | 10.000 |
| 250 | 25.000 |
| 500 | 50.000 |
| 1.000 | 100.000 |

Diese Tabelle ist eine Modellrechnung
und keine garantierte Systemkapazität.

Die tatsächliche Kapazität hängt von
Speicheroperationen, Worker-Aufrufen,
Rechenzeit und weiteren Tarifgrenzen ab.

---

## 7. Geplante Sicherheitsmaßnahmen

- Zugriffsschutz aus V0.3 erhalten
- Verbrauchslimits vor KI-Anfragen prüfen
- Gleichzeitige Anfragen sicher verarbeiten
- Keine Umgehung der Verbrauchslimits
- Keine geheimen Schlüssel im Quellcode
- Keine unkontrollierte LIVE-Aktivierung
- Keine Speicherung unnötiger Gästedaten
- Bei Speicherfehlern keine KI-Anfrage auslösen

---

## 8. Aktueller Finanzstatus

Cloudflare:

- Kostenloser Tarif
- Kein kostenpflichtiges Upgrade vorgesehen

OpenAI:

- Monatliches API-Schlüssel-Ausgabenlimit: 5 USD
- Zuletzt bestätigtes Guthaben: 0 USD
- Geplantes einmaliges Startguthaben: 5 USD
- Guthabenkauf erst nach ausdrücklicher Freigabe
- Keine automatische Aufladung vorgesehen

Aktuelles Entwicklungsbudget: 0 DKK.

---

## 9. Technischer Entwicklungsstand

V0.3 MOCK Edition:

- Erfolgreich bereitgestellt
- 22 von 22 manuellen Prüfpunkten bestanden
- Externe Festplatte gesichert
- Google Drive gesichert
- LIVE-Modus gesperrt

V0.4:

- Durable Objects als Technologie ausgewählt
- Kostenlose Kontingente dokumentiert
- Noch kein Durable Object eingerichtet
- Noch kein Binding eingerichtet
- SQLite-Migration noch zu prüfen
- Wrangler-Konfiguration noch zu prüfen
- Dauerhafte Anfragezähler noch zu entwickeln

---

## 10. Offizielle Dokumentation

https://developers.cloudflare.com/durable-objects/

https://developers.cloudflare.com/durable-objects/platform/pricing/

https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/

---

## 11. Unternehmensstrategie

Produkt zuerst.
Service auf Wunsch.
Automatisierung von Anfang an.

Einmal entwickeln.
Tausendfach verkaufen.
Automatisiert ausliefern.
Zentral verbessern.

TBD AI SOLUTIONS
TBD AI RECEPTIONIST
MISSION FINCA
