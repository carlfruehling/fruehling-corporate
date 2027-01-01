# Fruehling Corporate GmbH

Eine Next.js-Anwendung für fünf Hosts. Der Server wählt anhand des Hostnamens den Auftritt. Die statischen Designstudien unter `prototypen/` sind kein Teil der App.

| Lokal bei Port 4210 | Vorgesehener Host | Inhalt |
|---|---|---|
| http://localhost:4210/ | www.fruehling-corporate.de | Portfolio mit Links zu MBI und Advisory |
| http://mbi.localhost:4210/ | mbi.fruehling-corporate.de | Persönliche Unternehmensnachfolge, Suchprofil, Ablauf und Fragen |
| http://advisory.localhost:4210/ | advisory.fruehling-corporate.de | External Sales Advisory, Operational Due Diligence und Verhandlungsberatung mit Downloads |
| http://engineering.localhost:4210/ | engineering.fruehling-corporate.de | Nur Einstieg zum vorhandenen Produktions-Profit-Tool |
| http://india.localhost:4210/ | india.fruehling-corporate.de | English · Industrievertretung, Markteintritt und M&A zwischen Indien und Europa |

Unternehmensvertretung und PartSuite bleiben ohne Link. Später werden Aurelytix (vorerst Advisory) und die Indienvertretung unter Unternehmensvertretung zusammengeführt. PartSuite erst nach dem Launch verlinken.

## Lokal entwickeln

Node, npm und die im Lockfile festgelegten Abhängigkeiten verwenden. Vor Änderungen die mitgelieferte Next.js-Dokumentation gemäß AGENTS.md beachten. Die Beispiele verwenden PowerShell. Ein bereits laufender Vorschauprozess muss vor dem Neubau beendet werden oder ein zweiter Arbeitsbaum verwendet werden.

```powershell
npm ci
$env:PREVIEW_ONLY = "1"
npm run dev -- --hostname 127.0.0.1 --port 4210
```

Der Schalter stoppt beide Formularrouten nach der Eingabeprüfung vor Speicherung, Rate-Limit und E-Mail. Die Vorschau zeigt eine entsprechende Meldung. Die Geschäftsadressen sind reguläre mailto-Links. Sie öffnen den lokalen E-Mail-Client. Die aktivierte Vorschau verändert keine produktiven Einstellungen.

```powershell
# Separates Terminal ohne PREVIEW_ONLY für die Tests mit Testdoubles
node --test tests/playbook-spam.test.cjs
npm run lint
npm run build
$env:PREVIEW_ONLY = "1"
npm start -- --hostname 127.0.0.1 --port 4210
```

Bei EPERM während des Aufräumens im OneDrive-Ordner den Vorschauprozess beenden und nur den generierten Ordner .next außerhalb des Projekts sichern. Danach frisch bauen.

## Betrieb und Daten

| Variable | Verwendung |
|---|---|
| RESEND_API_KEY | Nur serverseitig. Der Absender bleibt kontakt@mail.fruehling-corporate.de. |
| CONTACT_TO_EMAIL | Empfänger für Kontakt und interne Playbook-Hinweise. Bei fehlendem Wert greift info@fruehling-corporate.de. Bestehende Werte vor Freigabe prüfen. |
| PLAYBOOK_FILE_PATH | Standard /medien/playbook-win.pdf. Die bisherige Standardangabe wird ebenfalls auf die neue Fassung abgebildet. |
| SUPABASE_URL | Projekt-URL für die REST-Schnittstelle und die RPC-Funktion. |
| SUPABASE_SERVICE_ROLE_KEY | Vertraulich. Ausschließlich im Serverprozess verfügbar machen. |
| PREVIEW_ONLY | Für Vorschauen 1. Im Live-Betrieb entfernen. |

Die bestehenden SQL-Definitionen liegen unter `supabase/schema.sql` und `supabase/playbook-rate-limit.sql`. Die Anwendung migriert keine Datenbank. Die Quellen in inbound_leads bleiben contact und playbook_request. Kontaktanfragen enthalten Auftritt und Thema in der ersten Zeile des Nachrichtenfelds. Die Telefonnummer beim Playbook ist optional. Der Download ist eine öffentliche Datei mit E-Mail-Zustellung des Links. Die Registrierung ist keine Zugriffskontrolle.

Kontakt und Playbook nutzen dieselbe begrenzte Formulargröße von 16 KiB, Honeypot, Eingabeprüfung und getrennte Zähler für fünf gültige Anfragen je IP und zwei je E-Mail pro festem Stundenfenster. Die zentrale RPC-Funktion claim_playbook_request ist in Produktion für beide Wege erforderlich. Die Kennungen werden per HMAC gebildet. Außerhalb Vercel fällt die IP auf einen gemeinsamen Wert zurück. Der lokale In-Memory-Zähler ist nur in Entwicklung verfügbar. Bei Ausfall des zentralen Zählers findet in Produktion kein Versand statt. Schlägt allein das Speichern eines Leads fehl, bleibt der Versand möglich. Eine Resend-Fehlermeldung bei der Zustellung wird ausgewertet.

## Veröffentlichung und Rückweg

1. Keine Veröffentlichung ohne Freigabe. DNS, Vercel, Weiterleitungen, produktive Tabellen und E-Mail-Konfiguration wurden nicht geändert. Die Arbeitskopie enthält keine neuen Abhängigkeiten.
2. Vor dem Wechsel alle fünf vorgesehenen Hosts demselben Projekt zuordnen und Zertifikate prüfen. Die bestehende Weiterleitung von der Stammdomain auf www beibehalten. Die externe Tool-Anwendung und die E-Mail-DNS-Einträge bleiben eigenständig.
3. Alte Links /downloads und /tool auf die Zielhosts testen. Bis zur endgültigen Freigabe temporäre Weiterleitungen verwenden. Eine früher bereits im Browser zwischengespeicherte permanente /tool-Weiterleitung kann weiter nach /downloads führen. Die PDF-Altpfade führen zu den neuen Fassungen im Medienordner. Die Originale liegen unverändert unter archiv außerhalb des öffentlichen Dateibaums.
4. Überprüfen, dass der tatsächliche Supabase-Stand zur SQL-Definition passt. Rechte und Row Level Security von inbound_leads gesondert kontrollieren. Die bestehende Schema-Datei allein belegt keine Zugriffsbeschränkung. Die RPC-Rolle, Löschprozesse, Empfänger und Verträge prüfen. Testversand an reale Empfänger nur nach gesonderter Erlaubnis.
5. Individuelle Canonicals, Sitemap und robots.txt je Host sowie die bestehende Google-Verifizierungsdatei prüfen. In der Search Console die bisherige Startseite und die neue Advisory-Domain beobachten. Die bisherige Startseite war für Due Diligence ausgerichtet. Dort ist ein Sichtbarkeitsverlust möglich.
6. Bei Problemen auf die letzte funktionierende Vercel-Version zurückstellen. Die alte Hauptseite ist als lokaler Git-Branch backup/vor-relaunch-31cc6ab vorhanden. Bei Rückkehr zu dieser Version würden die alten Kontaktdaten wieder sichtbar. Neue Subdomains bei einem Rollback separat prüfen, damit dort keine falsche Startseite erscheint.

Weitere Hintergründe, Bildnachweise und offene Prüfpunkte stehen in [RELAUNCH.md](RELAUNCH.md).
