# Änderungen

## 1.4.1 – Vollversion abgesichert (Dezember 2026)

- **Kopieren, Einfügen und Duplizieren** (Element und Seite) übernehmen ohne
  Vollversion keine Formeln, Koordinatensysteme, QR-Codes, Formen der
  Vollversion und nichts von den Ebenen Hilfe/Lösung. Bei gemischter Auswahl
  kommt das Übrige mit, eine Meldung sagt, was außen vor bleibt.
  Ausschneiden lässt Gesperrtes liegen, statt es zu löschen.
- **Beispielblatt:** Koordinatensystem und QR-Code lassen sich ohne
  Vollversion ansehen, verschieben und löschen, aber nicht ändern, kopieren
  oder als Vorlage mitnehmen. Der Hinweistext oben sagt das jetzt, statt
  zum gesperrten Export mit Lösungsblatt einzuladen.
- **Browser:** Alles frei nur noch auf dem eigenen Rechner (localhost,
  127.0.0.1). Auf jeder anderen Adresse – auch beim Öffnen der Datei per
  Doppelklick – wie die App ohne Kauf; der Hinweis verweist auf die App.
  `?kauf=test` wirkt nur noch auf localhost.
- Erhaltene Blätter mit Formeln oder Koordinatensystemen bleiben wie bisher
  sichtbar, verschiebbar und bearbeitbar.

## 1.4.0 – Mehr als Arbeitsblätter (November 2026)

- **Neues Blatt mit Blattarten:** Arbeitsblatt, Klassenarbeit, Liste,
  Brief / Info oder leeres Blatt. Die Kopfzeile ist geteilt: *Titel* und
  *Name, Klasse, Datum* lassen sich einzeln abwählen. Die letzte Wahl wird
  gemerkt.
- **Tabelle für Listen** (neues Werkzeug, Taste J): Spaltenarten *Text*,
  *Ausfüllbar*, *Abhaken* und *Nummer* (zählt selbst), Überschriftenzeile,
  Spaltenbreiten, bis 40 Zeilen. **Namen einfügen** übernimmt eine kopierte
  Klassenliste (auf Wunsch sortiert). Abhaken geht im Panel, direkt auf dem
  Blatt (Tabelle gewählt, Kästchen antippen) und im geteilten PDF. Was in
  Blattwerk abgehakt oder eingetragen ist, steht im PDF schon drin und bleibt
  dort änderbar.
- Die bisherige Tabelle heißt jetzt **Wertetabelle** und funktioniert wie
  gehabt.
- **Eigene Vorlagen:** „Als Vorlage sichern“ (rechts unter „Sichern“). Vorlagen
  erscheinen unter „Neu → Meine Vorlagen“; umbenennen und löschen unter
  „Verwalten“ oder in den Einstellungen. Funktioniert auch mit PDF-Seiten.
- **Sicherungskopie als Datei** (App): Blätter, Original-PDFs und Vorlagen
  liegen zusätzlich im App-Ordner (iOS: Library/Cloud, Teil der
  Gerätesicherung). Leert iOS den WebView-Speicher, holt Blattwerk beim Start
  alles zurück. Beim ersten Start nach dem Update wird der Bestand einmal
  gesichert.
- **„Öffnen in Blattwerk“** (iPhone/iPad): PDFs aus Mail, Dateien oder Safari
  über „Teilen → Blattwerk“ öffnen. Android folgt später.
- **Bewertung:** Nach dem dritten abgeschlossenen Teilen fragt Blattwerk einmal
  über das Bewertungsfenster von iOS bzw. Google Play.
- Liste, Blattarten und Vorlagen sind kostenlos.

### Behoben

- Wird der Speicher von außen geschlossen (zweites Fenster, Bereinigung),
  verbindet sich Blattwerk neu, statt bis zum Neustart nichts mehr zu sichern.

## 1.3.0 – Kostenlos mit Vollversion (Oktober 2026)

- **Blattwerk ist kostenlos.** Ein einmaliger In-App-Kauf (3,99 €, kein Abo)
  schaltet die **Vollversion** frei: Hilfen und Lösungen (Ansichten „+ Hilfen“
  und „+ Lösung“, Export mit Hilfen und als Lösungsblatt, QR-Code zur
  Selbstkontrolle, Erwartungshorizont), Mathe-Werkzeuge (Formel, Koordinaten
  mit Funktionsgraphen, Kreis, Dreieck, Vierecke, Winkel), Texterkennung und
  das Auswerten ausgefüllter Schüler-PDFs.
