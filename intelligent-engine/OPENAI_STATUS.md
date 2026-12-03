# TBD AI Solutions
## Intelligent Engine V1.0 – OpenAI API Status

Stand: 03.12.2026
Umgebung: TEST
Entwicklungsbranch: v2-intelligent-engine

## 1. Kontoeinrichtung

- Separates OpenAI-Konto eingerichtet
- Organisation: TBD AI Solutions
- Projekt: TBD AI Receptionist - TEST
- Aktuelle Nutzungsstufe: Free
- API-Guthaben: 0,00 USD
- API-Schlüssel: Noch nicht erstellt
- KI-Anbindung: Noch nicht aktiviert
- Produktivbetrieb: Nicht freigegeben

## 2. Bevorzugtes KI-Modell

Erster Testkandidat: gpt-6-luna

Auswahlkriterien:

- Effiziente Verarbeitung von Gästeanfragen
- Mehrsprachigkeit
- Natürliches Sprachverständnis
- Kurze Antwortzeiten
- Niedrige Betriebskosten
- Skalierbarkeit

Die tatsächliche Eignung wird durch Tests überprüft.

## 3. Bestätigte Nutzungslimits

Laut OpenAI Dashboard vom 03.12.2026:

| Modell | RPM | RPD | TPM |
|---|---:|---:|---:|
| gpt-6.2-astra | 3 | 50 | 10000 |
| gpt-6.2-sol | 3 | 50 | 10000 |
| gpt-6.1-terra | 3 | 50 | 10000 |
| gpt-6-luna | 10 | 50 | 60000 |

RPM = Anfragen pro Minute
RPD = Anfragen pro Tag
TPM = Tokens pro Minute

## 4. Rechnerische Testkapazität

GPT-6 Luna:

- Pro Tag: 50 Anfragen
- Pro Woche: 350 Anfragen
- Pro 30 Tage: 1500 Anfragen

Diese Werte sind rechnerische Obergrenzen.
Kostenlose API-Aufrufe sind noch nicht bestätigt.

## 5. Nutzungsstufen

| Stufe | Guthabenkauf-Schwelle |
|---|---:|
| Free | 0 USD |
| Build | 5 USD |
| Launch | 100 USD |
| Grow | 500 USD |

Die Beträge sind keine monatlichen Abonnementpreise.

## 6. Sicherheitskonzept

- API-Schlüssel niemals in GitHub speichern
- API-Schlüssel niemals im Browsercode hinterlegen
- Sichere Speicherung als Cloudflare Secret
- Trennung von Test- und Produktivumgebung
- Keine echten Kundendaten während der Testphase
- Schutz vor unberechtigten API-Anfragen
- Begrenzung der KI-Nutzung
- Kontrolle der tatsächlichen Betriebskosten
- Keine automatische Guthabenaufladung ohne Freigabe

## 7. Geplante Kundenverwaltung

Langfristig soll das System Folgendes ermöglichen:

- Anfragezähler pro Campingplatz
- Tokenverbrauch pro Campingplatz
- Kostenübersicht pro Campingplatz
- Individuelle Nutzungslimits
- Automatische Verbrauchswarnungen
- Skalierbare Kundenverwaltung
- Automatisierte technische Unterstützung

Diese Funktionen sind noch nicht implementiert.

## 8. Nächste Entwicklungsschritte

- API-Schlüssel erstellen
- Cloudflare Secret einrichten
- Geschützten KI-Testendpunkt entwickeln
- Erste API-Anfrage durchführen
- Tatsächliche Kosten und Verfügbarkeit prüfen
- Mehrsprachigkeit testen
- Natürliches Sprachverständnis testen
- Campingplatz-Wissensdatenbank anbinden
- Bestehenden Receptionist integrieren

## 9. Strategisches Ziel

Ein skalierbares, mehrsprachiges und weitgehend
automatisiertes Softwareprodukt mit kontrollierbaren
Betriebskosten entwickeln.

MISSION FINCA
