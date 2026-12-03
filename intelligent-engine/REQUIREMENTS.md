# TBD AI Receptionist – Technical Requirements V1.0

Datum: 03.12.2026
Status: Entwicklungsplanung

## 1. Grundprinzipien

- PRODUCT FIRST
- AUTOMATION FIRST
- GLOBAL SCALE
- SECURITY BY DESIGN
- SELF-SERVICE FIRST
- PARETO 80/20

## 2. KI-Anforderungen

- Integration eines echten KI-Sprachmodells
- Verständnis natürlich formulierter Fragen
- Automatische Spracherkennung
- Erkennung unterschiedlicher Formulierungen
- Verständnis von Tippfehlern und Synonymen
- Verarbeitung mehrerer Fragen gleichzeitig
- Berücksichtigung des Gesprächsverlaufs
- Erkennung fehlender Informationen
- Keine erfundenen Betriebsinformationen
- Verständliche und freundliche Antworten

## 3. Sprachen

Verbindliche Startsprachen:

- Deutsch
- Dänisch
- Englisch
- Norwegisch
- Schwedisch

Weitere Sprachen sollen später ohne grundlegenden
Umbau des Systems ergänzt werden können.

## 4. Backend-Anforderungen

- Sichere serverseitige KI-Anbindung
- HTTPS-Kommunikation
- Standardisierte API-Schnittstelle
- Strukturierte JSON-Anfragen und Antworten
- Austauschbares KI-Modell
- Fehlerbehandlung
- Zeitlimits für Anfragen
- Kontrollierte Wiederholungsversuche
- Überwachung der Systemverfügbarkeit
- Skalierbare Infrastruktur

## 5. Wissensdatenbank

Jeder Betrieb erhält ein eigenes Wissensprofil.

Mögliche Inhalte:

- Betriebsinformationen
- Anreise und Abreise
- Öffnungszeiten
- Preise
- Unterkunftsarten
- Ausstattung
- Haustiere
- Freizeitangebote
- Buchungsbedingungen
- Hausordnung
- Kontaktmöglichkeiten
- Häufig gestellte Fragen

Die KI darf betriebliche Informationen nur auf
Grundlage freigegebener Daten beantworten.

Fehlende Informationen müssen als solche
gekennzeichnet werden.

## 6. Buchungsassistent

Die bestehende Buchungslogik bleibt erhalten.

- Anreise
- Abreise
- Anzahl der Übernachtungen
- Erwachsene
- Kinder
- Unterkunftsart
- Nachträgliche Änderungen
- Zusammenfassung
- Unverbindliche Buchungsanfrage

Die KI unterstützt das Sprachverständnis.

Datumsberechnungen und verbindliche Prüfungen
erfolgen weiterhin durch kontrollierte Programmlogik.

Keine automatische Buchungsbestätigung ohne
Anbindung an ein autorisiertes Buchungssystem.

## 7. Sicherheit

- Keine API-Schlüssel im Frontend
- Keine Zugangsdaten im GitHub-Repository
- Serverseitige Geheimnisverwaltung
- Authentifizierung und Autorisierung
- Serverseitige Mandantenzuordnung
- Technische Trennung der Kundendaten
- Schutz vor manipulierten Anfragen
- Schutz vor Prompt-Injection
- Begrenzung der Anfragen
- Eingabe- und Ausgabevalidierung
- Sichere Fehlerbehandlung
- Keine unkontrollierten Schreibzugriffe

## 8. Datenschutz

- Datenminimierung
- Keine unnötige Speicherung von Chatverläufen
- Definierte Löschfristen
- Transparente Datenschutzhinweise
- Kontrolle der Datenverarbeitung durch Anbieter
- Prüfung der DSGVO-Anforderungen
- Keine Weitergabe vertraulicher Kundendaten
  an unberechtigte Personen

## 9. Kostenkontrolle