- Gesperrtes trägt ein kleines Schloss. Antippen öffnet einen Hinweis mit
  allen vier Bereichen, Preis, **Kaufen** und **Käufe wiederherstellen**.
- Gesperrt ist nur das Anlegen: Blätter mit Formeln oder Lösungen lassen sich
  weiter öffnen, bearbeiten und als Schülerfassung teilen.
- Einstellungen und Hilfe haben einen Abschnitt „Vollversion“, der
  Startbildschirm einen Knopf dazu (verschwindet nach dem Kauf).
- Kauf über StoreKit bzw. Google Play Billing (cordova-plugin-purchase
  13.19.1). Kein eigener Server, keine laufenden Kosten: Der Kauf wird auf dem
  Gerät vermerkt; „Käufe wiederherstellen“ holt ihn zurück.
- Datenschutzerklärung und Lizenzen ergänzt (Kaufschnittstelle).
- Prüfkette: validate.js prüft Plugin, Produkt-ID, Wiederherstellen, Lizenz
  und Datenschutz; smoketest.js spielt Sperren, Kauf, Neustart und
  Wiederherstellen durch (Store nachgebaut) und erzeugt das Prüfbild für
  App Store Connect.

## 1.2.0 – Einfacher bedienen (Oktober 2026)

- **Einfache Werkzeugleiste**: Nur noch Auswählen, Text, Markieren, Entfernen,
  Bild und Textfeld sind zu sehen; alle anderen Werkzeuge stecken unter
  **„Mehr“**. In den Einstellungen umschaltbar: *Werkzeuge: Einfach / Alle
  Funktionen*. Klassenarbeit, Formular-Werkzeuge und Tastenkürzel erscheinen im
  Seitenpanel erst, wenn sie gebraucht werden (oder bei „Alle Funktionen“).
- **Text im PDF direkt antippen**: Mit „Auswählen“ wird eine Zeile im PDF (oder
  erkannter Text auf Scans) per Tipp bearbeitbar – ohne eigenes Werkzeug. Ist
  noch etwas ausgewählt, hebt der erste Tipp nur die Auswahl auf.
- **Ansicht = Fassung**: Oben wählst du *Arbeitsblatt*, *+ Hilfen* oder
  *+ Lösung*. Du siehst genau diese Fassung, und Neues landet automatisch auf
  ihrer Ebene (Lösungen rot). Ersetzt den Ebenen-Knopf und die Schalter
  „Hilfen/Lösungen anzeigen“. Wird ein Element auf eine ausgeblendete Ebene
  verschoben, wechselt die Ansicht mit. Textfelder, Ankreuzkästchen, Tabellen,
  Punkte und QR-Codes gehören immer zum Arbeitsblatt, auch wenn sie in
  „+ Lösung“ angelegt werden; ist ihre Lösung gerade nicht zu sehen, sagt das
  Panel, wo sie erscheint.
- **Ein Knopf zum Teilen**: In der App heißt der Export „Teilen“; der doppelte
  Export-Knopf im Panel entfällt.
- **Datenschutz sichtbar** auf dem Startbildschirm: Alles bleibt auf dem
  Gerät, auch die Auswertung von Schüler-PDFs.
- **Scan antippen**: Tippt man auf eine eingescannte Seite ohne erkannten Text,
  bietet Blattwerk die Texterkennung an; danach lassen sich die Zeilen antippen.
- Seiten nur für das Lösungsblatt (Erwartungshorizont) sind außerhalb von
  „+ Lösung“ blass und als ausgeblendet beschriftet.
- Kopfzeile passt sich an: auf iPad und kleineren Laptops nur Symbole, auf dem
  iPhone die Ansicht als Auswahlliste; „Neu“ und „Meine Blätter“ dort über das
  Logo (Startbildschirm).

### Behoben

- iPad hochkant: Wer im unteren Bereich der Seite einen neuen Text antippte,
  konnte nicht schreiben – das aufgehende Eigenschaften-Feld nahm dem Text den
  Fokus. Fingertipps erzeugen keine nachträglichen Maus-Ereignisse mehr.

