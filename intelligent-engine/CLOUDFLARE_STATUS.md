# TBD AI Solutions – Cloudflare Infrastruktur

Datum: 03.12.2026
Status: Geschäftskonto erfolgreich eingerichtet

## 1. Verwendungszweck

Cloudflare Workers ist als Backend für den
TBD AI Receptionist – Intelligent Engine V1.0 vorgesehen.

Geplante Aufgaben:

- Sichere Verbindung zum KI-Sprachmodell
- Geschützte Speicherung von API-Schlüsseln
- Verarbeitung von Gästeanfragen
- Kundenbezogene Nutzungskontrolle
- Schutz vor Missbrauch
- Kostenkontrolle
- Zentraler und skalierbarer Betrieb

## 2. Aktueller Kontostatus

- Geschäftskonto eingerichtet: JA
- Anmeldung über Google: JA
- Kostenloser Einstieg vorgesehen: JA
- Kostenpflichtige Erweiterungen vorgesehen: NEIN
- Backend eingerichtet: NEIN
- KI-API aktiviert: NEIN
- Produktionsfreigabe: NEIN

## 3. Cloudflare Workers – Tarifübersicht

| Leistung | Free | Paid |
|---|---:|---:|
| Monatliche Grundgebühr | 0 DKK | ca. 33 DKK |
| Anfragen pro Tag | 100.000 | Kein festes Tageslimit |
| Enthaltene monatliche Anfragen | Tageslimit maßgeblich | 10 Millionen |
| Weitere 1 Million Anfragen | - | ca. 2 DKK |

Der kostenpflichtige Tarif beginnt laut bisheriger
Planung bei 5 USD monatlich.

Die DKK-Beträge sind gerundete Planungswerte.

Aktuelle Preise, CPU-Limits, Steuern und mögliche
Zusatzkosten müssen vor dem Einsatz geprüft werden.

## 4. Theoretische Skalierbarkeit

Berechnungsgrundlage:
100 Backend-Anfragen pro Campingplatz und Tag.

| Campingplätze | Anfragen pro Tag | Auslastung Free |
|---:|---:|---:|
| 1 | 100 | 0,1 % |
| 10 | 1.000 | 1 % |
| 50 | 5.000 | 5 % |
| 100 | 10.000 | 10 % |
| 250 | 25.000 | 25 % |
| 500 | 50.000 | 50 % |
| 1.000 | 100.000 | 100 % |

Das kostenlose Tageslimit gilt für das gesamte
Cloudflare-Konto und nicht pro Campingplatz.

Die Berechnung ist theoretisch und stellt keine
garantierte Systemkapazität dar.

Saisonale Spitzen und zusätzliche technische
Anfragen müssen berücksichtigt werden.

## 5. Geplante monatliche Infrastrukturkosten

| Bestandteil | Geplante Kosten |
|---|---:|
| GitHub | 0 DKK |
| Cloudflare Workers Free | 0 DKK |
| Bestehende Google-Kundenverwaltung | 0 DKK zusätzlich |
| Eigene Domain | Vorerst nicht notwendig |
| KI-API | Noch offen |

Vorgeschlagenes KI-Testbudget:
Maximal 100 DKK monatlich.

Das Budget ist noch nicht freigegeben oder
technisch eingerichtet.

Cloudflare-Anfragen und KI-Anfragen sind
unterschiedliche Kostenarten.

## 6. Kostenstrategie

- Kostenlos beginnen
- Fixkosten möglichst gering halten
- Nutzung pro Kunde kontrollieren
- Einfache Standardfragen möglichst ohne KI beantworten
- Komplexe Gästeanfragen durch KI bearbeiten
- Kostenpflichtige Erweiterungen erst bei Bedarf
- Mit steigenden Einnahmen skalieren
- Keine unkontrollierten laufenden Kosten

## 7. Geplante Systemarchitektur

Gast
  -> TBD AI Receptionist
  -> Cloudflare Workers
  -> Sicherheits- und Nutzungskontrolle
  -> KI-Sprachmodell und Betriebswissen
  -> Antwort an den Gast

Die bestehende Kundenverwaltung bleibt zunächst
technisch getrennt.

## 8. Offene Aufgaben

- Kostenlosen Workers-Tarif bestätigen
- Kontosicherheit überprüfen
- Isoliertes Test-Backend erstellen
- Datenschutzbedingungen prüfen
- KI-Anbieter und KI-Modell auswählen
- API-Schlüssel sicher hinterlegen
- Nutzungslimits programmieren
- Kostenüberwachung implementieren
- Automatisierte Funktionstests durchführen
- Bestehende Demo kontrolliert anbinden

## 9. Offizielle Informationsquellen

Cloudflare Workers Pricing:
https://developers.cloudflare.com/workers/platform/pricing/

Cloudflare Workers Limits:
https://developers.cloudflare.com/workers/platform/limits/

## 10. Unternehmensstrategie

PRODUCT FIRST
AUTOMATION FIRST
GLOBAL SCALE
SELF-SERVICE FIRST
PARETO 80/20

Einmal entwickeln.
Tausendfach verkaufen.
Automatisiert ausliefern.
Zentral verbessern.

Wir betreuen das Produkt,
nicht jeden einzelnen Campingplatz.

TBD AI Solutions
MISSION FINCA