- Erfassung der KI-Nutzung pro Kunde
- Konfigurierbare monatliche Nutzungslimits
- Begrenzung der Eingabe- und Ausgabelänge
- Begrenzung des Gesprächskontextes
- Warnung bei 80 Prozent des Nutzungslimits
- Definierte Reaktion bei Erreichen des Limits
- Schutz vor automatisiertem Missbrauch
- Transparente Kostenübersicht

Einfache Standardfragen sollen nach Möglichkeit
ohne kostenpflichtigen KI-Aufruf beantwortet werden.

Keine unbegrenzte KI-Nutzung ohne Kostenkontrolle.

## 10. Self-Service und Automatisierung

Der Kunde soll das Produkt möglichst selbstständig
kaufen, einrichten und nutzen können.

- Automatisierter Kaufprozess
- Automatisierte Lizenzvergabe
- Geführte Kundeneinrichtung
- Auswahlfelder und Schaltflächen
- Automatisierte Datenprüfung
- Vorschau des eigenen Receptionists
- Einfache Website-Integration
- Mehrsprachige Anleitungen
- Schulungsvideos
- Automatisierte technische Unterstützung
- Zentrale Software-Updates

Persönliche Einrichtung und Beratung werden
als optionale kostenpflichtige Leistungen angeboten.

## 11. Lizenzsystem

- Eindeutige Kundenlizenz
- Automatisierte Aktivierung
- Serverseitige Lizenzprüfung
- Zuordnung zum jeweiligen Betrieb
- Kontrolle des Lizenzstatus
- Verwaltung der gebuchten Funktionen
- Automatisierte Verlängerung, sofern vereinbart
- Kontrollierte Deaktivierung

Das konkrete Lizenzmodell wird später festgelegt.

## 12. Qualitätssicherung

Bestehender Entwicklungsstand:

- 15 von 15 automatisierten FAQ-Tests bestanden
- 30 von 30 Sicherheitsprüfungen der
  Kundenverwaltung TEST V2.8.2 bestanden

Geplante Erweiterung:

- 100 unterschiedliche FAQ-Themen
- 5 Sprachen
- Mindestens 3 Fragevarianten pro Thema
- Ziel: 1500 automatisierte FAQ-Testfälle
- Tests mit Tippfehlern
- Tests mit Synonymen
- Mehrsprachige Gespräche
- Mehrere Fragen innerhalb einer Nachricht
- Tests mit unbekannten Informationen
- Buchungstests
- Sicherheitstests
- Kosten- und Belastungstests
- Tests mit externen Testpersonen

## 13. Entwicklungsreihenfolge

Phase 1:
- Architektur und Anforderungen

Phase 2:
- Auswahl des KI-Modells
- Auswahl des Backend-Hostings
- Prüfung der Kosten und Datenschutzbedingungen

Phase 3:
- Isolierter KI-Prototyp
- Verwendung fiktiver Betriebsdaten
- Kontrolliertes Testbudget

Phase 4:
- Integration in die bestehende Demo
- Automatisierte Funktionstests

Phase 5:
- Kundenprofile und Mandantentrennung
- Lizenzsystem
- Self-Service-Einrichtung

Phase 6:
- Automatisierter Verkauf
- Pilotkunden
- Externe Qualitätssicherung
- Kontrollierte Produktionsfreigabe

## 14. Erfolgskriterien

Das Produkt soll:

- Einfach verständlich sein
- Einfach zu installieren sein
- Zuverlässig funktionieren
- International einsetzbar sein
- Kontrollierbare Betriebskosten verursachen
- Mit steigender Kundenzahl skalierbar bleiben
- Möglichst wenig persönliche Betreuung erfordern

## 15. Aktueller Status

KI-Anbieter: OFFEN
KI-Modell: OFFEN
Backend-Hosting: OFFEN
Lizenzsystem: OFFEN
Preismodell: OFFEN

KI-API aktiviert: NEIN
Produktionsfreigabe: NEIN

## 16. Unternehmensphilosophie

Einmal entwickeln.
Tausendfach verkaufen.
Automatisiert ausliefern.
Zentral verbessern.

Wir betreuen das Produkt,
nicht jeden einzelnen Campingplatz.

TBD AI Solutions
MISSION FINCA