## 1.1.0 – Werkzeuge für Unterricht und Klassenarbeiten (Oktober 2026)

### Neu

- **Texterkennung (offline)** für eingescannte Seiten und Fotos, mit deutschem
  Sprachmodell, vollständig im Gerät. Danach:
  - **Text ändern** und **Entfernen** funktionieren auch auf Scans und Fotos;
    unsicher erkannte Wörter sind orange markiert.
  - Exportierte PDFs bekommen eine **unsichtbare Textebene**: durchsuchbar,
    kopierbar, vorlesbar – passgenau über dem Bild, ohne das Aussehen zu ändern.
    Entfernter oder umgeschriebener Text fehlt auch dort.
  - Die **lesefreundliche Kopie** macht aus einem Scan echten Text (Absätze
    zusammengeführt, Lücken als Unterstriche); Abbildungen bleiben als Bild.
  - App wird dadurch rund 9 MB größer (Download etwa 4,5 MB).
- **Fotos von Arbeitsblättern aufbereiten**: Blattecken werden automatisch
  gefunden (nachziehen möglich), das Foto wird gerade gezogen, zugeschnitten,
  gedreht und wahlweise aufgehellt (Schatten weg), in Graustufen oder
  Schwarzweiß umgewandelt; DIN-A-Format wird erkannt. „Seite füllen“ setzt es
  formatfüllend aufs Blatt. Das Originalfoto bleibt erhalten.
- **Quellenangabe** unter Bildern und Ausschnitten – beim Ausschneiden mit
  Seitenzahl (gedruckte Seitenzahl des Buchs, wenn das PDF sie kennt).
- **Entfernen**: Text oder Bild in einem geöffneten PDF antippen oder einen
  Rahmen ziehen – es verschwindet. Abdeckfarbe kommt automatisch aus der Seite.
- **Wirklich löschen statt verdecken**: Beim Export werden Schriftzeichen,
  Bilder und Zeichnungen unter Abdeckungen (auch „Abdecken“ und „Text ändern“)
  aus dem PDF entfernt; der Rest der Zeile bleibt pixelgenau stehen. Geprüft
  mit PDFs aus LibreOffice, LaTeX, Browser-Druck, ReportLab und Matplotlib.
  Wo das nicht sicher geht (Bild nur teilweise abgedeckt), wird nur diese
  Seite als Bild ausgegeben – mit eingebrannter Abdeckung.
- **Lösungen in Vorlagen**: Abdeckungen „nur für Schüler“ – im Lösungsblatt
  bleibt das Original sichtbar. Aus einem Verlags-PDF mit Lösungen werden so
  Arbeitsblatt und Lösungsblatt.
- **Lücken als Felder erkennen**: Unterstriche, Punktlinien, Schreiblinien
  (untereinander → ein mehrzeiliges Feld) und leere Kästchen werden zu
  ausfüllbaren Feldern; Tabellen und Unterstreichungen bleiben unberührt.
- **Vorhandene Formularfelder** eines PDFs werden beim Öffnen übernommen
  (Text, Optionsfelder, Auswahllisten, Kästchen) – mit Lösung, Auswertung und
  ohne doppelte Felder im Export.
- **Neue Feldarten**: Einfachauswahl (runde Optionsfelder, „Als Einfachauswahl
  verbinden“), Auswahlliste (z. B. richtig/falsch, <, =, >), Ziffernkästchen,
  Freitext mit automatisch kleinerer Schrift.
- **Korrigierte PDFs zurückgeben**: grüne Häkchen, rote Kreuze, auf Wunsch die
  Lösung, Ergebnis und Kommentar oben, Antworten eingefroren; einzeln oder
  gesammelt in einer Datei zum Drucken.
- **Formular prüfen**: zu niedrige, überlappende, doppelt benannte Felder,
  Sonderzeichen in Auswahllisten, zu lange QR-Codes; Hinweise auch im Exportdialog.
- **Tab-Reihenfolge** zeilenweise von oben nach unten.
- **Platz schaffen**: Seite an einer Stelle teilen – darunter freier Platz,
  der Rest auf der nächsten Seite (auch bei PDF-Seiten).
- **Startbildschirm**: Neues Blatt, PDF öffnen, Beispielblatt, Meine Blätter,
  „Weiterarbeiten“ und die zuletzt bearbeiteten Blätter; erreichbar über das
  Logo oben links und die Android-Zurücktaste
- **Einstellungen**: Startverhalten, Darstellung hell/dunkel/wie das Gerät,
  Schrift, Größe und Farbe neuer Texte, Farben der Werkzeuge (Markieren,
  Formen, Formeln, Schreiblinien), Strichstärke, Einrasten, Hilfen/Lösungen
  anzeigen, Hintergrund neuer Blätter, Notenschlüssel-Vorgabe
- **Über Blattwerk**: Erklärungen zu allen Bereichen, Tastenkürzel, Rechtliches
- **Farben**: Werkzeug-Farbe schon vor dem Zeichnen wählbar; Funktionsgraphen
  mit eigener Farbe und gestrichelt; Schreiblinien in vier Farben
- **Text**: Formatierung einzelner Wörter (fett, kursiv, unterstrichen,
  durchgestrichen, Farbe), Ausrichtung links/Mitte/rechts, Zeilenabstand 1,2/1,5/2,
  eigene Schriften (.ttf/.otf, werden auf dem Gerät gespeichert)
- **Formeln**: Brüche, Wurzeln (auch n-te), Potenzen, Indizes, Strecken,
  Vektoren, Sonderzeichen über Knöpfe
- **Tabellen/Wertetabellen**: leere Zellen im PDF ausfüllbar, Lösungen je Zelle,
  y-Werte auf Knopfdruck aus einem Funktionsterm
- **Funktionsgraphen** im Koordinatensystem (Schulschreibweise: 0,5x + 2, x², |x|,
  sqrt(x) …), Punkte „A(1|3)“, Graph wahlweise nur im Lösungsblatt
- **Formen**: Strecke, Pfeil, Doppelpfeil, Rechteck, Ellipse, Kreis (mit
  Mittelpunkt M und Radius r), Dreieck, Trapez, Parallelogramm, Raute, Drachen,
  Winkel mit Gradanzeige, Rechenkästchen. Ecken ziehbar; Vierecke behalten
  dabei ihre Eigenschaften. Seitenlängen und Winkel in der Leiste, Ecken
  wahlweise mit A, B, C, D beschriftet
- Neues oder geöffnetes Blatt beginnt immer mit dem Werkzeug „Auswählen“
- **Einrasten** an Raster, Seitenrand, Seitenmitte und anderen Elementen (mit
  Hilfslinien; Alt-Taste schaltet es kurz ab)
- **Mehrfachauswahl** (Umschalt+Klick, Rahmen ziehen, „Weitere auswählen“ am
  Tablet), ausrichten, verteilen, kopieren und einfügen – auch auf andere
  Seiten und Blätter
- **Seiten**: aus weiteren PDFs einfügen (Vorschau, Auswahl), duplizieren,
  drehen; **Ausschnitt** aus einem PDF als Bild in Originalgröße
- **Ebenen** Grundblatt/Hilfe/Lösung; Export als Schülerfassung, mit Hilfen
  und als Lösungsblatt in einem Schritt
- **QR-Code zur Selbstkontrolle** mit den Lösungen der Seite (offline lesbar)
- **Rücklauf**: ausgefüllte Schüler-PDFs auswerten – je Aufgabe (Anteil richtig,
  häufigste falsche Antworten) und je Schüler, CSV-Export. Zahlen werden auch
  als Bruch oder mit Komma erkannt. Nichts wird gespeichert.
- **Klassenarbeit**: Punktekästchen mit AFB und Kompetenz (KC Niedersachsen),
  Summen, Notenschlüssel, Erwartungshorizont als Seite nur im Lösungsblatt
- **Lesefreundliche Kopie**: Schrift ≥ 13 pt, Zeilenabstand 1,5, Inhalte
  rutschen nach und laufen auf neue Seiten über

### Gefunden und behoben bei der Prüfung

| Problem | Folge | Behebung |
|---|---|---|
| Textbreiten über die Browser-Schrift gemessen | Kleine Abweichungen im Umbruch zwischen Bildschirm und PDF | Beide messen mit denselben fontkit-Schriften |
| Wörter einzeln ins PDF geschrieben | Kopierter Text ohne Leerzeichen, schlechteres Vorlesen | Gleich formatierte Wörter einer Zeile als ein Text |
| Winkel und Strecken über die ganze Hülle anfassbar | Ein Winkel verdeckte Elemente darunter | Nur die Linien selbst (breiter, unsichtbarer Streifen) |
| Einrasten an der gepolsterten Hülle von Strecken | Elemente rasteten 4 pt neben dem Endpunkt ein | Strecken rasten an ihren Punkten ein |
| Seite drehen: Elemente behielten Breite, Lage wurde gedreht | Breite Felder ragten über den Seitenrand | Mitte wandert mit, Lage wird auf die Seite begrenzt |
| Seiten neu aufgebaut (duplizieren, Rückgängig) | Ansicht sprang, „aktuelle Seite“ wechselte unbemerkt | Scrollposition bleibt, neue Seite wird gezeigt |
| Werkzeug gewählt, während ein Element ausgewählt war | Die Leiste zeigte das Element statt der Werkzeug-Optionen | Werkzeugwahl hebt die Auswahl auf |
| Einfügen am Seitenrand bei Strecken | Punkte und Hülle liefen auseinander | Einfügen verschiebt über `moveObj` |
| Tabelle an der Ecke ziehen | Zeilenhöhe sprang | Formel vereinfacht |
| Eigene Schriften im localStorage-Ersatz | Nach Neustart verloren | Werden mit Daten zurückgelesen |
| Wertetabelle aus Funktion bei nur einer Zeile | Skriptfehler | Hinweis statt Absturz |
| Ausfüllfelder ohne gespeicherte Ansicht (manche Apps) | Beim Einfrieren verschwanden die Antworten | Alle Felder werden vorher neu gezeichnet, Sonderzeichen mit Noto Sans |
| pdf-lib nach dem Löschen von Objekten | poppler meldete „Invalid XRef entry“ | Lücken werden mit leeren Platzhaltern gefüllt |
| `docs/.nojekyll` war leer | Beim Hochladen über github.com fiel die Datei weg, die Prüfung „Rechtstexte“ schlug im CI fehl | Datei hat jetzt einen Inhalt |
| Lösung mit Alternativen auf dem Bildschirm | „2 \| m = 2“ roh angezeigt | „2 oder m = 2“ wie im Lösungsblatt |

### Übernahme älterer Daten

Blätter und Projektdateien aus 1.0 öffnen unverändert: Text wird zu
formatierten Läufen, das Original-PDF zur Quelle `main`, die alte Ablage der
PDF-Datei wird weiter gelesen. smoketest.js prüft beides.

### Prüfungen

- smoketest.js: 193 Prüfungen, dazu echte Prüf-PDFs in `test/vorlagen/` (vorher 53), darunter Lesbarkeit des QR-Codes
  (jsQR), Farben und Lage im gerenderten PDF, Rundreise der Auswertung mit
  per pdf-lib ausgefüllten Schüler-PDFs, Formel-Einschleusung in der CSV
- Gegenprobe mit absichtlich eingebauten Fehlern (Untermengen-Schriften,
  falsche Fassungsfilter, keine ausfüllbaren Zellen, Zahlenvergleich, CSV-Schutz,
  QR-Inhalt, Umbruch der lesefreundlichen Kopie, Einrasten, Zeichen-Löschung,
  Lösungs-Abdeckung, Optionsfeld-Bewertung, Tabellen-Ausschluss,
  Tab-Reihenfolge, Querverweis-Lücken, Feld-Widgets, Feldansichten,
  Bildressourcen, Seitenteilung, eingebrannte Abdeckung): jede wird erkannt

## 1.0.0 – erste App-Fassung (Oktober 2026)

Aus dem Browser-Prototyp entstanden. Vor dem Umbau wurde der gesamte Code
geprüft. Gefundene Fehler und was dagegen getan wurde:

### Fehler, die Nutzer getroffen hätten

| Problem | Folge | Behebung |
|---|---|---|
| Anzeige in Systemschrift (Arial/Roboto), Export in Helvetica | Auf Android brach der Text im PDF an anderer Stelle um als auf dem Bildschirm | Eigene Schriften (Noto) für Anzeige **und** Export; Grundlinie wird gemessen statt geschätzt |
| Sonderzeichen wie π, ≤, √ | Im PDF als „?“ | Noto-Schriften plus Noto Sans Math; Zeichen werden je Schrift aufgeteilt |
| Untermengen-Bildung der Schriften (pdf-lib/fontkit) | Text im PDF unsichtbar, aber durchsuchbar – nur am gerenderten Bild erkennbar | Abgeschaltet; Schriften vorab reduziert (make-fonts.sh); Test vergleicht jede Zeile im gerenderten PDF |
| Leeres neues Textfeld + „Rückgängig“-Knopf | Eine frühere Änderung verschwand mit | `endEdit()` meldet das Verwerfen, `undo()` nimmt dann keinen weiteren Schritt zurück |
| Seitenbilder ohne Größenbegrenzung | iPad/iPhone: ab einigen Seiten weiße Seiten (Canvas-Speichergrenze) | Höchstens 6 Megapixel je Seite, Seiten weit außerhalb geben ihren Speicher frei |
| Text-Werkzeug legte schon beim Aufsetzen des Fingers an | iOS öffnet die Tastatur nur zuverlässig nach einer abgeschlossenen Geste; Scrollen mit einem Finger war im Text-Werkzeug unmöglich | Anlegen erst beim Loslassen, Bewegung zählt als Scrollen |
| Zahlenfelder `type=number` | Deutsches Komma („2,5“) wurde ignoriert | Textfelder mit Kommaverarbeitung; Minuszeichen über Tastatur oder −/+ |
| Speichern in localStorage (inkl. PDF als Text) | Ab ~5 MB still verloren; bei jeder Änderung das ganze PDF neu kodiert | IndexedDB, PDF einmal als Binärdaten; Ersatz localStorage mit Fehlermeldung |
| Projektdatei ungeprüft übernommen | Manipulierte Datei konnte die Oberfläche stören | Alle Werte werden auf Typ und Bereich gebracht; Test mit feindlicher Datei |
| Altes PDF nach Öffnen eines neuen nicht freigegeben | Speicher wuchs mit jedem geöffneten PDF | `pdf.destroy()` beim Wechsel |
| Bildauswahl ohne Kamera-Hinweistext in iOS | Absturz bei „Foto aufnehmen“ | `NSCameraUsageDescription` gesetzt, Workflow und validate.js prüfen es |
| HEIC-Fotos vom iPhone | Nicht einbettbar | Werden beim Einfügen nach JPEG umgerechnet |
| Koordinaten-Beschriftung mit Gleitkomma-Schleife | Letzte Zahl fehlte bei manchen Bereichen | Schleife über ganze Zahlen |
| Panel-Klick auf „Fett“ während der Bearbeitung | Jeder Klick ein eigener Rückgängig-Schritt mit halbem Text | Schnappschuss gehört zur Bearbeitung |

### Neu für die App

- „Meine Blätter“: automatische Ablage auf dem Gerät, Liste mit Öffnen und Löschen
- Export über das Teilen-Menü wie in FairMix (Dateiname über `df:`, iPad-Popover-Anker)
- Zwei-Finger-Zoom
- Android-Zurücktaste: Dialog → Bearbeitung → Auswahl → Werkzeug → App
- Sofortiges Sichern beim Wechsel in den Hintergrund (iOS beendet ohne Vorwarnung)
- Strenge Content-Security-Policy: die App lädt nichts aus dem Netz
- Sichere Bereiche (Notch, Home-Indikator) berücksichtigt
- Rechtstexte, Lizenzseite, Privacy-Manifest

### Prüfkette

- `validate.js`: 16 Prüfgruppen (Versionen, Dateien im Paket, iOS-Hinweistexte,
  CSP, Icons ohne Alphakanal, Rechtstexte aktuell, Geheimnisse nicht im Repo)
- `smoketest.js`: 53 Prüfungen im echten Browser, jedes exportierte PDF wird
  mit pdf-lib, pdf.js und pdftoppm von außen kontrolliert
- Nachgewiesen per Mutation: Untermengen-Bildung an, Rückgängig-Fehler wieder
  eingebaut und unmaskierte Beschriftung werden jeweils erkannt
