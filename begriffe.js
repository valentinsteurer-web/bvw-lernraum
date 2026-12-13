// Ziel im Lernstoff, dann je Zeile Begriff und Varianten | Kurzantwort | Vertiefung.
const bvwLexikon = `
@s3b0
Kaufvertrag/Kaufverträge|Der Verkäufer liefert die Ware und sorgt dafür, dass sie dem Käufer gehört. Der Käufer nimmt die Ware an und zahlt.|Bestellt ein Hotel 20 Badetücher und sagt der Händler rechtzeitig zu genau diesen Bedingungen zu, gilt der Vertrag.
Vertragspartner/Vertragsparteien/Käufer und Verkäufer|Die Vertragspartner sind die Personen oder Unternehmen, die den Vertrag miteinander abschließen.|Beim Einkauf eines Hotels sind das etwa das Hotel als Käufer und die Wäscherei als Verkäuferin.
Käufer/Pflichten des Käufers|Der Käufer muss die richtige, vertragsgemäß gelieferte Ware annehmen und den vereinbarten Preis rechtzeitig zahlen.|Kauft das Hotel auf Ziel, zahlt es bis zum vereinbarten späteren Termin.
Verkäufer/Pflichten des Verkäufers|Der Verkäufer muss die vereinbarte Ware richtig und pünktlich liefern und dem Käufer das Eigentum übertragen.|Bei einem vereinbarten Eigentumsvorbehalt gehört die Ware dem Käufer erst nach vollständiger Zahlung.
@s3b1
ABGB/Allgemeines Bürgerliches Gesetzbuch|ABGB steht für Allgemeines Bürgerliches Gesetzbuch. Es regelt unter anderem Verträge in Österreich.|Es regelt etwa, wie ein Kaufvertrag entsteht und welche Rechte Käufer bei Mängeln haben. Besondere Gesetze können diese Regeln ergänzen oder ändern.
@s3b2
UGB/Unternehmensgesetzbuch|UGB steht für Unternehmensgesetzbuch. Es enthält besondere Regeln für Unternehmer und unternehmensbezogene Geschäfte.|Kauft ein Hotel beim Großhändler ein, muss es die Lieferung prüfen und Mängel rechtzeitig melden.
@s3b3
KSchG/Konsumentenschutzgesetz/Konsumentenschutz/Verbraucherschutz|KSchG bedeutet Konsumentenschutzgesetz. Es schützt Verbraucher bei Geschäften mit Unternehmen, etwa vor unfairen Vertragsbedingungen.|Kaufst du privat im Möbelhaus, bist du Verbraucher. Das KSchG allein gibt dir beim gewöhnlichen Ladenkauf kein allgemeines Recht, die Ware ohne Grund zurückzugeben.
FAGG/Fern- und Auswärtsgeschäfte-Gesetz|Das Fern- und Auswärtsgeschäfte-Gesetz schützt Verbraucher etwa beim Onlinekauf. Meist gilt ein 14-tägiges Rücktrittsrecht.|Das FAGG gilt für bestimmte B2C-Geschäfte im Fernabsatz oder außerhalb von Geschäftsräumen. Es gibt Ausnahmen, etwa bei Maßanfertigungen. Bei B2B und C2C gilt es nicht.
VGG/Verbrauchergewährleistungsgesetz|Das Verbrauchergewährleistungsgesetz regelt die Gewährleistung bei vielen B2C-Käufen von Waren und digitalen Leistungen.|Hat dein privat gekaufter neuer Laptop schon bei Übergabe einen Defekt, kannst du vom Händler grundsätzlich zuerst Reparatur oder Austausch verlangen.
@s3b4
ECG/E-Commerce-Gesetz|Das E-Commerce-Gesetz regelt unter anderem die Informationspflichten von Onlineanbietern.|Ein Webshop muss den Anbieter erkennbar machen und erklären, wie man Eingabefehler vor der Bestellung korrigiert.
PHG/Produkthaftungsgesetz|PHG bedeutet Produkthaftungsgesetz. Es regelt die Haftung für bestimmte Schäden, die ein fehlerhaftes Produkt verursacht.|Verletzt ein defekter Wasserkocher jemanden, geht es um Produkthaftung. Für den kaputten Wasserkocher selbst prüfst du die Gewährleistung.
@s3b6r1c0
B2B/Business to Business/Unternehmergeschäft|B2B bedeutet Business to Business. Beide Seiten handeln für ihr Unternehmen.|Ein Hotel bestellt Bettwäsche für Gästezimmer bei einem Händler. Das FAGG gilt hier nicht.
@s3b6r2c0
B2C/Business to Consumer/Verbrauchergeschäft/Verbraucherkauf|B2C bedeutet Business to Consumer. Ein Unternehmen verkauft an einen Verbraucher, der privat kauft.|Die Rezeptionistin kauft beim selben Händler Bettwäsche für zu Hause. Bei einem erfassten Webshopkauf schützt sie auch das FAGG.
@s3b6r3c0
C2C/Consumer to Consumer/Privatkauf|C2C bedeutet Consumer to Consumer. Eine Privatperson verkauft an eine andere Privatperson.|Du kaufst gebrauchte Ski von einer Privatperson über eine Plattform. Das FAGG gibt dir dafür kein Rücktrittsrecht.
@s3b5
Geschäftsarten/Vertragsarten B2B B2C C2C|B2B – Unternehmen an Unternehmen. B2C – Unternehmen an Privatperson. C2C – Privatperson an Privatperson.|Entscheidend ist, wer für welchen Zweck kauft und verkauft. Auch in demselben Webshop können B2B- und B2C-Geschäfte stattfinden.
Verbraucher/Konsument/Privatperson|Ein Verbraucher schließt ein Geschäft ab, das nicht zum Betrieb seines Unternehmens gehört.|Eine Hotelchefin kauft privat einen Fernseher für ihr Wohnzimmer. Bei diesem Kauf ist sie Verbraucherin.
Zwingendes Recht|Zwingende Regeln sind verpflichtend. Manche Schutzregeln darf man nur zugunsten der geschützten Person ändern.|Ein Händler darf bei einem gewöhnlichen B2C-Kauf neuer Ware die gesetzliche Gewährleistung nicht von vornherein ausschließen.
Nachgiebiges Recht/dispositives Recht|Nachgiebiges Recht gilt, wenn die Vertragspartner nichts anderes wirksam vereinbaren.|Dürfen sie die Lieferzeit selbst festlegen, hat der vereinbarte Termin Vorrang vor der gesetzlichen Grundregel.
@s3ba0
Vertragsfreiheit|Grundsätzlich darfst du entscheiden, ob, mit wem und zu welchen Bedingungen du einen Vertrag abschließt.|Die Abschlussfreiheit betrifft die Entscheidung für den Vertrag, die Inhaltsfreiheit seine Bedingungen. Zwingende Gesetze setzen Grenzen.
Abschlussfreiheit|Du kannst grundsätzlich wählen, ob du einen Vertrag abschließt und mit wem.|Ein Restaurant darf normalerweise seinen Getränkelieferanten selbst auswählen.
Inhaltsfreiheit|Die Parteien dürfen die Bedingungen eines Vertrags innerhalb der gesetzlichen Grenzen selbst festlegen.|Sie können etwa Liefertermin und Preis aushandeln.
@s3ba1
VKrG/Verbraucherkreditgesetz|Das Verbraucherkreditgesetz schützt Verbraucher bei bestimmten Kreditverträgen. Die Abkürzung lautet VKrG.|Die Bank muss unter anderem über Kreditkosten und effektiven Jahreszins informieren, damit du Angebote vergleichen kannst.
@s4b5r1c0
Anpreisung/Werbung|Eine Anpreisung macht auf ein Produkt aufmerksam und lädt meist erst dazu ein, ein Angebot zu machen.|Ein Fahrrad im Werbeprospekt um 500 € ist normalerweise noch kein verbindliches Angebot an jeden Leser.
@s4b5r2c0
Anfrage|Mit einer Anfrage bittet ein Interessent um Informationen. Er verpflichtet sich damit noch nicht zum Kauf.|„Können Sie uns 30 Handtücher liefern und wie viel kostet das?“ ist eine Anfrage.
@s4b0
Angebot/verbindliches Angebot/Offert/Antrag|Der Verkäufer sagt dir, welche Ware er dir in welcher Menge zu welchem Preis verkaufen will.|Ist das Angebot verbindlich, reicht dein rechtzeitiges Ja zu diesen Bedingungen. Auch der Käufer kann das Angebot machen.
@s4b7
Bindungswille|Der Verkäufer will zu den genannten Bedingungen verkaufen, wenn du rechtzeitig zustimmst.|Er bietet dir ein Fahrrad um 500 € an. Nimmst du rechtzeitig an, kann er nicht einfach 550 € verlangen.
@s4b0
Annahme/Vertragsannahme/unveränderte Annahme|Du stimmst einem Angebot rechtzeitig zu, ohne Preis, Menge oder andere Bedingungen zu ändern.|„Ich nehme das Rad um 500 €“ passt zum Angebot über 500 €. „Ich zahle nur 450 €“ ist ein neues Angebot.
@s4ba0
Bestellung|Mit der Bestellung erklärt der Käufer, welche Ware er zu welchen Bedingungen kaufen will.|Bestellt der Käufer rechtzeitig zu genau den angebotenen Bedingungen, entsteht der Vertrag. Sonst kann die Bestellung selbst das Angebot sein.
@s4b0
Zustandekommen eines Kaufvertrags/Vertragsabschluss/Vertragsschluss|Ein Kaufvertrag entsteht durch zwei übereinstimmende Willenserklärungen. Einer macht das Angebot, der andere nimmt es rechtzeitig zu denselben Bedingungen an.|Angebot und Annahme müssen übereinstimmen. Auch der Käufer kann das Angebot machen, etwa mit einer Onlinebestellung.
@s4b2
Bindungsdauer/Bindungsfrist/Annahmefrist|So lange muss sich der Anbieter an sein Angebot halten. „Gültig bis Freitag“ heißt, dass dein Ja spätestens am Freitag ankommen muss.|Ohne Frist sagst du im Gespräch oder am Telefon grundsätzlich gleich zu. Bei einer E-Mail bleibt eine angemessene Zeit zum Überlegen und Antworten.
Freibleibend/unverbindliches Angebot/Freizeichnungsklausel|Der Verkäufer behält sich vor, ob er zu diesem Preis und zu diesen Bedingungen verkauft. Deine Bestellung allein reicht dann meist noch nicht.|Wirbt er mit „500 € freibleibend“, kannst du das Fahrrad bestellen. Der Verkäufer muss deiner Bestellung aber noch zustimmen.
@s4b0
Willenserklärung|Damit sagst oder zeigst du, was du verbindlich vereinbaren willst.|„Ich kaufe das Rad um 500 €“ kann eine Annahme sein, wenn dir genau dieses Angebot vorliegt.
@s4b8
Schlüssiges Handeln/konkludentes Handeln/stillschweigende Willenserklärung/eindeutiges Verhalten/schlüssig|Du zeigst mit dem, was du tust, dass du zustimmst. Du musst dafür nichts sagen.|Du legst ein Brot auf das Kassenband und bezahlst. Damit zeigst du, dass du es kaufen willst.
Formfreiheit/Vertragsformen|Du kannst einen Kauf meist mündlich, schriftlich, elektronisch oder durch dein Handeln abschließen.|An der Kasse kannst du zum Beispiel einfach die Ware hinlegen und bezahlen. Für manche Verträge schreibt das Gesetz eine bestimmte Form vor.
@s4b3
Gültigkeitsvoraussetzungen/Gültigkeit/Freiwilligkeit|Beide Seiten müssen geschäftsfähig sein und freiwillig zustimmen. Der Vertragsinhalt muss möglich und erlaubt sein.|Prüfe zuerst die Beteiligten, dann Angebot und Annahme und schließlich den Inhalt. Eine rechtswidrige Drohung kann die Erklärung anfechtbar machen.
@s4b4
Geschäftsfähigkeit/Minderjährige/Altersgrenzen|Geschäftsfähigkeit bedeutet, dass du selbst einen gültigen Vertrag abschließen kannst. Bei Kindern und Jugendlichen kommt es auf das Alter und den Kauf an.|Ein Kind darf etwa ein Eis kaufen und gleich bezahlen. Mit 14 darfst du eigenes Geld ausgeben, wenn genug für deinen Lebensunterhalt bleibt. Mit 18 bist du grundsätzlich voll geschäftsfähig.
@s4ba0
Allgemeine Anfrage|Du bittest um einen Überblick über das Angebot eines Verkäufers.|„Bitte schicken Sie uns Ihren Katalog mit Preisliste.“
Konkrete Anfrage/bestimmte Anfrage|Du fragst nach den Bedingungen für eine bestimmte Ware und Menge.|„Was kosten 40 weiße Badetücher mit Lieferung bis Freitag?“
Verlangtes Angebot|Der Verkäufer bietet etwas an, weil ein Interessent vorher angefragt hat.|Nach der Anfrage des Hotels schickt die Wäscherei ein Angebot für 40 Handtücher.
Unverlangtes Angebot|Der Anbieter macht von sich aus ein Angebot, ohne vorherige Anfrage.|Ob es verbindlich ist, hängt vom Inhalt und Bindungswillen ab.
@s5b0
Gesetzliche Bestandteile/gesetzliche Bestandteile des Kaufvertrags|Käufer, Verkäufer, Art und Qualität der Ware, Menge und Preis müssen feststehen oder bestimmbar sein.|Beispiel – Das Hotel kauft beim Großhändler 20 kg Bio-Rindfleisch zu 15 € je kg. Zusätzlich kann man Lieferung und Zahlung regeln.
Kaufgegenstand/Ware/Warenart|Der Kaufgegenstand ist das, was verkauft wird.|Bei einer Bestellung über 20 kg Rindfleisch ist Rindfleisch die Ware und 20 kg die Menge.
Qualität/Beschaffenheit/Muster/Probe|Die Qualität beschreibt die Eigenschaften der Ware. Man kann sie etwa mit einem Muster festlegen.|Das Hotel verlangt weiße Handtücher aus reiner Baumwolle, die dem vereinbarten Muster entsprechen.
Menge/Quantität|Die Menge sagt, wie viel der Verkäufer liefern muss.|20 Stück, 5 Liter und 10 kg sind unterschiedliche Mengenangaben.
Kaufpreis/Preis/Festpreis|Der Kaufpreis ist der Betrag, den der Käufer für die Ware schuldet. Ein Festpreis bleibt wie vereinbart gleich.|20 kg zu 15 € je kg ergeben 300 €. Ein variabler Preis braucht eine nachvollziehbare Berechnungsgrundlage.
@s5b1
Kaufmännische Bestandteile/Liefer- und Zahlungsbedingungen|Sie legen fest, wie Lieferung und Zahlung ablaufen, etwa Ort, Zeitpunkt, Kosten und Zahlungsweise.|„Lieferung frei Haus am Montag, Zahlung binnen 14 Tagen“ regelt die Abwicklung.
Lieferort|Der Lieferort ist der vereinbarte Ort, an dem der Verkäufer die Ware liefern muss.|Die Parteien vereinbaren die Warenannahme des Hotels als Lieferort.
Lieferzeit/Liefertermin/Lieferfrist|Die Lieferzeit bestimmt, wann die Ware geliefert werden muss.|„Am 3. Mai“ ist ein Termin, „binnen zehn Tagen“ eine Frist.
Zahlungsbedingungen/Zahlungsziel/Zahlungsfrist|Die Zahlungsbedingungen regeln, wann und wie gezahlt wird. Das Zahlungsziel gibt an, bis wann gezahlt werden muss.|„30 Tage netto ab Rechnungsdatum“ heißt, dass der volle Betrag innerhalb dieser Frist zu zahlen ist.
@s9b1
Rabatt/Preisnachlass|Ein Rabatt senkt den vereinbarten Preis, etwa weil du viel bestellst.|10 % Mengenrabatt auf 1.000 € sind 100 €. Du zahlst vor weiteren Abzügen 900 €.
Skonto/Skontofrist|Skonto ist ein Preisnachlass, den du bei Zahlung innerhalb einer bestimmten kurzen Frist abziehen darfst.|Bei 900 € Rechnungsbetrag und 2 % Skonto sparst du 18 €. Innerhalb der Skontofrist zahlst du 882 €.
Netto/Nettopreis/Brutto/Bruttopreis|Bei Preisen bedeutet netto ohne Umsatzsteuer und brutto inklusive Umsatzsteuer. Bei „30 Tage netto“ bedeutet netto ohne Abzug.|100 € netto plus beispielsweise 20 € Umsatzsteuer ergeben 120 € brutto.
@s9b2
Bezugskalkulation|Du ziehst vom Listeneinkaufspreis zuerst Rabatt und dann Skonto ab. Danach addierst du die Bezugskosten und erhältst den Einstandspreis.|1.000 € minus 10 % Rabatt ergeben 900 €. Davon ziehst du 2 % Skonto ab und addierst 30 € Fracht. Das ergibt 912 €.
Listeneinkaufspreis/Listenpreis|Das ist der Einkaufspreis vor Abzug von Rabatt und Skonto.|Stehen 1.000 € in der Preisliste, beginnt die Bezugskalkulation bei 1.000 €.
Zieleinkaufspreis/Zielpreis|Der Zieleinkaufspreis ist der Listeneinkaufspreis abzüglich Rabatt.|1.000 € minus 10 % Rabatt ergeben 900 €. Von diesem Betrag berechnest du das Skonto.
Bareinkaufspreis/Barpreis|Der Bareinkaufspreis ist der Zieleinkaufspreis abzüglich Skonto.|900 € minus 2 % Skonto ergeben 882 €.
Bezugskosten|Das sind zusätzliche Kosten, damit die eingekaufte Ware zum Betrieb gelangt.|Dazu gehören etwa Fracht oder Transportversicherung, die der Käufer trägt.
Einstandspreis/Bezugspreis|Der Einstandspreis zeigt, was die Ware im Einkauf einschließlich Bezugskosten kostet. Du addierst die Bezugskosten zum Bareinkaufspreis.|882 € Bareinkaufspreis plus 30 € Fracht ergeben 912 € Einstandspreis.
@s5ba0
Circa-Menge/Zirka-Menge/ungefähre Menge|Eine Circa-Menge lässt eine begrenzte Abweichung von der genannten Menge zu.|Wie groß sie sein darf, hängt von der Vereinbarung oder den üblichen Umständen ab. Es gibt keinen pauschalen Prozentsatz für jeden Kauf.
Variabler Preis/Indexpreis|Der Preis richtet sich nach einer vereinbarten, nachvollziehbaren Größe.|Ein Vertrag kann den Preis an einen veröffentlichten Index binden.
@s6b0
Besondere Bestandteile|Das sind zusätzliche Vereinbarungen für einen Kauf, etwa ein Eigentumsvorbehalt oder eine Vertragsstrafe.|Prüfe, was die Parteien tatsächlich vereinbart haben. Gesetzlicher Verbraucherschutz gilt bei erfüllten Voraussetzungen auch ohne besondere Klausel.
AGB/Allgemeine Geschäftsbedingungen|AGB steht für Allgemeine Geschäftsbedingungen. Das sind vorformulierte Regeln für viele Verträge.|Der Kunde muss vor oder bei Vertragsabschluss die Möglichkeit haben, sie zu lesen. Ein erstmaliger Verweis auf der späteren Rechnung kommt grundsätzlich zu spät.
@s6b1
Eigentumsvorbehalt|Die Ware gehört bis zur vollständigen Bezahlung dem Verkäufer.|Ein Restaurant nutzt den gelieferten Kühlschrank bereits. Nach der letzten Zahlung gehört er dem Restaurant.
Eigentum/Eigentumsübergang|Eigentum heißt, dass dir die Sache rechtlich gehört. Beim Kauf brauchst du dafür in der Regel Vertrag und Übergabe.|Beim vereinbarten Eigentumsvorbehalt bekommt der Käufer das Eigentum erst mit vollständiger Zahlung.
Besitz|Wer eine Sache besitzt, hat sie tatsächlich bei sich oder unter Kontrolle und will sie für sich haben.|Beim Kauf unter Eigentumsvorbehalt kann das Restaurant den Kühlschrank schon besitzen, obwohl der Verkäufer noch Eigentümer ist.
@s6b2
Pönale/Vertragsstrafe/Konventionalstrafe|Die Pönale ist eine vorher vereinbarte Strafe für eine Vertragsverletzung.|Vereinbart sind 50 € je Tag Lieferverzug. Bei drei Tagen wären das unter den vereinbarten Voraussetzungen 150 €.
Reugeld|Gegen Zahlung des vereinbarten Reugelds darfst du vom Vertrag zurücktreten.|Beispiel – Du darfst die Bestellung gegen 80 € Reugeld stornieren.
@s6b3
Umtausch/Rückgabe/Umtauschrecht|Im Laden hast du bei fehlerfreier Ware grundsätzlich keinen gesetzlichen Anspruch auf Umtausch. Der Händler kann ihn freiwillig anbieten.|Passt dir nur die Farbe nicht, frag nach den Umtauschbedingungen. Bei einem Fehler prüfst du die Gewährleistung.
@s6ba1
Stornogebühr/Storno|Eine Stornogebühr ist ein Betrag, den man bei einer Absage nach den wirksamen Vertragsbedingungen zahlen muss.|Prüfe bei einer Hotelbuchung, bis wann du kostenlos absagen kannst und welcher Betrag danach gilt.
@s6ba2
Verpackung|Die Verpackung schützt die Ware und erleichtert Transport und Lagerung.|Auf einer Kaffeepackung stehen außerdem Informationen für Käufer. Die Gestaltung kann den Verkauf fördern.
@s7b2
Gefahrtragung/Gefahrenübergang/Gefahrübergang/Transportrisiko|Wer das Transportrisiko trägt, muss für den Verlust aufkommen, wenn die Ware unterwegs ohne Verschulden verloren geht oder beschädigt wird.|Wer das Porto bezahlt, trägt nicht automatisch auch das Transportrisiko.
@s9b0r4c0
Kauf auf Ziel/Zielkauf/auf Ziel|Der Käufer bekommt die Ware jetzt und bezahlt erst zu einem späteren Termin.|Das Restaurant erhält den Kühlschrank heute und hat 30 Tage Zeit zum Zahlen. Ein Eigentumsvorbehalt muss gesondert vereinbart sein.
@s7b0
Ordnungsgemäße Erfüllung/Erfüllung des Kaufvertrags|Beide Seiten halten den Vertrag ein. Der Verkäufer liefert wie vereinbart, der Käufer nimmt an und zahlt pünktlich.|Kontrolliere Ware, Menge, Qualität, Ort, Zeit, Rechnung und Zahlung.
@s7b1
Promptgeschäft/Sofortgeschäft|Ohne andere Vereinbarung liefert der Verkäufer sofort, also ohne unnötige Verzögerung.|Beim Kauf einer lagernden Kaffeemühle zur sofortigen Mitnahme liegt ein Promptgeschäft vor.
Termingeschäft/gewöhnliches Termingeschäft|Die Lieferung ist für einen bestimmten Tag oder Zeitraum vereinbart. Beim gewöhnlichen Termingeschäft ist die Ware auch danach noch brauchbar.|Die Stühle sollen am Montag kommen. Das Hotel kann sie auch am Dienstag noch verwenden.
Fixgeschäft|Der genaue Liefertermin ist entscheidend. Eine spätere Lieferung wäre zum Beispiel für den Käufer nutzlos.|Eine Hochzeitstorte für das Hochzeitsfest kommt erst am Folgetag. Ein Datum allein macht einen Kauf noch nicht zum Fixgeschäft.
@s7b2
Erfüllungsort|Der Erfüllungsort ist der Ort, an dem eine Partei ihre Leistung erbringen muss.|Für die Lieferung kann das Lager des Verkäufers oder die Hotelküche vereinbart sein.
Lieferklausel/Lieferklauseln/Lieferbedingungen|Lieferklauseln regeln, wer den Transport bezahlt und wer den Verlust trägt, wenn die Ware unterwegs zufällig kaputtgeht oder verloren geht.|Das Hotel kann zum Beispiel die Lieferung bezahlt bekommen und trotzdem schon ab dem Versandlager das Transportrisiko tragen.
Einpunktklausel|Ab demselben Ort bezahlt der Käufer den weiteren Transport und trägt den Verlust, falls die Ware unterwegs zufällig beschädigt wird.|Der Käufer holt die Ware am Lager ab. Ab dort übernimmt er Transportkosten und Transportrisiko.
Zweipunktklausel|Ab welchem Ort bezahlt der Käufer den Transport? Ab welchem Ort trägt er einen zufälligen Schaden an der Ware? Bei der Zweipunktklausel sind das zwei verschiedene Orte.|Ein Lieferant bezahlt den Transport bis zum Hotel. Laut Vertrag trägt das Hotel schon ab dem Versandlager den Verlust, falls die Ware unterwegs zufällig kaputtgeht.
Frei Haus|Der Verkäufer bezahlt den Transport bis zum vereinbarten Ziel.|Prüfe gesondert, wann das Risiko übergeht. Die Kostenregel allein beantwortet diese Frage nicht immer.
@s7ba0
Versand/Verbraucherversand|Kaufst du privat bei einem Unternehmen, trägt meist der Händler den Verlust, wenn das Paket vor der Übergabe an dich verloren geht.|Beauftragst du selbst einen Paketdienst, den der Händler nicht angeboten hat, trägst du das Risiko schon bei der Übergabe an diesen Dienst.
Kostenübergang/Transportkosten/Fracht|Der Kostenübergang bezeichnet den Punkt, ab dem der Käufer die weiteren Transportkosten trägt.|Der Gefahrenübergang kann an einer anderen Stelle liegen.
@s7ba1
Selbstabholung|Der Käufer holt die Ware am vereinbarten Ort selbst ab.|Holt Herr Berger das Regal selbst ab, trägt er die Kosten und das Risiko seines anschließenden Transports.
@s7ba2
Übergabe/körperliche Übergabe|Bei der körperlichen Übergabe bekommt der Käufer die Ware direkt ausgehändigt.|Der Händler gibt dem Käufer die gekaufte Kaffeemaschine mit.
Symbolische Übergabe|Der Käufer bekommt ein Zeichen oder Mittel, das ihm den Zugriff auf die Ware ermöglicht.|Ein Schlüssel kann dem Käufer Zugang zu einem verschlossenen Lager mit der gekauften Ware geben.
Elektronische Übergabe/digitale Inhalte|Digitale Inhalte wie Programme oder Musik werden elektronisch bereitgestellt.|Der Käufer bekommt zum Beispiel einen Downloadlink für seine Software.
@s7ba3
Kaufvertrag prüfen/Vertragsprüfung|Prüfe zuerst Vertragspartner, Angebot und Annahme. Kontrolliere dann Ware, Menge, Qualität, Preis sowie Liefer- und Zahlungsbedingungen.|Vergleiche danach Bestellung, tatsächlich gelieferte Ware, Lieferschein und Rechnung. Benenne jede Abweichung genau.
Lieferschein|Der Lieferschein listet auf, was der Lieferant laut seinen Unterlagen geliefert hat.|Vergleiche die aufgeführten Mengen mit der Bestellung und zähle die tatsächlich gelieferten Stücke nach.
@s8b0
Unregelmäßige Erfüllung/Vertragsstörung|Eine Vertragspartei erfüllt ihre Pflicht gar nicht, zu spät oder fehlerhaft.|Der Verkäufer liefert zu spät oder mangelhaft, der Käufer nimmt die Ware nicht an oder zahlt zu spät.
Lieferverzug|Der Verkäufer liefert zu spät, am falschen Ort oder auf eine andere als die vereinbarte Art.|Beim gewöhnlichen Termingeschäft kann der Käufer weiter Lieferung verlangen oder den Rücktritt mit angemessener Nachfrist erklären. Beim Fixgeschäft gelten andere Regeln.
Verzug|Eine fällige Leistung wird nicht rechtzeitig wie geschuldet erbracht.|Liefert der Verkäufer verspätet, ist es Lieferverzug. Zahlt der Käufer zu spät, ist es Zahlungsverzug.
@s8ba0
Nachfrist|Eine Nachfrist ist zusätzliche Zeit, in der die säumige Vertragspartei doch noch leisten kann.|Bei einer verspäteten Möbellieferung kannst du den Rücktritt für den Fall erklären, dass auch eine angemessene Nachfrist verstreicht.
Deckungskauf|Der Verkäufer liefert zu spät. Du trittst wirksam zurück und kaufst die Ware bei einem anderen Anbieter.|Ist der erste Verkäufer an der Verspätung schuld und kostet der Ersatz mehr, kannst du die notwendigen Mehrkosten als Schadenersatz verlangen.
Schadenersatz|Schadenersatz soll einen entstandenen Schaden ausgleichen. Beim Vertragsbruch kommt es unter anderem auf Ursache und Verschulden an.|Bei verschuldetem Lieferverzug können nachgewiesene Mehrkosten eines nötigen Ersatzkaufs dazugehören.
@s8b1
Mangel/Sachmangel/Mängel/mangelhafte Ware|Eine Ware hat einen Mangel, wenn sie nicht die vereinbarten oder rechtlich zu erwartenden Eigenschaften hat.|Eine neue Waschmaschine, die nicht schleudert, ist mangelhaft.
Mängelarten/Arten von Mängeln|Ordne Mängel nach Erkennbarkeit, Behebbarkeit und Bedeutung ein.|Ein sichtbarer, leicht auszubessernder kleiner Kratzer kann gleichzeitig offen, behebbar und geringfügig sein.
Offener Mangel/offene Mängel|Ein offener Mangel ist bei üblicher Prüfung erkennbar.|Beim Auspacken sieht man sofort, dass drei Teller gesprungen sind.
Verborgener Mangel/versteckter Mangel/verdeckter Mangel/verborgene Mängel/geheimer Mangel|Ein verborgener Mangel fällt bei der üblichen Kontrolle zunächst nicht auf.|Ein innerer Defekt zeigt sich erst nach mehreren Waschgängen.
Behebbarer Mangel/behebbare Mängel|Ein behebbarer Mangel lässt sich beseitigen.|Ein defekter Schalter kann ersetzt werden.
Unbehebbarer Mangel/unbehebbare Mängel|Ein unbehebbarer Mangel lässt sich an der betroffenen Sache nicht beseitigen.|Ein als Original verkauftes gefälschtes Gemälde lässt sich nicht in das versprochene Original verwandeln.
Geringfügiger Mangel/geringfügige Mängel|Der Fehler beeinträchtigt die Sache nur wenig. Bei einem bloß geringfügigen Mangel gibt es keine Vertragsauflösung aus Gewährleistung.|Ein kleiner Kratzer an der Unterseite eines Tisches kann geringfügig sein.
Wesentlicher Mangel/erheblicher Mangel/wesentliche Mängel|Ein solcher Fehler beeinträchtigt den Gebrauch oder Wert der Sache erheblich.|Eine Waschmaschine mit kaputtem Motor lässt sich nicht wie vorgesehen benutzen.
@s8ba7
Rügepflicht/Mängelrügepflicht|Beim Warenkauf zwischen zwei Unternehmen muss der Käufer dem Verkäufer Mängel innerhalb einer angemessenen Frist melden.|Ein Hotel meldet dem Lieferanten, dass bei der heutigen Lieferung vier Tuben undicht waren, und bittet um Ersatz. Bei zu später Meldung kann es wichtige Ansprüche verlieren.
Untersuchungspflicht|Beim B2B-Warenkauf muss der Käufer die Lieferung so prüfen, wie es im Geschäft üblich und möglich ist.|Das Hotel kontrolliert etwa die gelieferten Salbentuben auf Schäden.
Mängelrüge/Reklamation/Rügen|Mit der Mängelrüge teilt der Käufer dem Verkäufer mit, was an der Lieferung mangelhaft ist.|Nenne Bestellung und Lieferung, beschreibe den Fehler und schlage eine Lösung vor.
Rügefrist|Die Rügefrist ist die angemessene Zeit, um einen Mangel dem Verkäufer zu melden.|Bei einem verborgenen Mangel zählt die Entdeckung. Es gibt keine feste Tageszahl für alle Waren.
@s8b2
Gewährleistung|Gewährleistung heißt, dass der Verkäufer gesetzlich für Mängel haftet, die bei der Übergabe schon da waren.|Meist verlangst du zuerst Reparatur oder Austausch. Unter bestimmten Voraussetzungen kannst du den Preis senken oder den Vertrag auflösen.
@s8b6
Gewährleistungsfrist/Gewährleistungsfristen|Ab der Übergabe gelten für bewegliche Sachen normalerweise zwei Jahre, für unbewegliche drei Jahre.|Auch beim gebrauchten Fahrrad vom Händler gelten grundsätzlich zwei Jahre. Die Verkürzung auf ein Jahr müssen Händler und Privatkäufer einzeln aushandeln.
@s8ba1
Beweislastvermutung/Beweislastumkehr/Vermutungsfrist/Beweislast|Zeigt sich beim üblichen privaten Warenkauf vom Händler im ersten Jahr ein Mangel, nimmt man an, dass er schon bei der Übergabe da war.|Der Verkäufer kann das Gegenteil beweisen. Bei Käufen nach den allgemeinen Regeln des ABGB gilt die Vermutung grundsätzlich sechs Monate.
@s8b2
Verbesserung/Reparatur|Der Verkäufer behebt den Mangel an der gelieferten Sache.|Der Händler lässt den defekten Schalter der Kaffeemaschine kostenlos ersetzen.
Austausch/Ersatzlieferung|Der Verkäufer liefert im Rahmen der Gewährleistung eine mangelfreie Sache als Ersatz.|Für die gesprungenen neuen Teller liefert der Händler unbeschädigte Teller.
Preisminderung|Der Käufer behält die mangelhafte Ware und der Preis wird entsprechend dem geringeren Wert herabgesetzt.|Das kommt etwa infrage, wenn eine Reparatur und ein Austausch unmöglich sind.
Vertragsauflösung/Wandlung/Vertragsaufhebung|Der Kauf wird rückgängig gemacht. Der Käufer gibt die Ware zurück und erhält sein Geld wieder.|Dafür müssen die rechtlichen Voraussetzungen vorliegen. Bei einem bloß geringfügigen Fehler geht das nicht.
@s8b3
Garantie|Eine Garantie ist eine freiwillige zusätzliche Zusage des Herstellers oder Verkäufers.|Eine Motorgarantie kann länger laufen als die gesetzliche Gewährleistung. Sie ersetzt die Gewährleistung nicht.
Produkthaftung|Produkthaftung betrifft Schäden an Menschen oder unter bestimmten Bedingungen an anderen Sachen durch ein fehlerhaftes Produkt.|Verletzt ein defektes Gerät einen Gast, kann der Hersteller haften. Den Defekt des Geräts selbst behandelt die Gewährleistung.
@s8ba3
Arglist/arglistig verschwiegener Mangel|Der Verkäufer kennt einen Fehler und verschweigt ihn absichtlich, obwohl er darüber aufklären müsste.|Er versteckt einen bekannten Motorschaden. Lerne dafür keine pauschale Gewährleistungsfrist von 30 Jahren.
@s8b4
Beleg/Rechnung|Ein Beleg dokumentiert einen Geschäftsvorgang. Eine Rechnung zeigt, welche Leistung zu welchem Preis verrechnet wird.|Zur Kontrolle vergleichst du Rechnung, Bestellung, Lieferschein und tatsächliche Lieferung.
Rechnungsprüfung/Belegprüfung/Rechnung prüfen/Beleg prüfen/Belegfehler|Prüfe formal die Pflichtangaben, sachlich die Übereinstimmung mit Bestellung und Lieferung und rechnerisch alle Beträge.|Kennzeichne die betroffene Position, schreibe Istwert und Sollwert dazu und fordere vom Aussteller eine korrigierte Rechnung an.
Umsatzsteuer/USt/Mehrwertsteuer/MwSt|Umsatzsteuer ist eine Steuer auf steuerpflichtige Umsätze. Sie wird beim Verkauf zum Nettopreis hinzugerechnet.|Bei einem angenommenen Steuersatz von 20 % ergeben 100 € netto und 20 € Steuer zusammen 120 € brutto.
@s8b4r1c0
Formaler Fehler/Formfehler/formelle Fehler/formale Prüfung/formale Fehler|Eine vorgeschriebene Angabe auf dem Beleg fehlt oder ist falsch.|Fehlt das Rechnungsdatum, markiere die fehlende Angabe und verlange eine korrigierte Rechnung.
@s8b4r2c0
Sachlicher Fehler/sachliche Prüfung/sachliche Fehler|Die Rechnung stimmt inhaltlich nicht mit der tatsächlichen Lieferung oder Vereinbarung überein.|Geliefert wurden 10 Stück. Stehen 12 Stück auf der Rechnung, ist die Menge falsch, selbst wenn 12 × 20 € korrekt berechnet wurde.
@s8b4r3c0
Rechnerischer Fehler/Rechenfehler/rechnerische Prüfung/rechnerische Fehler|Die Angaben stimmen, aber der Betrag wurde falsch ausgerechnet.|Auf der Rechnung stehen 10 Stück zu 20 € und als Summe 240 €. Richtig sind 200 €.
@s8ba6
Prüfvermerk/Beleg kennzeichnen/Rechnung beanstanden/Beanstandung|Im Prüfvermerk hältst du fest, wo der Fehler ist, was verrechnet wurde, was richtig wäre und welche Korrektur du verlangst.|„RE-1042, Pos. 2 beanstandet. Verrechnet wurden 12 Stück zu 20 € statt 10 Stück laut LS-57. Richtig sind 200 € netto statt 240 €. Bitte Rechnung korrigieren.“
Istwert/Sollwert/Ist- und Sollwert|Der Istwert ist der vorgefundene Wert. Der Sollwert ist der Wert, der laut Vereinbarung und Lieferung richtig wäre.|Rechnung 12 Stück, Lieferschein und Lieferung 10 Stück. Istwert 12, Sollwert 10, Differenz 2 Stück.
@s8b5
Annahmeverzug|Der Käufer nimmt eine ordnungsgemäß angebotene Lieferung nicht wie vereinbart an.|Das Hotel verweigert ohne Grund die richtige und pünktliche Getränkelieferung. Der Lieferant sollte den Vorgang dokumentieren.
Zahlungsverzug|Der Käufer zahlt nicht bis zur Fälligkeit. Der Verkäufer kann die Zahlung und Verzugszinsen verlangen.|Es spielt für den Verzug keine Rolle, ob der Käufer die Rechnung vergessen hat, nicht zahlen kann oder nicht zahlen will.
Fälligkeit|Fälligkeit ist der Zeitpunkt, ab dem die vereinbarte Leistung verlangt werden kann.|Ist eine Rechnung am 15. Mai fällig, muss die Zahlung nach den geltenden Regeln bis dahin erfolgen.
@s8ba2
Verzugszinsen|Verzugszinsen fallen auf einen zu spät bezahlten Geldbetrag an. Der Zinssatz hängt unter anderem von den Vertragspartnern ab.|Ohne andere wirksame Vereinbarung gelten für Verbraucher grundsätzlich 4 % jährlich. Bei verantwortetem B2B-Verzug gelten grundsätzlich Basiszinssatz plus 9,2 Prozentpunkte, sonst 4 %.
Mahnung/Mahnwesen/Mahnungen|Mit einer Mahnung fordert der Gläubiger den Schuldner auf, die offene Leistung zu erbringen.|Nenne Rechnungsnummer, offenen Betrag und Zahlungstermin. Es besteht keine allgemeine Pflicht zu drei Mahnungen.
Betreibungskostenpauschale/Betreibungskosten|Sie soll Kosten für das Einfordern einer verspäteten Zahlung abdecken.|Beim B2B-Zahlungsverzug kommt grundsätzlich eine Pauschale von 40 € in Betracht.
@s10b0
E-Commerce/Onlinehandel/elektronischer Geschäftsverkehr|E-Commerce ist die elektronische Abwicklung von Geschäften, etwa über einen Webshop.|Ein Hotel bestellt Handtücher im Internet. Auch ein B2B-Geschäft kann E-Commerce sein.
Fernabsatz/Fernabsatzvertrag/Fernabsatzgeschäft|Käufer und Verkäufer schließen den Vertrag aus der Ferne ab, ohne sich persönlich zu treffen. Der Verkäufer hat seinen Verkauf dafür eingerichtet.|Ein Webshop oder ein telefonischer Versandhandel sind typische Beispiele. Eine einzelne E-Mail allein reicht nicht immer.
Fernkommunikationsmittel|Damit können die Parteien verhandeln und abschließen, ohne gleichzeitig am selben Ort zu sein.|Beispiele sind Telefon, E-Mail und Webshop.
@s10ba0
Informationspflichten/Informationspflicht|Ein Unternehmer muss Verbraucher vor dem Abschluss über wichtige Vertragsbedingungen informieren.|Im Webshop gehören unter anderem Eigenschaften, Gesamtpreis, Lieferkosten und ein bestehendes Rücktrittsrecht dazu.
Gesamtpreis|Der Gesamtpreis zeigt, was die bestellten Waren oder Leistungen zusammen kosten, einschließlich der einzurechnenden Steuern und Abgaben.|Achte beim Onlinekauf zusätzlich auf ausgewiesene Versandkosten und andere Zuschläge.
@s10ba1
Impressum/Anbieterkennzeichnung|Im Impressum stehen die gesetzlich erforderlichen Angaben darüber, wer für einen Onlinedienst verantwortlich ist.|Prüfe etwa Name, Anschrift und Kontaktmöglichkeiten des Händlers.
Diensteanbieter|Der Diensteanbieter ist die Person oder das Unternehmen, das einen elektronischen Dienst anbietet.|Bei einem Webshop kann das der Händler sein, der den Shop betreibt.
@s10ba2
Bestellbutton/Buttonlösung/Zahlungspflicht|Der Bestellbutton muss bei einem kostenpflichtigen Verbraucherkauf klar machen, dass das Klicken zur Zahlung verpflichtet.|„Zahlungspflichtig bestellen“ ist eindeutig. Ein bloßes „Weiter“ genügt dafür nicht.
Empfangsbestätigung/Bestellbestätigung|Sie sagt, dass die Bestellung angekommen ist. Ob der Händler sie auch annimmt, steht im Text.|„Wir haben Ihre Bestellung erhalten“ unterscheidet sich von „Wir nehmen Ihre Bestellung an“.
Dauerhafter Datenträger|Der Empfänger kann persönliche Informationen darauf speichern, später abrufen und unverändert wiedergeben.|Eine speicherbare E-Mail mit Vertragsbestätigung ist ein typisches Beispiel.
@s11b1
Rücktrittsrecht/Rücktritt/Widerruf/Widerrufsrecht|Du darfst dich unter bestimmten Bedingungen vom Vertrag lösen. Bei vielen B2C-Onlinekäufen hast du dafür 14 Tage Zeit.|Die Frist beginnt bei Waren meist mit dem Erhalt. Ausnahmen gelten etwa für personalisierte Ware. Für fehlerfreie Ladenware gibt es kein allgemeines Rücktrittsrecht.
Rücktrittsfrist/Widerrufsfrist|Nach dem FAGG hast du meist 14 Kalendertage ab Erhalt der Ware, bei Dienstleistungen ab Vertragsabschluss.|Bei mehreren getrennt gelieferten Waren einer einheitlichen Bestellung zählt grundsätzlich die letzte Ware. Erklärt dir der Händler das Rücktrittsrecht nicht, kann die Frist länger sein.
@s11ba0
Rücktrittsbelehrung/Widerrufsbelehrung/Belehrung|Der Händler erklärt dir, ob du den Kauf rückgängig machen darfst, wie das geht und wie viel Zeit du hast.|Fehlt diese Pflichtinformation, verlängert sich die Frist nach dem FAGG in der Regel um zwölf Monate. Bekommst du die Information später innerhalb dieser Zeit, hast du ab dann 14 Tage.
Rücktrittserklärung|Damit teilst du dem Unternehmer eindeutig mit, dass du vom Vertrag zurücktrittst.|Beim FAGG reicht die rechtzeitige Absendung. Eine E-Mail mit Bestellnummer ist gut nachweisbar.
Ausnahmen vom Rücktrittsrecht/personalisierte Ware|Bei personalisierter oder schnell verderblicher Ware gibt es meist kein gesetzliches Rücktrittsrecht nach dem FAGG.|Ein gewöhnliches Badetuch kannst du bei einem erfassten Onlinekauf grundsätzlich zurückgeben. Bei eingesticktem Wunschnamen greift regelmäßig die Ausnahme.
Rückzahlung/Erstattung|Nach dem FAGG erstattet der Händler in der Regel binnen 14 Tagen ab Rücktrittserklärung den Kaufpreis samt Standardversand.|Er verwendet grundsätzlich dasselbe Zahlungsmittel. Beim Warenkauf darf er unter Umständen auf Ware oder Versandnachweis warten.
@s11ba1
Auswärtsgeschäft/Haustürgeschäft|Ein Unternehmer schließt mit einem Verbraucher persönlich einen Vertrag außerhalb seiner Geschäftsräume, etwa beim Kunden.|Beispiele sind ein Vertragsabschluss zu Hause oder auf einer Werbefahrt. Prüfe Anwendungsbereich und Ausnahmen von FAGG beziehungsweise KSchG.
Ladenkauf|Beim Ladenkauf schließt du den Vertrag im Geschäft ab.|Bei einwandfreier Ware gibt es hier grundsätzlich kein gesetzliches 14-tägiges Rücktrittsrecht. Eine freiwillige Rückgabe kann vereinbart sein.
@s11ba2
Elektronische Signatur/qualifizierte elektronische Signatur/eIDAS|Damit unterschreibst du digital. Die qualifizierte Signatur zählt grundsätzlich wie eine Unterschrift von Hand.|Eine eingetippte Namenszeile ist allein noch keine qualifizierte Signatur. Den EU-Rahmen regelt eIDAS.
Messe/Messestand|Für den Rücktritt kommt es darauf an, ob der Stand nach den Umständen als Geschäftsraum gilt.|Wichtig ist etwa, ob Besucher dort üblicherweise mit Vertragsangeboten rechnen müssen.
@s11ba3
Widerrufsbutton/Rücktrittsbutton/Rücktrittsfunktion|Die Rücktrittsfunktion ermöglicht Verbrauchern, einen erfassten Onlinevertrag über die Benutzeroberfläche zu widerrufen.|In Österreich sieht das FAGG sie seit 1. Oktober 2026 für erfasste Fälle vor. Der Bestellbutton löst dagegen die Bestellung aus.
Beherbergungsausnahme/Hotelbuchung|Für eine touristische Unterkunft zu einem bestimmten Termin gilt grundsätzlich kein gesetzliches 14-tägiges FAGG-Rücktrittsrecht.|Bei einem für Silvester gebuchten Zimmer prüfst du daher die vereinbarten Stornobedingungen.
@s11ba4
Rücksendung/Rücksendefrist|Die Ware ist grundsätzlich innerhalb von 14 Tagen ab der Rücktrittserklärung zurückzuschicken.|Die Frist für die Erklärung und die Frist für die Rücksendung sind zwei verschiedene Fristen.
@s11b2
Rücksendekosten|Beim FAGG-Rücktritt zahlst du den Rückversand meist selbst, wenn der Händler dich vorher darüber informiert hat.|Hat der Händler eine kostenlose Rücksendung zugesagt, gilt diese Vereinbarung.
@s14b0
Unternehmer/Unternehmerin|Ein Unternehmer ist jemand, der ein Unternehmen betreibt. Das kann ein Mensch oder zum Beispiel eine GmbH sein.|Die Inhaberin eines Einzelbetriebs ist selbst Unternehmerin. Beim Betrieb durch eine GmbH ist die GmbH die Unternehmerin.
Natürliche Person|Eine natürliche Person ist ein Mensch, der Rechte und Pflichten haben kann.|Eine Hotelinhaberin ist als Mensch eine natürliche Person.
Juristische Person|Eine juristische Person ist eine rechtlich selbstständige Organisation mit eigenen Rechten und Pflichten.|Eine GmbH kann Eigentum haben, Verträge schließen und Schulden haben. Für sie handeln ihre vertretungsbefugten Personen.
@s14ba3
Unternehmen/Betrieb|Ein Unternehmen ist eine Organisation, die dauerhaft selbstständig wirtschaftet. Gewinn ist dafür nicht zwingend das Ziel.|Ein laufender Hotelbetrieb mit Personal, Zimmern und Buchungssystem gehört zum Unternehmen. Die Firma ist der eingetragene Name des Unternehmers.
@s14b0
Firma/Firmenname|Die Firma ist der im Firmenbuch eingetragene Name, unter dem ein Unternehmer auftritt und unterschreibt.|„Wolke 7 GmbH“ ist die Firma. Das betriebene Hotel ist Teil des Unternehmens.
@s14ba3
@s14b6
Firmenkern|Der Firmenkern ist der kennzeichnende Teil des Firmennamens ohne den Rechtsformzusatz.|Bei „Wolke 7 GmbH“ ist „Wolke 7“ der Firmenkern.
Rechtsformzusatz|Der Zusatz zeigt, in welcher Rechtsform das Unternehmen geführt wird.|Bei „Wolke 7 GmbH“ ist „GmbH“ der Rechtsformzusatz.
@s14b1
Personenfirma|Eine Personenfirma verwendet den Namen einer oder mehrerer Personen.|„Huber e. U.“ ist ein Beispiel.
Sachfirma|Eine Sachfirma bezieht sich auf den Gegenstand oder die Tätigkeit des Unternehmens.|Eine Bezeichnung mit Bezug zum Hotelbetrieb braucht auch genügend Unterscheidungskraft.
Fantasiefirma/Phantasiefirma|Eine Fantasiefirma hat einen erfundenen oder frei gewählten Namen.|„Wolke 7 GmbH“ ist ein Beispiel für ein Hotel.
Gemischte Firma/Mischfirma|Eine gemischte Firma verbindet verschiedene Arten von Firmennamen.|„Hotel Huber GmbH“ kombiniert die Tätigkeit mit dem Familiennamen.
Firmenrecht/Firmengrundsätze/Firmenwahrheit/Irreführungsverbot|Der Firmenname muss erkennbar und unterscheidbar sein. Er darf nicht in die Irre führen.|Rechtsformzusatz und Firmenkern müssen zusammenpassen. Ein Einzelunternehmer darf sich nicht als GmbH ausgeben.
@s14b2
Firmenbuch/Firmenregister|Im Firmenbuch stehen wichtige Daten wie Firma, Rechtsform, Sitz und Vertretungsrechte. Dieses öffentliche Verzeichnis bei Gericht schafft Rechtssicherheit.|Im Hauptbuch siehst du etwa, wer vertreten darf. In der Urkundensammlung findest du die zugehörigen Dokumente.
Hauptbuch|Das Hauptbuch des Firmenbuchs enthält die eingetragenen Unternehmensdaten.|Dazu gehören Firma, Firmenbuchnummer, Sitz, Rechtsform und Vertretungsbefugnisse.
Urkundensammlung|Die Urkundensammlung ist der Teil des Firmenbuchs, der die Dokumente zu den Eintragungen enthält.|Dort findest du etwa Gesellschaftsverträge.
Firmenbuchnummer/FN|Die Firmenbuchnummer identifiziert einen eingetragenen Rechtsträger eindeutig.|Auch wenn sich der Firmenname ändert, kannst du das Unternehmen über die Nummer wiederfinden.
@s14ba1
Firmenbuchauszug/Firmenbucheinsicht|Ein Firmenbuchauszug zeigt die für ein bestimmtes Unternehmen eingetragenen Daten.|Prüfe etwa, ob eine Geschäftsführerin allein oder nur gemeinsam mit einer weiteren Person zeichnen darf.
Sitz/Geschäftsanschrift|Der Sitz ist der rechtlich festgelegte Ort eines Unternehmens. Die Geschäftsanschrift ist die konkrete Adresse.|Beispielsweise ist Linz der Sitz. Straße und Hausnummer gehören zur Geschäftsanschrift.
Zeichnungsart/Zeichnungsberechtigung/Vertretungsbefugnis|Die Zeichnungsart zeigt, wer für das Unternehmen allein oder nur gemeinsam unterschreiben darf.|Bei gemeinsamer Vertretung kann eine einzelne Unterschrift zu wenig sein.
@s14b4
Firmenbucheintragung/Firmenbucheintrag/Eintragungspflicht/Umsatzgrenzen|OG, KG, GmbH und AG müssen ins Firmenbuch. Bei gewerblichen Einzelunternehmen entscheidet meist der Umsatz.|Im UGB-Regelfall greifen über 700.000 € in zwei aufeinanderfolgenden Jahren nach einem Pufferjahr oder mindestens 1 Mio. € in einem Jahr ab dem Folgejahr. Für bestimmte Berufe und die Landwirtschaft gibt es Ausnahmen.
e. U./eingetragener Unternehmer/eingetragene Unternehmerin|Der Zusatz e. U. bedeutet eingetragener Unternehmer oder eingetragene Unternehmerin.|Er zeigt den Firmenbucheintrag eines Einzelunternehmens an. Die persönliche Haftung bleibt bestehen.
Pufferjahr|Nach zweimaligem Überschreiten der normalen Umsatzgrenze bleibt meist ein Jahr bis zur Rechnungslegungspflicht.|Liegt der Umsatz 2024 und 2025 jeweils bei 800.000 €, ist 2026 das Pufferjahr. Die Pflicht beginnt grundsätzlich 2027.
Rechnungslegungspflicht|Ein rechnungslegungspflichtiges Unternehmen muss nach den einschlägigen Regeln Bücher führen und einen Jahresabschluss erstellen.|Ob und ab wann die Pflicht gilt, hängt unter anderem von Rechtsform und Umsatz ab.
@s14b5
EVI|EVI ist die Elektronische Verlautbarungs- und Informationsplattform des Bundes.|Sie übernimmt seit Juli 2023 unter anderem Veröffentlichungen, die früher im Amtsblatt zur Wiener Zeitung erschienen.
Ediktsdatei|In der Ediktsdatei veröffentlicht die Justiz gerichtliche Bekanntmachungen.|Dort findest du zum Beispiel Informationen über Insolvenzverfahren. Unternehmensdaten und Vertretungsrechte prüfst du im Firmenbuch.
@s14ba0
Unternehmensgründung/Gründung/Geschäftsidee|Aus einer Geschäftsidee wird ein Betrieb. Prüfe, wer dein Angebot braucht und wie du es finanzierst.|Für ein Café vergleichst du etwa Nachfrage, Standort, Konkurrenz, Kosten und nötige Berechtigungen.
Übernahme/Betriebsübernahme|Bei der Übernahme führst du einen bestehenden Betrieb weiter.|Ausstattung und Stammkunden können einen Vorteil bringen. Prüfe auch die laufenden Verpflichtungen.
Franchising/Franchise|Eine selbstständige Person nutzt gegen Entgelt das Geschäftskonzept und die Marke eines anderen Unternehmens.|Eine Franchisenehmerin betreibt ein eigenes Restaurant nach den Vorgaben der Kette und zahlt Gebühren.
Gewerbe/Gewerbeberechtigung|Eine Gewerbeberechtigung erlaubt es, eine bestimmte gewerbliche Tätigkeit selbstständig auszuüben.|Prüfe zuerst, ob die Tätigkeit unter die Gewerbeordnung fällt und welche Voraussetzungen gelten.
@s14b7
Freies Gewerbe/freie Gewerbe|Für ein freies Gewerbe brauchst du grundsätzlich keinen besonderen Befähigungsnachweis.|Die allgemeinen Voraussetzungen und die Anmeldung bleiben trotzdem erforderlich.
Reglementiertes Gewerbe/reglementierte Gewerbe/Befähigungsnachweis/reglementiert|Für dieses Gewerbe musst du grundsätzlich zeigen, dass du die nötigen Kenntnisse und Fähigkeiten hast. Das nennt man Befähigungsnachweis.|Je nach Gewerbe zählen dafür zum Beispiel eine Ausbildung, Berufserfahrung oder eine Prüfung.
@s15b0
Vollmacht/Vollmachten|Eine Vollmacht erlaubt einer Person, im Namen einer anderen Person oder eines Unternehmens zu handeln.|Ein bevollmächtigter Mitarbeiter bestellt wirksam für das Hotel. Vertragspartner ist das Hotelunternehmen.
Geschäftsführung/Geschäftsführer|Geschäftsführung bedeutet, das Unternehmen intern zu leiten und Entscheidungen über den Betrieb zu treffen.|Die Geschäftsführung organisiert Personal und Abläufe. Beim Abschluss eines Vertrags nach außen geht es um Vertretung.
Vertretung/Außenverhältnis|Vertretung heißt, gegenüber anderen im Namen des Unternehmens rechtswirksam zu handeln.|Wer einen wirksamen Liefervertrag für das Hotel unterschreibt, vertritt es nach außen.
Innenverhältnis|Das Innenverhältnis betrifft die Regeln zwischen den Beteiligten innerhalb des Unternehmens.|Eine interne Ausgabengrenze kann einen Prokuristen intern binden, auch wenn sie gegenüber dem Lieferanten nicht wirkt.
@s15b1
Prokura/Prokurist/Prokuristin|Die Prokura ist eine weitreichende Vollmacht. Ein Prokurist darf etwa Personal einstellen, Verträge schließen und Kredite aufnehmen.|Der eingetragene Unternehmer erteilt sie ausdrücklich und lässt sie ins Firmenbuch eintragen. Ein Grundstück darf der Prokurist nur mit besonderer Erlaubnis verkaufen oder als Sicherheit für einen Kredit einsetzen.
Erteilung der Prokura/Prokura erteilen|Nur ein im Firmenbuch eingetragener Unternehmer oder sein gesetzlicher Vertreter darf Prokura ausdrücklich erteilen.|Ein Prokurist darf selbst keine weitere Prokura erteilen. Der Eintrag macht die erteilte Prokura öffentlich sichtbar.
@s15b7
Grenzen der Prokura|Ein Prokurist darf selbst keine Prokura erteilen oder den Betrieb auflösen. Ein Grundstück verkaufen oder als Sicherheit für einen Kredit einsetzen darf er nur mit besonderer Erlaubnis.|Kredite aufnehmen und Personal einstellen darf er grundsätzlich. Bei Gesamtprokura muss die zweite berechtigte Person mitunterschreiben.
@s15b1
ppa./pp./per procura|Mit ppa. oder pp. zeigt eine Person bei der Unterschrift an, dass sie als Prokurist handelt.|Prüfe zusätzlich, ob die Person allein oder gemeinsam zeichnen muss.
@s15b2
Einzelprokura|Die Person darf im Rahmen der Prokura allein für das Unternehmen handeln.|Für einen üblichen Liefervertrag reicht ihre eigene Unterschrift.
Gesamtprokura|Mehrere Prokuristen müssen nach der festgelegten Zeichnungsregel gemeinsam handeln.|Sind zwei Prokuristen nur gemeinsam vertretungsberechtigt, genügt einer allein grundsätzlich nicht.
Gemischte Prokura/gemischte Gesamtprokura|Ein Prokurist vertritt das Unternehmen gemeinsam mit einem vertretungsbefugten Organ.|Zum Beispiel unterschreiben ein Prokurist und eine Geschäftsführerin gemeinsam.
Filialprokura|Die Prokura bezieht sich auf eine bestimmte Niederlassung.|Damit die Beschränkung auch gegenüber Dritten wirkt, müssen die gesetzlichen Voraussetzungen erfüllt sein, insbesondere unterscheidbare Firmen der Niederlassungen.
@s15b3
Handlungsvollmacht/Handlungsbevollmächtigter|Mit einer Handlungsvollmacht darfst du die üblichen Geschäfte in deinem Aufgabenbereich erledigen. Sie steht nicht im Firmenbuch.|Der Chef lässt dich regelmäßig für das Hotel Getränke bestellen und bezahlt die Lieferungen. So kann er dir auch ohne ausdrückliche Worte die Vollmacht dafür geben. Für einen Kredit brauchst du eine besondere Erlaubnis.
@s15b6r1c0
Generalhandlungsvollmacht|Sie umfasst die gewöhnlichen Geschäfte des gesamten Betriebs.|Auch damit braucht man etwa für die Aufnahme eines Darlehens eine besondere Ermächtigung.
@s15b6r2c0
Arthandlungsvollmacht/Artvollmacht|Sie erlaubt eine bestimmte Art von Geschäften, die im Betrieb gewöhnlich sind.|Der Einkäufer darf regelmäßig Getränke für das Restaurant bestellen.
@s15b6r3c0
Spezialhandlungsvollmacht/Einzelhandlungsvollmacht/Spezialvollmacht|Sie gilt für ein bestimmtes einzelnes Geschäft.|Eine Mitarbeiterin darf genau den vereinbarten Backofen kaufen. Das erlaubt ihr keine weiteren Maschinenkäufe.
@s15b3
i. V./in Vollmacht|Der Zusatz i. V. weist bei einer Unterschrift auf eine Vertretung mit Vollmacht hin.|Welche Geschäfte die Person abschließen darf, ergibt sich aus der erteilten Vollmacht.
i. A./im Auftrag|Der Zusatz i. A. steht für „im Auftrag“. Die Person handelt für jemand anderen.|Das Kürzel allein zeigt nicht zuverlässig, wie weit ihre Befugnisse reichen.
@s15b5r4c0
Darlehensaufnahme/Kreditaufnahme|Bei einer Darlehensaufnahme leiht sich das Unternehmen Geld und muss es zurückzahlen.|Prokura deckt die Kreditaufnahme grundsätzlich ab. Bei Handlungsvollmacht ist eine besondere Ermächtigung nötig.
@s16b0
Rechtsform/Rechtsformen/Rechtsformwahl|Die Rechtsform bestimmt unter anderem, wer leitet, wer haftet und wie das Unternehmen organisiert ist.|Vergleiche Beteiligte, Kapitalbedarf, Haftung, Leitung und Kontrolle, Gewinn- und Verlustverteilung sowie Steuern.
Gesellschafter/Beteiligte|Gesellschafter sind Personen oder Organisationen, die an einer Gesellschaft beteiligt sind.|Ihre Mitsprache, Gewinnanteile und Haftung hängen von der Rechtsform und dem Vertrag ab.
@s16b1
Einzelunternehmen/Einzelunternehmer|Einer Person gehört der Betrieb. Sie bekommt den Gewinn, trägt Verluste und haftet auch mit ihrem Privatvermögen.|Die Gründung ist einfach. Es gibt kein gesetzliches Mindestkapital. Ein Firmenbucheintrag macht den Betrieb zum eingetragenen Einzelunternehmen.
@s16b2
OG/Offene Gesellschaft|In der Offenen Gesellschaft (OG) haften alle Gesellschafter persönlich, unbeschränkt, unmittelbar und solidarisch. Jeder kann für die ganze Schuld haften.|Mindestens zwei Personen gründen die OG. Sie braucht einen Firmenbucheintrag und kein gesetzliches Mindestkapital. Übliche Geschäfte darf grundsätzlich jeder einzeln erledigen.
Personengesellschaft/Personengesellschaften|In einer Personengesellschaft wie der OG oder KG haftet mindestens eine Person auch mit ihrem Privatvermögen.|Bei der OG haften alle unbeschränkt. Bei der KG gibt es auch beschränkt haftende Kommanditisten.
Gesellschaftsvertrag|Der Gesellschaftsvertrag regelt die Zusammenarbeit der Gesellschafter.|Er kann zum Beispiel die Beiträge zum Unternehmen und die Aufteilung von Gewinn und Verlust festlegen.
Persönliche Haftung/persönlich haften|Wer persönlich haftet, muss für Schulden gegebenenfalls mit eigenem Vermögen einstehen.|Bei einer natürlichen Person kann das auch ihr privates Bankguthaben betreffen.
Unbeschränkte Haftung/unbeschränkt haften|Die Haftung ist nicht auf eine feste Summe wie die Einlage begrenzt.|Ein OG-Gesellschafter kann auch bei 1.000 € Einlage für eine Gesellschaftsschuld von 8.000 € haften.
Unmittelbare Haftung/direkte Haftung|Der Gläubiger kann sich direkt an den haftenden Gesellschafter wenden.|Er muss bei der OG nicht zuerst erfolglos gegen die Gesellschaft vorgehen.
Solidarische Haftung/solidarisch/gesamtschuldnerische Haftung|Der Gläubiger kann von jedem einzelnen Schuldner den ganzen offenen Betrag verlangen.|Bei einer offenen Rechnung von 8.000 € kann er die ganzen 8.000 € von einer Person verlangen. Die Schuld ist nur einmal zu bezahlen.
@s16ba0
Innenausgleich/Regress|Beim Innenausgleich klären die Beteiligten untereinander, wer welchen Teil einer bereits bezahlten Schuld tragen soll.|Tragen zwei Gesellschafter intern je die Hälfte und einer bezahlt 8.000 €, entfallen auf den anderen 4.000 €.
Gläubiger|Ein Gläubiger kann von jemand anderem eine Leistung verlangen, etwa die Zahlung einer Rechnung.|Bis das Hotel bezahlt hat, ist der Lieferant Gläubiger des Kaufpreises.
Schuldner|Ein Schuldner muss dem Gläubiger eine bestimmte Leistung erbringen.|Das Hotel schuldet dem Lieferanten den noch offenen Kaufpreis.
@s16b3
KG/Kommanditgesellschaft|In der Kommanditgesellschaft (KG) haften Komplementäre unbeschränkt und Kommanditisten grundsätzlich beschränkt.|Die KG braucht mindestens einen Komplementär und einen Kommanditisten. Kommanditisten haften bis zur Haftsumme, soweit die geleistete Einlage diese noch nicht deckt.
Komplementär/Komplementärin/Vollhafter|Der Komplementär ist der unbeschränkt haftende Gesellschafter einer KG. Er führt und vertritt die KG grundsätzlich.|Ist eine natürliche Person Komplementär, steht sie auch mit ihrem Privatvermögen ein.
Kommanditist/Kommanditistin/Teilhafter|Ein Kommanditist haftet Gläubigern nur bis zur Haftsumme, soweit seine geleistete Einlage diese noch nicht deckt.|Bei 10.000 € Haftsumme und 6.000 € wirksam geleisteter, nicht zurückgezahlter Einlage bleiben grundsätzlich bis zu 4.000 € Außenhaftung.
Haftsumme|Die Haftsumme ist der im Firmenbuch eingetragene Höchstbetrag für die Haftung des Kommanditisten gegenüber Gläubigern.|Die geleistete und nicht zurückgezahlte Einlage vermindert grundsätzlich die noch offene Außenhaftung. Die vereinbarte Einlage und die Haftsumme können unterschiedlich hoch sein.
Einlage/Pflichteinlage|Eine Einlage ist der Beitrag eines Gesellschafters zur Gesellschaft, etwa Geld oder ein Sachwert.|Bei der KG ist die vereinbarte Pflichteinlage vom Betrag der Haftung gegenüber Gläubigern zu unterscheiden.
@s16b4
GmbH/Gesellschaft mit beschränkter Haftung|GmbH heißt Gesellschaft mit beschränkter Haftung. Sie ist eine eigene juristische Person und haftet grundsätzlich selbst mit ihrem Vermögen.|Eine oder mehrere Personen können sie gründen. Sie entsteht mit dem Firmenbucheintrag. Das Mindeststammkapital beträgt 10.000 €, davon sind grundsätzlich mindestens 5.000 € bar einzuzahlen.
Kapitalgesellschaft/Kapitalgesellschaften|Eine Kapitalgesellschaft ist eine eigene juristische Person. Grundsätzlich haftet die Gesellschaft selbst für ihre Schulden.|GmbH und AG sind Beispiele. Persönliche Bürgschaften können zusätzliche Haftung begründen.
Stammkapital/Mindeststammkapital|Das Stammkapital einer GmbH ist die Summe der vereinbarten Stammeinlagen. Das gesetzliche Minimum beträgt 10.000 €.|Bei der Gründung sind grundsätzlich mindestens 5.000 € in bar einzuzahlen. Die ältere Angabe von 35.000 € ist überholt.
Stammeinlage/Geschäftsanteil|Die Stammeinlage ist der zugesagte Beitrag zur GmbH. Der Geschäftsanteil umfasst die Rechte und Pflichten des Gesellschafters.|Bei 10.000 € Stammkapital entsprechen 2.500 € Stammeinlage grundsätzlich einem Viertel der Beteiligung.
Generalversammlung|In der Generalversammlung treffen die Gesellschafter der GmbH wichtige Entscheidungen.|Sie beschließen etwa über die Verwendung des Gewinns. Die laufende Leitung übernimmt die Geschäftsführung.
Beschränkte Haftung|Die persönliche Haftung ist begrenzt oder ausgeschlossen, je nach Rechtsform.|Bei der GmbH haftet grundsätzlich die Gesellschaft mit ihrem ganzen Vermögen. Ein Gesellschafter muss seine zugesagte Einlage leisten und kann etwa durch eine Bürgschaft zusätzlich haften.
@s16b6
AG/Aktiengesellschaft|AG heißt Aktiengesellschaft. Das Grundkapital ist in Aktien aufgeteilt. Die AG haftet mit ihrem Vermögen.|Das Grundkapital beträgt mindestens 70.000 €. Der Vorstand leitet, der Aufsichtsrat kontrolliert und die Aktionäre üben ihre Rechte in der Hauptversammlung aus.
Grundkapital/Mindestgrundkapital|Das Grundkapital ist das in Aktien aufgeteilte Kapital der AG. In Österreich beträgt es mindestens 70.000 €.|Der Börsenwert aller Aktien kann erheblich vom Grundkapital abweichen.
Vorstand|Der Vorstand leitet die AG eigenverantwortlich und vertritt sie nach außen.|Er entscheidet etwa über die laufende Geschäftspolitik. Der Aufsichtsrat bestellt und überwacht ihn.
Aufsichtsrat|Der Aufsichtsrat kontrolliert die Unternehmensleitung. Bei einer AG bestellt und überwacht er den Vorstand.|Eine AG braucht einen Aufsichtsrat, eine GmbH nur unter bestimmten Voraussetzungen.
Hauptversammlung|Die Hauptversammlung ist die Versammlung der Aktionäre einer AG.|Sie entscheidet etwa über die Gewinnverwendung und wählt die von den Aktionären zu bestimmenden Aufsichtsratsmitglieder.
@s16ba1
Organe/Organe der AG/Organe der GmbH|Organe übernehmen gesetzlich festgelegte Aufgaben einer Gesellschaft. Die AG hat Vorstand, Aufsichtsrat und Hauptversammlung.|Die GmbH hat Geschäftsführung und Generalversammlung. Ein Aufsichtsrat ist dort nur in bestimmten Fällen verpflichtend.
@s16b12
FlexKapG/FlexCo/Flexible Kapitalgesellschaft|Die Flexible Kapitalgesellschaft (FlexKapG oder FlexCo) gibt es seit 1. Jänner 2024 in Österreich. Sie erleichtert Beteiligungen.|Das Mindeststammkapital beträgt 10.000 €. Über Unternehmenswert-Anteile können etwa Mitarbeiter beteiligt werden.
@s16ba1
@s16b8
Gewinnausschüttung/Ausschüttung/Bilanzgewinn|Bei einer Ausschüttung erhalten die Eigentümer einen Teil des verfügbaren Bilanzgewinns.|Der Gewinn kann auch im Unternehmen bleiben. Bei einer AG heißt die Ausschüttung an Aktionäre Dividende.
@s16b9
KöSt/KSt/Körperschaftsteuer/Körperschaftssteuer|GmbH und AG zahlen in Österreich grundsätzlich 23 % Körperschaftsteuer auf ihr steuerpflichtiges Einkommen.|Bei 20.000 € steuerpflichtigem Einkommen ergeben 23 % eine Steuer von 4.600 €.
Mindest-KöSt/Mindestkörperschaftsteuer/Mindeststeuer|Die Mindest-KöSt ist die steuerliche Untergrenze für bestimmte Kapitalgesellschaften, auch bei Verlusten.|Für ein volles Jahr sind das bei einer GmbH grundsätzlich 500 €, bei einer AG 3.500 €. Der Betrag wird nicht zu den 23 % addiert.
KESt/Kapitalertragsteuer|Die KESt wird bei bestimmten Kapitalerträgen direkt an der Quelle einbehalten und abgeführt.|Bei einer Ausschüttung an eine Privatperson kann die Gesellschaft die KESt vor der Auszahlung abziehen.
ESt/Einkommensteuer/Einkommenssteuer|Einkommensteuer zahlen natürliche Personen auf ihr steuerpflichtiges Einkommen.|Der Gewinn eines Einzelunternehmers und die Gewinnanteile natürlicher Personen aus OG und KG fließen in ihre Einkommensteuer ein.
@s16b10
GesbR/Gesellschaft bürgerlichen Rechts|Bei der GesbR arbeiten mindestens zwei Beteiligte für einen vereinbarten gemeinsamen Zweck zusammen.|Sie kann für ein gemeinsames Projekt genutzt werden. Die GesbR selbst wird nicht ins Firmenbuch eingetragen.
GmbH & Co KG/GmbH und Co KG|Das ist eine KG, bei der eine GmbH die Rolle des unbeschränkt haftenden Komplementärs übernimmt.|Die GmbH haftet als Komplementärin mit ihrem Vermögen. Damit muss keine natürliche Person diese Rolle übernehmen.
Genossenschaft|Eine Genossenschaft fördert die wirtschaftlichen Interessen ihrer Mitglieder durch gemeinsamen Geschäftsbetrieb.|Mehrere Betriebe kaufen gemeinsam ein und können so bessere Preise erzielen.
SE/Europäische Gesellschaft/Societas Europaea|Die SE ist eine europäische Gesellschaftsform für Aktiengesellschaften mit grenzüberschreitendem Bezug.|Ein Unternehmen mit Aktivitäten in mehreren EU-Staaten kann sie unter bestimmten Voraussetzungen nutzen.
Privatstiftung/Stiftung|Bei einer Privatstiftung widmet der Stifter Vermögen dauerhaft einem festgelegten Zweck.|Der Stiftungsvorstand verwaltet das Vermögen nach den Vorgaben der Stiftung.
@s17b0r2c0
Mindestkapital|Das ist der gesetzlich vorgeschriebene Mindestbetrag des Kapitals bei bestimmten Rechtsformen.|Einzelunternehmen, OG und KG haben kein gesetzliches Mindestkapital. Bei der GmbH sind es 10.000 € Stammkapital, bei der AG 70.000 € Grundkapital.
@s17b0r3c0
Haftung/Außenhaftung|Haftung bestimmt, wer für eine Schuld einstehen muss und auf welches Vermögen Gläubiger zugreifen können.|Bei der OG haften alle Gesellschafter auch persönlich. Bei der GmbH haftet grundsätzlich die Gesellschaft mit ihrem Vermögen.
@s17b0r5c0
Gewinnverteilung/Gewinn- und Verlustverteilung/Verlustverteilung|Die Gewinnverteilung regelt, wer welchen Anteil am Gewinn erhält. Bei OG und KG prüfst du zuerst den Gesellschaftsvertrag.|Ohne Sonderregel zählt bei der OG bei gleicher Mitwirkung das Verhältnis der Kapitalanteile. Bei der KG erhält der Vollhafter zunächst einen angemessenen Anteil für das Haftungsrisiko.
@s20b0
Zentralbank/Notenbank|Eine Zentralbank erfüllt Aufgaben für das Geldsystem, etwa Geldpolitik und die Versorgung mit Bargeld.|Im Euroraum arbeiten die EZB und die nationalen Zentralbanken im Eurosystem zusammen.
OeNB/Österreichische Nationalbank/Oesterreichische Nationalbank|OeNB steht für Oesterreichische Nationalbank. Sie ist Österreichs Zentralbank und Teil des Eurosystems.|Sie wirkt unter anderem an Geldpolitik, Bargeldversorgung und Finanzmarktstabilität mit.
EZB/Europäische Zentralbank|Die Europäische Zentralbank ist die Zentralbank des Euroraums. Ihr vorrangiges Ziel ist Preisstabilität.|Sie beeinflusst über die Leitzinsen die Finanzierungsbedingungen und beaufsichtigt bedeutende Banken direkt.
Geldpolitik/Leitzins|Mit Geldpolitik beeinflussen Zentralbanken die Finanzierung und die Preisentwicklung. Ein wichtiges Werkzeug sind Leitzinsen.|Steigen Leitzinsen, können variable Kredite teurer werden. Der konkrete Effekt hängt vom Vertrag ab.
Universalbank/Universalinstitut|Eine Universalbank bietet viele verschiedene Bankgeschäfte an.|Kunden können etwa ein Konto führen, sparen, einen Kredit aufnehmen oder Wertpapiere kaufen.
Spezialbank/Spezialinstitut/Bausparkasse|Eine Spezialbank konzentriert sich auf bestimmte Bankgeschäfte.|Eine Bausparkasse ist auf Bausparen und damit verbundene Finanzierungen spezialisiert.
Bankarten/Arten von Kreditinstituten|Unterscheide Zentralbanken mit Aufgaben für das Geldsystem, Universalbanken mit breitem Angebot und Spezialbanken mit einem Schwerpunkt.|Die OeNB ist eine Zentralbank, eine Bausparkasse ein Beispiel für ein Spezialinstitut.
@s20b1
Aktivgeschäft/Kreditgeschäft|Die Bank vergibt Kredite. Der Kreditnehmer schuldet der Bank Geld und zahlt ihr Kreditzinsen.|Das Hotel schuldet der Bank 50.000 € für die Finanzierung einer Küche. Die Bank kann die Rückzahlung verlangen.
Kredit/Darlehen|Ein Kreditgeber stellt Geld zur Verfügung, das der Kreditnehmer nach Vereinbarung zurückzahlen muss.|Für die Nutzung des Geldes fallen meist Zinsen und zusätzliche Kosten an.
@s20ba0
Kontokorrentkredit/Kreditrahmen|Die Bank erlaubt, ein laufendes Konto bis zu einer vereinbarten Grenze zu überziehen.|Ein Hotel nutzt den Rahmen vorübergehend für Löhne, bis die Zahlungen der Reiseveranstalter eintreffen.
Investitionskredit|Ein Investitionskredit finanziert länger genutzte Anschaffungen.|Das Hotel kauft damit einen neuen Küchenblock und zahlt das Geld über mehrere Jahre zurück.
Hypothekarkredit/Immobilienkredit mit Hypothek|Ein Hypothekarkredit ist ein Kredit, der durch ein Pfandrecht an einer Immobilie abgesichert ist.|Die Bank finanziert den Hotelumbau und lässt ein Pfandrecht im Grundbuch eintragen.
@s20b2
Passivgeschäft/Einlagengeschäft/Bankeinlage/Einlagen|Die Bank nimmt Einlagen an. Sie schuldet dem Kunden sein Guthaben und zahlt ihm je nach Vereinbarung Zinsen.|Zahlst du 500 € auf ein Sparkonto ein, hat die Bank dir gegenüber eine Schuld von 500 €.
Verbindlichkeit/Schulden|Eine Verbindlichkeit ist eine Verpflichtung, etwa einen Geldbetrag zu zahlen.|Dein Sparguthaben ist für dich eine Forderung und für die Bank eine Verbindlichkeit.
@s20b3
Zahlungsverkehr|Zahlungsverkehr umfasst die Vorgänge, mit denen Geld vom Zahler zum Empfänger gelangt.|Wenn ein Hotel eine Lieferantenrechnung überweist, wickeln Banken die Zahlung ab.
Valuten|Valuten sind ausländische Banknoten und Münzen.|US-Dollar-Scheine an der Rezeption eines österreichischen Hotels sind Valuten.
Devisen|Devisen sind unbare Werte in einer fremden Währung, etwa ein Fremdwährungsguthaben.|Ein US-Dollar-Guthaben auf einem österreichischen Bankkonto sind Devisen. Dollar-Banknoten sind Valuten.
@s20b4
@s20ba4
Effektengeschäft/Effekten/Wertpapiergeschäft|Beim Effektengeschäft geht es um die Ausgabe, den Handel und die Verwahrung von Wertpapieren.|Die Bank führt einen Aktienkauf aus und verwahrt die Aktien im Depot.
@s20b4
Emission/Neuemission|Emission bedeutet, dass Wertpapiere ausgegeben werden, um Kapital aufzunehmen.|Eine Gesellschaft kann neue Aktien oder Anleihen ausgeben.
Depot/Wertpapierdepot|Ein Depot ist ein Konto zur Verwahrung und Verwaltung von Wertpapieren.|Im Depot siehst du etwa, wie viele Aktien und Fondsanteile du hältst.
@s20b0
Kreditinstitut/Bank/Bankgeschäfte/Bankleistungen|Ein Kreditinstitut ist ein Dienstleistungsbetrieb, der Bankgeschäfte durchführen darf. Banken nehmen Einlagen an, vergeben Kredite und wickeln Zahlungen ab.|Je nach Bank gehören Einlagen, Kredite, Zahlungsverkehr und Wertpapiergeschäfte zum Angebot.
@s20ba0
@s20ba4
Bankgarantie/Garantiegeschäft|Die Bank verspricht einem Begünstigten eine Zahlung, wenn die vereinbarten Bedingungen erfüllt sind.|Ein Lieferant kann sich damit gegen ein vereinbartes Zahlungsrisiko absichern.
@s20ba0
@s20ba4
Leasing|Beim Leasing zahlst du regelmäßig für die Nutzung eines Gegenstands, der grundsätzlich dem Leasinggeber gehört.|Ein Hotel nutzt einen Kleinbus gegen monatliche Raten. Ob es ihn später kaufen darf, steht im Vertrag.
@s20ba0
@s20ba1
Finanzmarkt|Auf dem Finanzmarkt treffen Menschen und Unternehmen mit Geldbedarf auf solche, die Geld anlegen wollen.|Teilbereiche sind Geldmarkt und Kapitalmarkt.
@s20b5r1c0
Geldmarkt|Am Geldmarkt wird Geld vor allem kurzfristig aufgenommen und angelegt.|Banken können sich dort zum Beispiel bis zum nächsten Tag Geld leihen.
@s20b5r2c0
Kapitalmarkt|Am Kapitalmarkt geht es vor allem um mittel- und langfristige Finanzierung.|Unternehmen können dort durch die Ausgabe von Aktien oder Anleihen Kapital beschaffen.
@s20ba2
Bankbilanz/Aktivseite/Passivseite|Die Aktivseite zeigt, wofür die Bank ihre Mittel verwendet. Die Passivseite zeigt, woher die Mittel stammen.|Ein vergebener Kredit steht bei der Bank auf der Aktivseite, ein Kundenguthaben auf der Passivseite.
Forderung|Eine Forderung ist das Recht, von jemand anderem eine Leistung zu verlangen, etwa Geld.|Nach der Kreditvergabe hat die Bank gegenüber dem Kreditnehmer eine Forderung auf Rückzahlung.
@s20b4
Eigengeschäft/Eigenhandel|Bei einem Eigengeschäft handelt die Bank auf eigene Rechnung und trägt selbst das Risiko.|Die Bank kauft für ihr eigenes Vermögen Anleihen.
@s20b3
Dienstleistungsgeschäft/Bankdienstleistungen/Provision|Die Bank führt für Kunden Aufträge aus und kann dafür Gebühren oder Provisionen erhalten.|Beispiele sind Depotführung und die Vermittlung eines Wertpapierkaufs.
@s20ba0
Lombardkredit|Beim Lombardkredit verpfändet der Kreditnehmer bewegliche Vermögenswerte oder Rechte als Sicherheit.|Ein Wertpapierdepot kann als Sicherheit dienen. Sinkt sein Wert, kann die Bank je nach Vertrag weitere Sicherheiten verlangen.
@s20ba3
BWG/Bankwesengesetz|Das österreichische Bankwesengesetz regelt wichtige Voraussetzungen und Pflichten für Kreditinstitute.|Dazu gehören unter anderem Regeln zur Berechtigung für Bankgeschäfte und zum Bankgeheimnis.
Bankgeheimnis|Banken müssen vertrauliche Informationen aus der Geschäftsbeziehung grundsätzlich geheim halten.|Die Bank darf einer fremden Person nicht einfach deinen Kontostand nennen. Gesetzliche Ausnahmen sind möglich.
Geldwäscheprävention/Geldwäsche|Geldwäsche soll die illegale Herkunft von Vermögen verschleiern. Banken müssen Maßnahmen dagegen treffen.|Sie prüfen etwa die Identität von Kunden und müssen bestimmte Verdachtsfälle melden.
FMA/Finanzmarktaufsicht/Bankenaufsicht|Die FMA ist die österreichische Finanzmarktaufsicht. Sie überwacht unter anderem Banken und Versicherungen.|Bei der Bankenaufsicht arbeitet sie mit der OeNB und europäischen Stellen zusammen.
EBA/Europäische Bankenaufsichtsbehörde|Die EBA ist die Europäische Bankenaufsichtsbehörde. Sie entwickelt gemeinsame Standards für die Bankenaufsicht in der EU.|Die direkte Aufsicht über bedeutende Banken im gemeinsamen Aufsichtsmechanismus hat die EZB.
@s21b0
Tilgung|Tilgung ist die Rückzahlung des geliehenen Geldes. Dadurch sinkt die noch offene Kreditschuld.|Besteht eine Rate von 500 € aus 80 € Zinsen und 420 € Tilgung, sinkt die Schuld um 420 €.
Kreditrate/Rate/Restschuld|Die Rate ist die regelmäßige Zahlung für einen Kredit. Die Restschuld ist der noch nicht zurückgezahlte Kreditbetrag.|Nur der Tilgungsanteil senkt die Restschuld. Zinsen sind der Preis des geliehenen Geldes.
Zinsen/Zinssatz|Zinsen sind der Preis für die Nutzung von Geld. Der Zinssatz gibt diesen Preis in Prozent für einen Zeitraum an.|Bei 1.000 € für ein ganzes Jahr und 3 % Jahreszins ergeben sich 30 € Zinsen, wenn der Betrag gleich bleibt.
Sollzins/Sollzinssatz/Nominalzins|Der Sollzinssatz ist der vereinbarte Zins auf den offenen Kreditbetrag.|4 % auf unverändert 10.000 € ergeben in einem Jahr 400 € Zinsen vor weiteren Kosten.
@s21ba4
Fixzins/Festzins/Fixzinssatz|Ein Fixzins bleibt über den vereinbarten Zeitraum gleich.|Ist die Verzinsung fünf Jahre fixiert, können sich die Bedingungen danach je nach Vertrag ändern.
@s21b0
@s21ba4
Variabler Sollzins/variabler Zinssatz/variable Zinsen/variabler Zins|Ein variabler Zinssatz wird zu vereinbarten Terminen angepasst. Häufig gilt Referenzzinssatz plus Marge.|3 % EURIBOR plus 1,5 Prozentpunkte Marge ergeben 4,5 % Sollzins.
@s21b0
@s21ba4
Effektiver Jahreszins/Effektivzinssatz/Effektivzins/effektiver Zinssatz|Der effektive Jahreszins zeigt die jährliche Kreditbelastung in Prozent einschließlich der einzurechnenden Zusatzkosten.|Zwei Kredite können denselben Sollzins haben und wegen unterschiedlicher Gebühren verschieden teuer sein. Vergleiche bei gleichem Betrag und gleicher Laufzeit auch den Gesamtbetrag.
@s21b0
Kreditkosten/Gesamtbetrag|Kreditkosten sind Zinsen und weitere Kosten für die Finanzierung. Der Gesamtbetrag umfasst zusätzlich das zurückzuzahlende Kapital.|Bei 10.000 € Kredit und insgesamt 1.200 € Kosten zahlst du insgesamt 11.200 € zurück.
@s21b1
Kreditfähigkeit|Kreditfähigkeit bedeutet, dass du einen Kreditvertrag rechtswirksam abschließen darfst, etwa wenn du volljährig und voll geschäftsfähig bist.|Eine voll geschäftsfähige Person kann kreditfähig sein, obwohl ihr Einkommen für die Rate zu niedrig ist.
Kreditwürdigkeit/Bonität/Bonitätsbeurteilung|Wer einen Kredit voraussichtlich zurückzahlen kann und will, ist kreditwürdig. Das nennt man auch Bonität.|Die Bank vergleicht Einkommen mit laufenden Ausgaben und anderen Schulden. Bei Betrieben prüft sie etwa Jahresabschlüsse und künftige Einnahmen.
@s21ba4
Rating/Bonitätsrating|Ein Rating ist eine Einstufung des Risikos, dass ein Schuldner seine Zahlungen nicht leistet.|Es hilft der Bank bei der Kreditentscheidung. Auch ein gutes Rating schließt einen Ausfall nicht aus.
@s21b1
Kreditsicherheiten/Sicherheiten/Kreditsicherheit|Kreditsicherheiten sollen den Verlust der Bank begrenzen, wenn der Kreditnehmer nicht zahlt.|Beispiele sind Hypothek, Bürgschaft, Pfand oder Zession. Für die laufenden Raten muss trotzdem Geld verfügbar sein.
Hypothek|Eine Hypothek ist ein Pfandrecht an einer Immobilie zur Sicherung einer Forderung.|Bleibt die Rückzahlung aus, kann die Bank unter den rechtlichen Voraussetzungen die Immobilie verwerten lassen.
Pfand/Pfandrecht|Ein Pfandrecht erlaubt dem Gläubiger, sich bei Zahlungsausfall unter bestimmten Voraussetzungen aus dem Wert des Pfands zu befriedigen.|Zum Beispiel können Wertpapiere für einen Lombardkredit verpfändet werden.
@s21ba0
Kreditprüfung/Kreditprozess/Kreditvergabe/Bonitätsprüfung|Die Bank prüft nach dem Antrag, ob du den Kredit zurückzahlen kannst. Dann folgen Entscheidung, Vertrag und Überwachung.|Privatkunden legen etwa Einkommensnachweise vor, Firmenkunden Jahresabschlüsse und Planungen. Nach der Auszahlung prüft die Bank die Rückzahlung.
Kreditantrag|Mit dem Kreditantrag bittet der Kunde die Bank um eine Finanzierung und legt die nötigen Unterlagen vor.|Wichtige Angaben sind Betrag, Zweck, Laufzeit, Einkommen, Belastungen und Sicherheiten.
Bewertungsabschlag|Die Bank setzt eine Sicherheit oft niedriger an als ihren aktuellen Marktwert. Die Differenz ist der Abschlag.|Bei 10.000 € Marktwert und 20 % Abschlag rechnet die Bank mit 8.000 € Sicherheitenwert.
@s21ba1
Referenzzins/Referenzzinssatz/Referenzwert|Ein Referenzzins ist ein veröffentlichter Vergleichszins, an den ein Vertrag den Zinssatz knüpfen kann.|Verändert sich der vereinbarte Referenzzins, kann sich beim nächsten Anpassungstermin der Kreditzins ändern.
EURIBOR/Euro Interbank Offered Rate|Der EURIBOR ist ein Referenzzinssatz für unbesichertes Geld in Euro am Geldmarkt. Es gibt ihn für mehrere Laufzeiten.|Bei einem variablen Kredit kann etwa der Drei-Monats-EURIBOR plus ein fester Aufschlag vereinbart sein.
Marge/Zinsmarge/Aufschlag|Die Marge ist beim variablen Kredit der vereinbarte Aufschlag der Bank auf den Referenzzins.|Bei 4,5 % Sollzins und 3 % Referenzzins beträgt die Marge 1,5 Prozentpunkte.
Prozentpunkte/Prozentpunkt|Prozentpunkte geben die Differenz zwischen zwei Prozentsätzen an.|Steigt der Zinssatz von 3 % auf 4 %, ist das ein Anstieg um einen Prozentpunkt.
Swap-Satz/Swapsatz|Der Swap-Satz ist der feste Zinssatz bei einem Tausch von festen gegen variable Zinszahlungen.|Er kann für Fixzinsangebote als Grundlage dienen. 4 % plus 2 Prozentpunkte Aufschlag ergeben 6 %.
€STR/ESTR/Euro Short Term Rate|Der €STR ist ein Referenzzins für unbesicherte Übernachtfinanzierung in Euro.|Er bezieht sich auf sehr kurze Laufzeiten. Der EURIBOR wird für mehrere längere Laufzeiten veröffentlicht.
SOFR|SOFR steht für Secured Overnight Financing Rate, einen besicherten Übernachtzinssatz in US-Dollar.|Als Sicherheit dienen US-Staatsanleihen. Zum Vergleich bezieht sich der €STR auf Euro.
SARON|SARON steht für Swiss Average Rate Overnight, einen besicherten Übernachtzinssatz in Schweizer Franken.|Er dient als Referenz für bestimmte Verträge in Schweizer Franken.
@s21ba2
Zahlungsfähigkeit/Zahlungswilligkeit|Zahlungsfähigkeit heißt, genug Mittel für die fälligen Zahlungen zu haben. Zahlungswilligkeit heißt, auch tatsächlich zahlen zu wollen.|Ein hohes Einkommen allein sichert keine gute Bonität, wenn der Kunde seine Rechnungen regelmäßig absichtlich nicht zahlt.
Kreditentscheidung/Kreditüberwachung|Die Bank entscheidet über Kredit und Bedingungen. Danach prüft sie, ob der Kunde den Vertrag einhält.|Sie prüft zum Beispiel, ob die Raten pünktlich eingehen und Auflagen eingehalten werden.
@s21ba3
Zession/Abtretung/Sicherungszession|Bei einer Zession überträgt der Gläubiger seine Forderung auf jemand anderen.|Ein Hotel tritt seine offene Forderung gegen einen Reiseveranstalter zur Kreditsicherung an die Bank ab.
Bürgschaft/Bürge|Ein Bürge verpflichtet sich gegenüber dem Gläubiger, für eine fremde Schuld einzustehen, wenn der Schuldner nicht zahlt.|Wann die Bank den Bürgen in Anspruch nehmen darf, hängt von der Art der Bürgschaft ab.
Bereitstellungsprovision|Die Bank verlangt dafür Geld, dass sie einen noch nicht genutzten Kreditbetrag bereithält.|Bei einem Baukredit wird oft nur ein Teil sofort gebraucht. Prüfe, ab wann für den Rest Kosten anfallen.
@s22b0
Sichteinlage/Giroguthaben/Girokonto|Eine Sichteinlage ist ein Bankguthaben, über das du grundsätzlich täglich verfügen kannst.|Ein Guthaben auf dem Girokonto steht etwa für laufende Überweisungen bereit.
Termineinlage/Festgeld|Bei einer Termineinlage ist Geld für eine bestimmte Zeit oder bis zum Ablauf einer Kündigungsfrist gebunden.|Bei Festgeld für zwölf Monate kannst du oft nicht oder nur mit Zinsverlust vorzeitig an das Geld.
Spareinlage/Sparbuch/Sparkonto|Eine Spareinlage ist Geld, das bei einer Bank zum Sparen angelegt wird.|Es gibt täglich verfügbare und gebundene Sparformen. Achte auf Verzinsung und Bindung.
@s22b5
Anlageberatung|Bei der Anlageberatung empfiehlt die Bank eine Anlage, die zur persönlichen Situation des Kunden passen soll.|Sie klärt Ziele, Zeitraum, Erfahrungen, finanzielle Lage, Verlusttragfähigkeit und Risikobereitschaft.
@s22b0
@s22ba2
BIB/Basisinformationsblatt|Das Basisinformationsblatt zeigt Risiken, Kosten und mögliche Entwicklungen einer Geldanlage.|Vergleiche etwa bei zwei Fonds die Risikoindikatoren und Kosten. Die dargestellten Szenarien sind keine garantierten Ergebnisse.
@s22b0
@s22b2
Magisches Dreieck/magisches Dreieck der Geldanlage/Anlagedreieck|Sicherheit, Rentabilität und Liquidität sind die drei Anlageziele. Keine Anlage erfüllt alle drei gleichzeitig optimal.|Ein täglich verfügbares Konto lässt dich rasch ans Geld. Festgeld kann mehr Zinsen bringen, bindet das Geld aber länger.
Sicherheit/Anlagerisiko|Bei einer Geldanlage beschreibt Sicherheit, wie gering die Gefahr eines Verlusts ist.|Auch bei gleichbleibendem Kontostand kann die Kaufkraft durch Inflation sinken.
Rentabilität/Rendite|Die Rendite zeigt den Ertrag im Verhältnis zum eingesetzten Kapital für einen Zeitraum, meist in Prozent.|50 € Ertrag bei 1.000 € Einsatz ergeben 5 % Rendite vor Kosten und Steuern.
Liquidität/Verfügbarkeit|Bei Anlagen zählt, wie schnell du ohne großen Verlust ans Geld kommst. Im Betrieb zählt, ob du pünktlich zahlen kannst.|Ein Giroguthaben ist sofort verfügbar. Eine Immobilie musst du erst verkaufen.
Inflation/Teuerung/Inflationsrate|Inflation bedeutet, dass das allgemeine Preisniveau steigt. Mit demselben Geld kannst du dann weniger kaufen.|Sinkt die Inflationsrate von 5 % auf 2 %, steigen die Preise insgesamt noch immer, nur langsamer.
@s22ba1
Kaufkraft|Kaufkraft sagt, wie viele Waren und Dienstleistungen du für einen Geldbetrag bekommst.|Steigt der Preis einer Mahlzeit von 10 € auf 12 €, reichen 60 € nur noch für fünf statt sechs Mahlzeiten.
Reale Rendite/Realzins/Nominalrendite|Die nominale Rendite zeigt den Ertrag vor Berücksichtigung der Inflation. Die reale Rendite zeigt die Veränderung deiner Kaufkraft.|Bei 3 % Ertrag und 4 % Inflation ergibt 1,03 ÷ 1,04 minus 1 rund −0,96 % reale Rendite vor Kosten und Steuern.
Zinseszins|Zinseszins entsteht, wenn gutgeschriebene Zinsen selbst wieder Zinsen bringen.|1.000 € zu 3 % wachsen im ersten Jahr auf 1.030 € und im zweiten auf 1.060,90 € vor Steuern.
SRI/Risikoindikator/Gesamtrisikoindikator|Der SRI fasst das Risiko bestimmter Anlageprodukte auf einer Skala von 1 bis 7 zusammen.|Eine höhere Zahl weist auf höheres Risiko hin. Auch Stufe 1 bedeutet keine Garantie gegen Verluste.
Liquiditätsreserve|Eine Liquiditätsreserve ist rasch verfügbares Geld für unerwartete Ausgaben.|Ein Betrieb hält etwa Geld für eine dringende Reparatur bereit.
Herdentrieb|Beim Herdentrieb orientieren sich Anleger vor allem daran, was viele andere tun.|Jemand kauft eine Aktie nur deshalb, weil sein ganzer Freundeskreis sie kauft.
@s22ba2
Anlagepyramide|Unten in der Pyramide stehen sichere Anlagen als finanzielle Basis. Weiter oben nimmt das Risiko zu.|Eine leicht verfügbare Reserve gehört zum Fundament. Spekulative Anlagen stehen weiter oben.
Magisches Viereck/Nachhaltigkeit|Das magische Viereck ergänzt Sicherheit, Rentabilität und Liquidität um Nachhaltigkeit.|Neben den finanziellen Zielen werden zum Beispiel Umwelt und soziale Auswirkungen einer Anlage berücksichtigt.
Anlageziel/Anlagehorizont/Risikotoleranz|Anlageziel – Wofür sparst du? Anlagehorizont – Wie lange? Risikotoleranz – Wie viel Verlust verkraftest du?|Für eine bald fällige Rechnung ist schnelle Verfügbarkeit wichtiger als für ein weit entferntes Sparziel.
@s23b0
Börse/Börsenarten|Eine Börse ist ein organisierter Handelsplatz mit festen Regeln. Dort treffen Kauf- und Verkaufsaufträge aufeinander.|Wertpapierbörsen dienen etwa dem Aktienhandel, Warenbörsen etwa dem Rohstoffhandel.
Wertpapierbörse|An einer Wertpapierbörse werden Wertpapiere wie Aktien und Anleihen gehandelt.|Die Wiener Börse ist ein Beispiel. Der Kurs ergibt sich aus den passenden Kauf- und Verkaufsaufträgen.
Warenbörse|An einer Warenbörse werden standardisierte Waren oder darauf bezogene Verträge gehandelt.|Beispiele sind Verträge über Weizen oder Rohöl.
@s23ba4
Devisenmarkt/Devisenbörse/Devisenbörsen|Am Devisenmarkt werden Währungen gegeneinander gehandelt.|Wer Euro gegen US-Dollar tauscht, nutzt den jeweiligen Wechselkurs.
@s23b0
Kassamarkt/Kassageschäft|Bei einem Kassageschäft erfolgt die Lieferung und Bezahlung kurz nach dem Abschluss.|Ein gewöhnlicher Aktienkauf wird zeitnah abgerechnet.
Terminmarkt/Börsentermingeschäft|Am Terminmarkt werden heute Bedingungen für eine spätere Erfüllung vereinbart.|Ein Käufer vereinbart heute einen festen Preis für die Lieferung einer bestimmten Rohstoffmenge in drei Monaten.
@s23b1
Wertpapier/Wertpapierarten|Ein Wertpapier steht für ein bestimmtes Recht, etwa eine Forderung oder eine Beteiligung.|Bei einer Anleihe bist du Gläubiger. Mit einer Aktie bist du am Unternehmen beteiligt.
Gläubigerpapier/Forderungspapier|Ein Gläubigerpapier gibt dir eine Forderung gegen den Herausgeber.|Eine Anleihe verspricht etwa vertraglich festgelegte Zinszahlungen und eine Rückzahlung.
Teilhaberpapier/Beteiligungspapier|Ein Teilhaberpapier steht für eine Beteiligung.|Eine Aktie macht dich zum Miteigentümer einer AG. Bei einem Fondsanteil bist du am Fondsvermögen beteiligt.
@s23ba6
Derivat/Derivate|Der Wert eines Derivats hängt von einem anderen Wert ab, dem Basiswert.|Eine Option auf eine Aktie verändert ihren Wert unter anderem mit dem Aktienkurs.
@s23b1
Basiswert|Der Basiswert ist die Größe, auf die sich ein Derivat bezieht.|Bei einem Optionsschein auf eine Aktie ist diese Aktie der Basiswert.
Optionsschein|Ein Optionsschein ist ein Wertpapier mit einem Optionsrecht, dessen Wert von einem Basiswert abhängt.|Er kann wertlos verfallen. Zusätzlich besteht das Risiko, dass der Herausgeber nicht zahlen kann.
@s23b2
Anleihe/Schuldverschreibung/Bond/Anleihen|Mit einer Anleihe leihst du einem Staat oder Unternehmen Geld. Der Herausgeber kann damit investieren. Du hast Anspruch auf die vereinbarten Zinsen und die Rückzahlung.|Bei einer Anleihe mit 1.000 € Nennwert und 4 % festem Jahreskupon sind 40 € Zinsen pro Jahr vereinbart. Der Herausgeber kann ausfallen.
@s23b10r1c0
Emittent/Herausgeber|Der Emittent gibt ein Wertpapier aus.|Gibt eine Firma eine Anleihe aus, ist sie die Emittentin und schuldet den Anlegern die vereinbarten Zahlungen.
@s23b10r4c0
Nennwert/Nominalwert/Nominale|Der Nennwert ist der auf der Anleihe festgelegte Betrag, auf den sich die Kuponberechnung und meist die Rückzahlung beziehen.|Eine Anleihe mit 1.000 € Nennwert kann bei einem Kurs von 98 % für 980 € gehandelt werden, vor weiteren Kosten.
@s23b10r3c0
Kupon/Kuponsatz/Coupon/Koupon|Der Kupon einer Anleihe legt die vereinbarten Zinsen bezogen auf den Nennwert fest.|Bei 1.000 € Nennwert und 4 % Jahreskupon sind das 1.000 € × 0,04 = 40 € pro Jahr.
@s23b2
Kuponbetrag/Zinszahlung/jährlicher Kuponbetrag|Für den jährlichen Kuponbetrag multiplizierst du den Nennwert mit dem Kuponsatz als Dezimalzahl.|2.000 € Nennwert mal 0,03 ergeben bei 3 % Kupon 60 € Zinsen pro Jahr.
@s23b10r5c0
Laufzeit|Die Laufzeit ist die vereinbarte Dauer bis zum Ende eines Kredits oder zur Rückzahlung einer Anleihe.|Eine fünfjährige Anleihe läuft von der Ausgabe bis zur vereinbarten Fälligkeit fünf Jahre.
@s23b2
@s23ba6
Zinswippe/Marktzins/Zinsänderungsrisiko|Steigen die Marktzinsen, sinken meist die Kurse bestehender Festzinsanleihen. Fallen die Zinsen, steigen meist die Kurse.|Neue vergleichbare Anleihen bieten etwa 5 % statt bisher 3 %. Die alte Anleihe wird für Käufer erst bei einem niedrigeren Preis attraktiver.
@s23b2
@s23b4
Aktie/Aktien|Eine Aktie ist ein Anteil an einer Aktiengesellschaft. Der Aktionär trägt Chancen und Risiken des Unternehmens mit.|Du kannst durch Dividenden und Kursgewinne verdienen. Fällt der Kurs, kannst du Geld verlieren.
Aktionär/Aktionärin|Ein Aktionär besitzt Aktien und ist damit an der AG beteiligt.|Je nach Aktienart hat er etwa ein Stimmrecht in der Hauptversammlung und Anspruch auf beschlossene Dividenden.
@s23ba6
Stammaktie|Eine Stammaktie vermittelt im Regelfall die üblichen Aktionärsrechte einschließlich Stimmrecht.|Damit kann der Aktionär bei der Hauptversammlung über Beschlussanträge abstimmen.
@s23b4
@s23ba6
Vorzugsaktie|Eine Vorzugsaktie gibt ihrem Inhaber bestimmte Vorteile, häufig bei der Gewinnverteilung.|Im Gegenzug kann etwa das Stimmrecht eingeschränkt sein. Maßgeblich sind die Bedingungen der Aktie.
@s23b4
Stimmrecht|Das Stimmrecht erlaubt, bei Beschlüssen mitzuentscheiden.|Ein Aktionär stimmt in der Hauptversammlung über die Verwendung des Gewinns ab.
Dividende|Eine Dividende ist der Teil des Gewinns, den eine AG an ihre Aktionäre ausschüttet.|Bei 10 Aktien und 2 € Dividende je Aktie erhältst du 20 € vor Steuern. Eine Ausschüttung ist nicht garantiert.
@s23ba2
KGV/Kurs-Gewinn-Verhältnis|Das KGV zeigt, wie oft der Jahresgewinn je Aktie im Aktienkurs steckt. Du teilst den Kurs durch den Gewinn je Aktie.|60 € Kurs geteilt durch 5 € Gewinn je Aktie ergeben ein KGV von 12. Vergleiche vor allem ähnliche Unternehmen.
Dividendenrendite|Die Dividendenrendite setzt die jährliche Dividende je Aktie zum Aktienkurs ins Verhältnis.|2 € Dividende ÷ 50 € Kurs × 100 ergeben 4 %. Kursveränderungen sind dabei nicht enthalten.
@s23b5
Investmentfonds/Fonds|Ein Investmentfonds sammelt das Geld vieler Anleger und investiert es nach einer gemeinsamen Strategie.|Ein Aktienfonds kann viele verschiedene Aktien halten. Auch bei breiter Streuung sind Verluste möglich.
Investmentzertifikat/Fondsanteil/Investmentanteil|Ein Investmentzertifikat ist ein Anteil an einem Investmentfonds. Sein Wert hängt vom Fondsvermögen ab.|Mit einem Anteil an einem Aktienfonds bist du am Fonds beteiligt. Die einzelnen Aktien im Fonds hältst du nicht direkt selbst.
Kapitalanlagegesellschaft/KAG/Fondsgesellschaft|Die Kapitalanlagegesellschaft verwaltet das Geld des Fonds nach den festgelegten Anlageregeln.|Sie setzt die Strategie um und entscheidet etwa, welche Wertpapiere gekauft werden.
Verwahrstelle/Depotbank|Die Verwahrstelle verwahrt die Vermögenswerte des Fonds und übernimmt Kontrollaufgaben.|Sie prüft etwa bestimmte Abläufe bei Ausgabe und Rücknahme von Anteilen.
@s23ba3
ETF/Exchange Traded Fund|Ein ETF ist ein Fonds, dessen Anteile an der Börse gehandelt werden. Viele ETFs bilden einen Index nach.|Ein Aktien-ETF kann die Entwicklung eines Aktienindex nachbilden. Fallen die enthaltenen Aktien, kann auch der ETF an Wert verlieren.
@s23b5
Index/Aktienindex|Ein Index fasst die Wertentwicklung einer ausgewählten Gruppe von Werten in einer Kennzahl zusammen.|Ein Aktienindex zeigt die gemeinsame Entwicklung der enthaltenen Aktien nach festgelegten Regeln.
@s23ba3
Rechenwert/Rechenwert je Anteil/Nettoinventarwert je Anteil/NAV je Anteil|Rechenwert je Fondsanteil = (Fondsvermögen − Schulden) ÷ Anzahl der Anteile.|Bei 105.000 € Vermögen, 5.000 € Schulden und 2.000 Anteilen ergeben sich 50 € je Anteil.
@s23b5
@s23ba0
Primärmarkt|Am Primärmarkt werden neue Wertpapiere erstmals an Anleger ausgegeben.|Eine AG gibt neue Aktien aus und bekommt dadurch Eigenkapital.
Sekundärmarkt|Am Sekundärmarkt verkaufen Anleger bereits ausgegebene Wertpapiere an andere Anleger.|Kaufst du eine bestehende Aktie an der Börse, erhält der Verkäufer den Kaufpreis.
@s23b11
Kurs/Börsenkurs/Aktienkurs/Kursbildung|Angebot und Nachfrage bestimmen den Kurs. Steigt die Nachfrage bei gleichem Angebot, steigt meist der Kurs. Bei mehr Angebot und gleicher Nachfrage sinkt er meist.|Gewinne, Zinsen, Wirtschaftslage, Nachrichten, Politik und Spekulation beeinflussen Aktienkurse. Bei Aktien ist der Kurs meist ein Geldbetrag je Aktie, bei Anleihen häufig ein Prozentsatz des Nennwerts.
@s23ba1
Laufende Verzinsung|Die laufende Verzinsung einer Anleihe ist der jährliche Zinsbetrag geteilt durch den aktuellen Kaufpreis, ausgedrückt in Prozent.|30 € ÷ 980 € × 100 ergeben rund 3,06 %. Ein späterer Rückzahlungsgewinn ist noch nicht berücksichtigt.
Rendite bis zur Rückzahlung/Anleiherendite|Diese Rendite berücksichtigt Kaufpreis, Zinszahlungen, Rückzahlung und die verbleibende Zeit bis zur Fälligkeit.|Kaufst du zu 980 € und erhältst 1.000 € zurück, tragen auch die 20 € Differenz zur Rendite bei.
Stückzinsen|Stückzinsen sind die seit dem letzten Zinstermin aufgelaufenen Zinsen einer Anleihe.|Beim Kauf zwischen zwei Zinsterminen bezahlt der Käufer dem Verkäufer meist dessen zeitanteilige Zinsen zusätzlich zum Kurswert.
Ausfallrisiko/Emittentenrisiko/Bonitätsrisiko|Das ist die Gefahr, dass der Schuldner Zinsen oder Kapital nicht vollständig oder rechtzeitig zahlen kann.|Wird der Anleiheherausgeber insolvent, können Anleger einen Teil oder das ganze eingesetzte Geld verlieren.
Währungsrisiko/Wechselkursrisiko|Eine Änderung des Wechselkurses kann den Wert einer Fremdwährungsanlage in Euro verändern.|Fällt der Dollar gegenüber dem Euro, kann eine Anlage in US-Dollar in Euro an Wert verlieren.
Kursrisiko/Kursverlust|Kursrisiko ist die Gefahr, dass der Marktpreis eines Wertpapiers fällt.|Kauf zu 50 € und Verkauf zu 42 € ergeben vor Kosten 8 € Kursverlust pro Stück.
@s23ba2
Kursgewinn|Ein Kursgewinn entsteht, wenn der Verkaufskurs höher ist als der Kaufkurs.|10 Aktien zu 50 € kaufen und zu 55 € verkaufen ergibt 50 € Kursgewinn vor Kosten und Steuern.
Gesamtrendite/Ertrag|Die Gesamtrendite setzt laufende Erträge und Wertänderungen zusammen ins Verhältnis zum Einsatz.|20 € Dividenden und 50 € Kursgewinn auf 500 € Einsatz ergeben 70 € Ertrag oder 14 % vor Kosten und Steuern.
@s23ba3
TER/Gesamtkostenquote/Total Expense Ratio|Die TER zeigt bestimmte laufende Fondskosten als jährlichen Prozentsatz des durchschnittlichen Fondsvermögens.|Eine TER von 1 % entspricht bei 1.000 € durchschnittlichem Anteilswert rechnerisch 10 € pro Jahr. Nicht alle Kosten sind enthalten.
Ausgabeaufschlag|Der Ausgabeaufschlag ist ein einmaliger Aufpreis beim Kauf bestimmter Fondsanteile.|Bei einem Rechenwert von 100 € und 3 % Aufschlag auf diesen Wert zahlst du 103 €.
Depotkosten/Depotgebühren|Depotkosten sind Gebühren für das Führen und Verwalten eines Wertpapierdepots.|Sie verringern den Ertrag zusätzlich zu möglichen Produkt- und Handelskosten.
Wandelanleihe|Eine Wandelanleihe kann nach den vereinbarten Bedingungen in Aktien getauscht werden.|Durch die Umwandlung wird aus der Forderung eine Beteiligung an der AG.
Option/Optionen|Mit einer Option kaufst du das Recht, etwas zu vereinbarten Bedingungen zu kaufen oder zu verkaufen. Du musst dieses Recht nicht nutzen.|Er muss das Recht nicht nutzen. Lässt er die Option verfallen, verliert er die gezahlte Prämie.
@s23ba4
Präsenzbörse|An einer Präsenzbörse kommen die Handelsteilnehmer an einem physischen Börsenplatz zusammen.|Aufträge werden dort vor Ort zusammengeführt.
Elektronische Börse/elektronischer Handel/Computerbörse|Eine elektronische Börse führt Kauf- und Verkaufsaufträge über ein Computersystem zusammen.|Die Teilnehmer müssen dafür nicht im selben Börsensaal sein.
Staatsanleihe|Bei einer Staatsanleihe leiht sich ein Staat Geld von Anlegern.|Der Staat ist der Emittent und schuldet die vereinbarten Zahlungen.
Unternehmensanleihe|Bei einer Unternehmensanleihe nimmt ein Unternehmen Geld von Anlegern auf.|Im Unterschied zum Aktienkauf wirst du Gläubiger des Unternehmens.
Bankanleihe|Eine Bankanleihe ist eine von einer Bank ausgegebene Schuldverschreibung.|Die Bank schuldet dem Anleger die vereinbarten Zahlungen. Das Papier ist keine gewöhnliche Spareinlage.
Pfandbrief|Ein Pfandbrief ist eine gedeckte Schuldverschreibung. Bestimmte Vermögenswerte dienen zusätzlich als Deckung.|Das können etwa Forderungen aus Immobilienkrediten sein. Die Deckung beseitigt nicht jedes Risiko.
@s23ba5
Risikostreuung/Diversifikation/Streuung|Du verteilst dein Geld auf verschiedene Anlagen. So trifft dich ein einzelner Verlust meist weniger stark.|Hält ein Fonds Aktien vieler Unternehmen, trifft ihn der Ausfall einer Firma oft weniger als einen Anleger mit nur dieser Aktie. Allgemeine Marktrisiken bleiben.
Eigenkapital/Fremdkapital|Eigenkapital stammt von Eigentümern oder einbehaltenen Gewinnen. Fremdkapital ist Geld, das zurückgezahlt werden muss.|Gibt eine AG neue Aktien aus, erhält sie Eigenkapital. Gibt sie Anleihen aus, nimmt sie Fremdkapital auf.
@s3ba0
Rechtliche Grundlagen/Rechtsgrundlagen|Das ABGB regelt Verträge allgemein. Für Unternehmen gilt auch das UGB. Beim Verbraucherkauf prüfst du KSchG, VGG und FAGG.|Beim Onlinekauf sind außerdem die Regeln für den elektronischen Geschäftsverkehr wichtig. Kläre zuerst, wer mit wem handelt.
@s4b6
Auftragsbestätigung|Mit einer Auftragsbestätigung kann der Verkäufer die Bestellung des Käufers annehmen. Entscheidend ist, was er tatsächlich bestätigt.|Bestätigt er rechtzeitig genau die Bedingungen der Bestellung, kann der Vertrag damit zustande kommen. Eine bloße Eingangsbestätigung genügt dafür noch nicht.
@s4ba0
Überlegungszeit/Übermittlungszeit|Überlegungszeit brauchst du zum Prüfen des Angebots. Übermittlungszeit braucht die Nachricht auf dem Hin- und Rückweg.|Bei einem schriftlichen Angebot ohne feste Frist spielen beide Zeiten eine Rolle.
@s5b0
Besichtigung/Beschreibung|Durch Besichtigung prüft der Käufer die Ware selbst. Eine Beschreibung legt die Eigenschaften in Worten oder Zahlen fest.|Beim Kauf einer Küche kannst du das Modell ansehen und zusätzlich Maße und Material schriftlich vereinbaren.
@s9b0r1c0
Vorauszahlung/Vorkasse|Bei der Vorauszahlung bezahlt der Käufer vor der Lieferung.|Das senkt das Zahlungsrisiko des Verkäufers. Der Käufer trägt dafür das Risiko, trotz Zahlung keine Ware zu erhalten.
@s8ba3
Verjährung|Eine Verjährungsfrist begrenzt, wie lange ein Anspruch gegen den Einwand der Verjährung durchgesetzt werden kann.|Unterscheide bei Gewährleistung die Frist für das Auftreten des Mangels von der Frist für die gerichtliche Geltendmachung.
Importeur/Hersteller|Der Hersteller produziert die Ware. Der Importeur führt sie aus einem anderen Wirtschaftsgebiet ein.|Bei einem fehlerhaften Produkt kann neben dem Hersteller unter bestimmten Voraussetzungen auch der Importeur für Schäden haften.
@s8ba4
Zug um Zug/Leistungsverweigerungsrecht|Beide leisten gleichzeitig. Der Händler darf die Ware grundsätzlich zurückhalten, bis du zahlst.|Beim Barkauf gibt der Händler die Ware gegen Zahlung heraus. Bei einem vereinbarten Zahlungsziel muss er dagegen oft zuerst liefern.
@s8ba5
Rechnungsaussteller/Rechnungsberichtigung/Rechnungsfehler|Der Aussteller muss Rechnungsfehler korrigieren. Als Empfänger markierst und meldest du sie.|Ändere die erhaltene Rechnung nicht einfach selbst. Halte Rechnungsnummer, Position, Fehler und richtigen Wert fest.
@s10ba0
HTTPS/sicherer Onlinekauf|HTTPS verschlüsselt die Verbindung zwischen Browser und Website. Es beweist nicht, dass der Händler seriös ist.|Prüfe auch Impressum, Kontaktmöglichkeiten, Preise und Zahlungsbedingungen.
@s10ba1
Bestellablauf/Bestellschritte|Der Bestellablauf beschreibt den Weg von der Warenauswahl bis zum Absenden der Bestellung und ihrer Bestätigung.|Im üblichen Webshop müssen Kunden Eingabefehler vorher korrigieren können. Prüfe danach, ob der Händler nur den Eingang oder bereits die Annahme bestätigt.
Zugang einer Erklärung|Eine elektronische Erklärung gilt grundsätzlich als zugegangen, sobald der Empfänger sie unter gewöhnlichen Umständen abrufen kann.|Bei einer E-Mail kommt es daher nicht immer darauf an, wann der Empfänger sie tatsächlich öffnet.
@s10ba2
Vertragsbestätigung|Eine Vertragsbestätigung hält die Bedingungen eines geschlossenen Vertrags fest.|Die Bestätigung auf einem dauerhaften Datenträger, etwa per E-Mail, ist von der bloßen Eingangsbestätigung einer Bestellung zu unterscheiden.
@s10ba3
Vorteile und Risiken im Onlinehandel/Vorteile und Nachteile von E-Commerce|Du kannst jederzeit Preise vergleichen. Dafür kannst du die Ware vorher oft nicht prüfen.|Zu den Risiken gehören unseriöse Anbieter, Datenmissbrauch und Schwierigkeiten beim Durchsetzen von Ansprüchen.
@s11ba4
Wertminderung/Wertersatz|Wertminderung bedeutet, dass die Ware nach dem Umgang damit weniger wert ist.|Nach einem FAGG-Rücktritt kommt Ersatz grundsätzlich nur bei ordnungsgemäßer Belehrung und bei einer Nutzung über die notwendige Prüfung hinaus infrage.
@s14ba3
Firmenfortführung|Bei einer Übernahme darf der neue Unternehmer den bisherigen Firmennamen unter bestimmten Voraussetzungen weiterverwenden.|Grundsätzlich braucht er die ausdrückliche Zustimmung des bisherigen Unternehmers oder seiner Erben.
@s14b2
Musterunterschrift|Eine Musterunterschrift zeigt, wie eine vertretungsbefugte Person für das Unternehmen unterschreibt.|Sie kann in der Urkundensammlung des Firmenbuchs hinterlegt sein.
Jahresabschluss|Der Jahresabschluss zeigt die wirtschaftliche Lage und das Ergebnis eines Unternehmens für ein Geschäftsjahr.|Bilanz und Gewinn- und Verlustrechnung sind wichtige Bestandteile. Die Bank kann sie bei der Kreditprüfung auswerten.
@s14b4
Geschäftsbezeichnung|Die Geschäftsbezeichnung ist ein Name, unter dem ein Betrieb nach außen auftritt. Sie ist nicht immer die eingetragene Firma.|Ein nicht eingetragener Einzelunternehmer kann sein Lokal „Seeblick“ nennen und muss trotzdem seinen eigenen Namen angeben.
Umsatz/Umsatzerlöse|Umsatz ist der Wert der verkauften Waren und Leistungen eines Zeitraums vor Abzug der betrieblichen Kosten.|Verkauft das Café 100 Frühstücke zu je 10 € netto, sind das 1.000 € Nettoumsatz. Für den Gewinn müssen noch Kosten abgezogen werden.
@s14ba1
Gesamtvertretung/Einzelvertretung|Bei Einzelvertretung darf eine Person allein handeln. Bei Gesamtvertretung müssen mehrere Berechtigte zusammenwirken.|Im Firmenbuch kannst du nachsehen, welche Kombination für das Unternehmen gilt.
@s15b7r5c0
Wechselverbindlichkeit/Prozessführung|Aus einem Wechsel entsteht eine Zahlungspflicht. Prozessführung heißt, das Unternehmen vor Gericht zu vertreten.|Für beide Geschäfte reicht eine gewöhnliche Handlungsvollmacht allein nicht aus.
@s16b4
Gesellschaftsvermögen/Privatvermögen|Gesellschaftsvermögen gehört der Gesellschaft. Privatvermögen gehört der einzelnen Person.|Bei der GmbH haftet grundsätzlich die Gesellschaft mit ihrem Vermögen. Bei der OG können auch die privaten Ersparnisse der Gesellschafter betroffen sein.
@s16b8
Bezugsrecht|Bei einer Kapitalerhöhung dürfen Aktionäre meist entsprechend ihrem bisherigen Anteil neue Aktien kaufen.|Damit können sie ihren prozentuellen Anteil halten. Unter bestimmten Voraussetzungen kann das Bezugsrecht ausgeschlossen werden.
Liquidationserlös|Der Liquidationserlös ist das Geld aus der Verwertung des Vermögens bei Auflösung eines Unternehmens.|Erst nach Begleichung der Schulden kann ein Rest an die Anteilseigner verteilt werden.
Aktionärsrechte|Aktionäre können je nach Aktienart mitstimmen, beschlossene Dividenden erhalten und bei neuen Aktien ein Bezugsrecht haben.|Bei Auflösung kann ihnen nach Bezahlung der Schulden ein Teil des verbleibenden Vermögens zustehen.
@s16ba1
Organhaftung|Verletzt ein Geschäftsführer schuldhaft seine Pflichten, kann er für den Schaden persönlich haften.|Die beschränkte Haftung der Gesellschafter befreit die Geschäftsführung nicht von ihren eigenen Pflichten.
@s16b12
Unternehmenswert-Anteile/Mitarbeiterbeteiligung|Unternehmenswert-Anteile ermöglichen in der FlexKapG eine wirtschaftliche Beteiligung mit eingeschränkten Mitspracherechten.|So können etwa Beschäftigte am Erfolg des Betriebs beteiligt werden.
@s16ba1
@s17b0r5c0
Gewinn/Verlust|Übersteigen die Erträge den Aufwand, entsteht Gewinn. Ist der Aufwand höher, entsteht Verlust.|Bei 12.000 € Erträgen und 10.000 € Aufwand sind es 2.000 € Gewinn.
@s20ba2
Aktiva/Passiva|Die Aktiva zeigen das Vermögen, die Passiva zeigen Eigenkapital und Schulden zur Finanzierung des Vermögens.|In der Bankbilanz gehören Kreditforderungen zu den Aktiva und Kundeneinlagen zu den Passiva.
@s21ba0
Zahlungsüberschuss|Der Zahlungsüberschuss ist der Betrag, der übrig bleibt, wenn man Auszahlungen von Einzahlungen abzieht.|Bei 2.000 € Einnahmen und 1.600 € Ausgaben bleiben 400 € vor Kreditrate und Reserve.
@s21ba2
Verschuldung|Verschuldung beschreibt, in welchem Umfang jemand Geld schuldet.|Bei der Bonitätsprüfung zählen bestehende Schulden und die daraus folgenden laufenden Zahlungen.
Sicherstellungsurkunde|Eine Sicherstellungsurkunde dokumentiert die für den Kredit vereinbarte Sicherheit.|Eine Bürgschaftserklärung hält etwa fest, für welche Schuld der Bürge einsteht.
@s22ba0
Kündigungsfrist/Bindungsfrist bei Einlagen|Die Kündigungsfrist ist die Zeit zwischen der Kündigung einer Einlage und dem Zeitpunkt, ab dem du über das Geld verfügen kannst.|Bei gebundenem Geld können für vorzeitige Behebung Einschränkungen oder Zinsverluste gelten.
@s22ba2
Interessenkonflikt|Ein Interessenkonflikt liegt vor, wenn eigene Vorteile des Beraters mit dem Ziel des Kunden in Konflikt geraten können.|Eine höhere Verkaufsprovision kann einen Anreiz schaffen, ein bestimmtes Produkt zu empfehlen.
@s23b1
Spekulation|Bei einer Spekulation setzt jemand bewusst auf eine erwartete Preisentwicklung und nimmt dabei Verluste in Kauf.|Wer eine Option in der Hoffnung auf einen raschen Kursanstieg kauft, kann auch die gesamte Prämie verlieren.
@s23ba1
Handelbarkeit/Liquiditätsrisiko|Das Liquiditätsrisiko einer Anlage besteht darin, dass du sie bei Bedarf nur schwer oder mit großem Preisabschlag verkaufen kannst.|Gibt es kaum Kaufinteressenten für eine Anleihe, kann ein schneller Verkauf teuer werden.
Kurswert/Anfangszahlung|Der Kurswert ist der aktuelle Marktwert. Bei Anleihen rechnest du Nennwert × Kurs in Prozent.|Bei 2.000 € Nennwert und 98 % Kurs ergibt das 1.960 €. Spesen und gegebenenfalls Stückzinsen können die tatsächliche Zahlung erhöhen.
@s23ba2
Konjunktur/Einflussfaktoren auf den Aktienkurs|Die Konjunktur zeigt, wie sich die Wirtschaft entwickelt. Sie beeinflusst wie Gewinne und Zinsen den Aktienkurs.|Weitere Einflussfaktoren sind Zinsen, Politik, Nachrichten und Marktstimmung. Gute Nachrichten können bereits im Kurs enthalten sein.
@s23ba3
Fondsvermögen|Das Fondsvermögen umfasst die im Fonds gehaltenen Vermögenswerte, etwa Aktien, Anleihen und Bankguthaben.|Ziehst du davon die Verbindlichkeiten ab, erhältst du das Nettofondsvermögen.
Erfolgsgebühr/Performance Fee|Eine Erfolgsgebühr ist eine zusätzliche Vergütung für das Fondsmanagement, die vom Anlageergebnis abhängt.|Wann sie anfällt, richtet sich nach den Fondsbedingungen, etwa dem Übertreffen eines Vergleichsindex.
@s23ba4
Anleihearten/Fixzinsanleihe|Staaten, Unternehmen und Banken geben Anleihen aus. Bei einer Fixzinsanleihe bleibt der Zinssatz gleich.|Ein fester Kupon bedeutet nicht, dass der Börsenkurs während der Laufzeit gleich bleibt.
@s23ba5
Börsennotierung|Börsennotierung bedeutet, dass ein Wertpapier an einer Börse zum Handel zugelassen oder einbezogen ist.|Eine AG kann auch bestehen, ohne dass ihre Aktien an einer Börse gehandelt werden.
@s3b0
Vertrag|Ein Vertrag ist eine rechtlich bindende Vereinbarung zwischen mindestens zwei Parteien.|Beim Kaufvertrag tauschen sie Ware gegen Geld. Andere Verträge betreffen zum Beispiel die Miete eines Raums.
Lieferant|Ein Lieferant stellt einem Kunden die vereinbarten Waren bereit oder liefert sie ihm.|Der Großhändler beliefert das Hotel regelmäßig mit Getränken.
@s4b3
Ausdrückliche Willenserklärung/ausdrücklich|Eine ausdrückliche Willenserklärung zeigt direkt durch Worte oder eindeutige Zeichen, was jemand vereinbaren will.|„Ich nehme Ihr Angebot an“ ist ausdrücklich. Auch wer an der Kasse die Ware auf das Band legt und bezahlt, kann damit einen Kauf abschließen.
@s5b0
Einzelpreis/Stückpreis|Der Einzelpreis gibt den Preis für eine Einheit an, etwa für ein Stück oder ein Kilogramm.|Bei 12 Gläsern zu je 4 € beträgt der Einzelpreis 4 € und der Gesamtpreis vor Nachlässen 48 €.
@s9b1
Mengenrabatt|Ein Mengenrabatt ist ein Preisnachlass, den der Verkäufer wegen der abgenommenen Menge gewährt.|Bei 100 Stück zu je 2 € und 5 % Mengenrabatt spart der Käufer 10 €.
@s6ba0
Vertragsklausel/Klausel/Nebenbestimmung|Eine Klausel ist eine einzelne Regel im Vertrag oder in den AGB.|Eine Klausel kann etwa festlegen, wer die Lieferkosten trägt. Nicht jede vorformulierte Bedingung ist automatisch wirksam.
@s8ba3
Personenschaden/Sachschaden|Bei einem Personenschaden wird ein Mensch verletzt. Bei einem Sachschaden wird eine Sache beschädigt oder zerstört.|Ein defektes Gerät verletzt einen Gast und beschädigt sein Handy. Das sind zwei verschiedene Schäden.
@s10b0
Onlineshop/Webshop/Onlinebestellung|Ein Onlineshop ist ein digitaler Verkaufsraum, in dem Kunden Waren oder Leistungen auswählen und bestellen können.|Beim Kauf prüfst du, wer der Anbieter ist, welchen Gesamtpreis du zahlst und wann die Bestellung verbindlich wird.
@s11ba1
Werbefahrt|Bei einer Werbefahrt organisiert ein Anbieter einen Ausflug, um dort Produkte vorzustellen oder zu verkaufen.|Wird auf dieser Fahrt eine Matratze verkauft, kann ein Auswärtsgeschäft mit Rücktrittsrecht vorliegen.
@s14ba0
Geschäftsidee prüfen/Kundennutzen|Der Kundennutzen ist der konkrete Vorteil eines Angebots für den Kunden. Prüfe, ob er wichtig genug ist, damit Kunden dafür bezahlen.|Ein Frühstücksservice ab fünf Uhr hilft Gästen mit früher Abreise. Prüfe Nachfrage, Kosten und Konkurrenz.
@s14b2
Firmenbuchgericht|Das Firmenbuchgericht prüft Anmeldungen und führt das Firmenbuch in seinem Zuständigkeitsbereich.|Eine neue Gesellschaft meldet dort unter anderem ihre Firma, ihren Sitz und ihre Vertretung an.
@s16b0
Gesellschaft|Eine Gesellschaft dient einem gemeinsamen Zweck. Manche Rechtsformen erlauben auch nur einen Gesellschafter.|Zwei Personen können zum Beispiel gemeinsam eine OG betreiben. Eine GmbH kann auch nur einen Gesellschafter haben.
@s17b0r6c0
Steuern/Besteuerung|Steuern sind verpflichtende Zahlungen an die öffentliche Hand ohne direkte Gegenleistung für die einzelne Zahlung.|Beim Gewinn eines Einzelunternehmers geht es um Einkommensteuer, bei einer GmbH um Körperschaftsteuer. Bei Ausschüttungen kann zusätzlich KESt anfallen.
@s20ba2
Bilanz|Die Bilanz zeigt an einem Stichtag das Vermögen und wie es finanziert ist, also Eigenkapital und Schulden.|In der Bilanz einer Bank sind ausgegebene Kredite Forderungen. Das Guthaben eines Sparers ist für die Bank eine Schuld.
@s21ba1
Overnight-Referenzsatz/Übernachtzins|Ein Übernachtzins bezieht sich auf Geld, das nur bis zum nächsten Geschäftstag ausgeliehen wird.|Beispiele für Referenzsätze sind €STR für Euro, SOFR für US-Dollar und SARON für Schweizer Franken.
@s22b2
Geldanlage/Kapitalanlage|Bei einer Geldanlage setzt du Geld für einen bestimmten Zeitraum ein, etwa um es zu erhalten oder Ertrag zu erzielen.|Vergleiche, wie sicher eine Anlage ist, welchen Ertrag sie bringen kann und wann du wieder an dein Geld kommst.
@s23ba1
Rückzahlungsbetrag/Tilgungsbetrag einer Anleihe|Der Rückzahlungsbetrag ist der Betrag, den der Herausgeber am Ende der Laufzeit nach den Bedingungen der Anleihe zahlen soll.|Bei Rückzahlung zu 100 % des Nennwerts von 1.000 € sind 1.000 € fällig, auch wenn du die Anleihe für 980 € gekauft hast.
@s23ba2
Gewinn je Aktie/EPS|Der Gewinn je Aktie zeigt, wie viel Unternehmensgewinn rechnerisch auf eine Aktie entfällt.|Vereinfacht ergeben 100.000 € Gewinn für die Stammaktionäre bei 20.000 gleichberechtigten Aktien 5 € je Aktie. Davon wird nicht zwingend alles ausgeschüttet.
@s23ba3
Fondskosten/laufende Kosten|Fondskosten sind Entgelte beim Kauf, beim Halten oder beim Verkauf eines Fondsanteils. Sie verringern den Ertrag.|Prüfe Ausgabeaufschlag, laufende Kosten, mögliche Erfolgsgebühren und gesonderte Handels- und Depotkosten.
@s4b5
Vertragsanbahnung/Vier Schritte der Vertragsanbahnung|Die vier typischen Schritte sind Anpreisung, Anfrage, Angebot und Annahme. Der Vertrag braucht nur Angebot und passende Annahme.|Du siehst Werbung für ein Fahrrad, fragst nach, bekommst ein Angebot um 500 € und sagst rechtzeitig zu.
@s4b8
Schweigen/Stillschweigen|Du antwortest gar nicht auf ein Angebot. Das gilt grundsätzlich nicht als Zustimmung.|Schickt dir ein Verkäufer ein Angebot, musst du normalerweise nichts kaufen, wenn du nicht antwortest.
@s4b3
Voraussetzungen eines gültigen Kaufvertrags/Voraussetzungen für einen Kaufvertrag|Ihr braucht mindestens zwei Beteiligte, übereinstimmende Willenserklärungen, Freiwilligkeit und Geschäftsfähigkeit. Der Kauf muss erlaubt und möglich sein.|Käufer und Verkäufer müssen sich über dieselbe Ware und denselben Preis einig sein.
@s7ba0
Beförderer/Paketdienst|Ein Beförderer transportiert die Ware für den Käufer oder Verkäufer.|Das kann zum Beispiel ein Paketdienst sein, der dir deine Onlinebestellung bringt.
@s15b8
Grundstück belasten/Belastung von Grundstücken/Grundstücksbelastung/ein Grundstück belasten|Das Grundstück dient zum Beispiel als Sicherheit für einen Kredit. Dafür lässt man eine Hypothek eintragen.|Zahlt das Unternehmen den Kredit nicht zurück, kann die Bank unter bestimmten Voraussetzungen das Grundstück verkaufen lassen.
@s15b7
Besondere Ermächtigung/Sondervollmacht/Sonderermächtigung|Die Person braucht für ein bestimmtes Geschäft eine zusätzliche Erlaubnis des Unternehmens.|Wer nur eine Handlungsvollmacht für Einkäufe hat, darf ohne besondere Erlaubnis keinen Bankkredit aufnehmen.
@s9b0r2c0
Anzahlung|Du bezahlst einen Teil des Kaufpreises im Voraus.|Den restlichen Betrag zahlst du zum vereinbarten Termin, etwa bei der Lieferung.
@s9b0r3c0
Promptzahlung|Du bezahlst sofort, etwa wenn du die Ware oder die Rechnung bekommst.|Bei einer prompten Lieferung geht es dagegen darum, wann der Verkäufer liefert.
@s9b0r5c0
Teilzahlung/Ratenkauf|Du bezahlst den Kaufpreis in mehreren Teilen.|Beim Ratenkauf vereinbart ihr, wann die einzelnen Raten fällig werden.
@s9b0
Zahlungsvereinbarungen/Zahlungsvereinbarung|Du vereinbarst mit dem Verkäufer, wann und wie du bezahlst.|Bei Vorauszahlung bezahlst du alles vor der Lieferung. Beim Zielkauf zahlst du erst später.
@s20ba3
FM-GwG/Finanzmarkt-Geldwäschegesetz/Geldwäschegesetz|Das Finanzmarkt-Geldwäschegesetz verpflichtet Banken zu Maßnahmen gegen Geldwäsche und Terrorismusfinanzierung.|Sie müssen etwa die Identität von Kunden prüfen und Verdachtsfälle melden.
@s20b3
Valutenhandel|Beim Valutenhandel tauscht du ausländisches Bargeld.|Du kaufst für eine Reise US-Dollar-Scheine mit Euro.
Devisenhandel|Beim Devisenhandel tauscht man Währungen ohne Bargeld.|Eine Bank wechselt ein Euro-Guthaben in ein Dollar-Guthaben.
`;

// Resolve exact names before looking for overlapping words in the chapter text.
function lexKey(value){
  return value.toLowerCase().replace(/ß/g,'ss').replace(/€/g,'e')
    .normalize('NFD').replace(/\p{M}/gu,'').replace(/([aou])e/g,'$1')
    .replace(/&/g,' und ').replace(/[^a-z0-9]+/g,' ').trim();
}
const lexByName=new Map(), lexRows=[];
{
  let id;
  for(const line of bvwLexikon.trim().split('\n')){
    if(line.startsWith('@')){id=line.slice(1);continue}
    const [names,short,detail]=line.split('|');
    const aliases=names.split('/');
    const row={id,section:base.find(s=>s.id===id.split('b')[0]),heading:aliases[0],short,detail,aliases};
    lexRows.push(row);
    for(const alias of aliases){
      const key=lexKey(alias);
      lexByName.set(key,row);
      if(key.includes(' '))lexByName.set(key.replaceAll(' ',''),row);
    }
  }
}
function findName(key){
  const exact=lexByName.get(key)||lexByName.get(key.replaceAll(' ',''));
  if(exact)return exact;
  if(key.length<5)return;
  for(const suffix of ['ern','en','er','es','e','n','s']){
    if(!key.endsWith(suffix))continue;
    const root=key.slice(0,-suffix.length);
    if(root.length>=4&&lexByName.has(root))return lexByName.get(root);
  }
  // German adjective endings, e.g. "magischen Dreieck" or "offenen Mängeln".
  const clean=key.replace(/\b([a-z]{3,})e(?:n|m|r|s)\b/g,'$1e');
  for(const variant of [clean,clean.replace(/e /,'es '),clean.replace(/e /,'er ')]){
    if(lexByName.has(variant))return lexByName.get(variant);
  }
}
const lexIntro=/^(?:(?:was genau ist|was genau bedeutet|was versteht man unter|was versteht man eigentlich unter|was ist mit|fur was steht|was bedeutet|was bedeuten|was heisst|was ist|was sind|wofur steht|was meint man mit|wie funktioniert|wie funktionieren|wie berechnet man|wie berechne ich|kannst du mir|kannst du|konntest du mir|erklar|erklare|erklart|definiere|mir|bitte|kurz|genau|ganz|einfach|ausfuhrlich|eigentlich|den begriff|der begriff|definition von|definition|ein|eine|einer|eines|einem|einen|die|der|das|dem|den|von|zum|zur|beim|bei|im|fur|unter|unterschied zwischen|vergleiche|vergleich von|beispiel fur|beispiele fur|gib mir|nenn mir|nenne mir) )+/;
function bareQuestion(key){
  return key.replace(/^(was is|wos is|was macht|wer ist|wer sind|was machen|wann gilt|fur wen gilt|was versteht ma unter|was heisst denn|was ist eigentlich|wie rechne ich) (?:a |an |die |der |das )?/,'')
    .replace(lexIntro,'').replace(/(?: (?:bitte|genau|eigentlich|einfach|kurz|erklaren|erklart|gemeint|in einfachen worten|mit einem beispiel|mit beispiel|in bvw|in osterreich))+$/,'');
}
function lexEntry(row,question){
  const context=askChapter?.n||(view==='read'?part:0);
  if(row.heading==='Einlage'&&context===3&&!/kg|kommandit|pflicht/.test(question)){
    row=findName('bankeinlage');
  }
  const example=/\bbeispiel\w*\b/.test(question);
  const details=[row.detail];
  if(row.heading==='Rügepflicht')details.push(notice.time,notice.buyer);
  if(row.heading==='Einlage'||row.heading==='Passivgeschäft'&&/\beinlage\b/.test(question)){
    details.push(row.heading==='Einlage'?findName('bankeinlage').short:findName('einlage').short);
  }
  const explainBoth=row.heading==='Einlage'&&/\beinlage\b/.test(question)||row.heading==='Passivgeschäft'&&/\beinlage\b/.test(question);
  return {...row,brief:example?[row.short,row.detail]:explainBoth?[row.short,details.pop()]:[row.short],details:example?details.slice(1):details};
}
function lexPair(rows){
  const unique=[...new Set(rows)];
  if(!unique.length||unique.length>4)return;
  return {...unique[0],heading:unique.map(r=>r.heading).join(' · '),
    brief:unique.map(r=>r.short),details:unique.map(r=>r.detail),links:unique};
}
function tableLookup(question){
  const key=lexKey(question);
  for(const [sectionId,j] of [['s17',0],['s15',5],['s23',9]]){
    const section=base.find(s=>s.id===sectionId);
    const table=section.blocks[j].table;
    const cols=table[0].map((name,col)=>({col,name,keys:[lexKey(name)]})).slice(1);
    for(const col of cols){
      if(col.name==='Investmentzertifikat')col.keys.push('fondsanteil');
      if(col.name==='Einzelunternehmen')col.keys.push('einzelunternehmer');
    }
    const selected=cols.filter(c=>c.keys.some(k=>(' '+key+' ').includes(' '+k+' ')));
    if(!selected.length)continue;
    const matchers={
      s17:[null,/beteiligt|gesellschafter|wie viele personen/,/kapital|stammeinlagen/,/haftet|haften|haftung/,/leitet|fuhrt|leitun|kontroll|geschaftsfuhr|vertret/,/gewinn|verlust/,/steuer|kost\b|kest\b/,/firmenbuch/],
      s15:[null,/erteil/,/firmenbuch/,/umfang/,/darlehen|kredit/,/unterschr|zeichen|kurzel/],
      s23:[null,/rechtsstellung/,/ertrag/,/ruckzahlung|ruckgabe/,/risiko/]
    };
    const i=matchers[sectionId].findIndex(rx=>rx&&rx.test(key));
    if(i<1)continue;
    const heading=table[i][0];
    const expanded=selected.map(c=>findName(lexKey(c.name))).filter(Boolean);
    return {heading:heading+' · '+selected.map(c=>c.name).join(' und '),section,
      id:sectionId+'b'+j+'r'+i+'c'+selected[0].col,
      brief:selected.map(c=>c.name+' – '+table[i][c.col]),details:expanded.map(row=>row.short)};
  }
}
function explainConcept(question){
  const key=lexKey(question);
  const bare=bareQuestion(key);
  const row=lexByName.get(key)||lexByName.get(key.replace(/^(?:was bedeutet|was heisst|wofur steht|was ist|was sind|erklare mir) /,''))||findName(bare);
  if(row)return lexEntry(row,key);
  if(/prokur|handlungsvollmacht/.test(key)&&/grundstuck|immobilie/.test(key)&&/verkauf|belast|verausser/.test(key)){
    const entry=findName(key.includes('handlungsvollmacht')?'handlungsvollmacht':'prokura');
    return {...entry,brief:['Nur mit besonderer Ermächtigung. Ein Grundstück zu belasten heißt zum Beispiel, es als Sicherheit für einen Kredit zu verwenden.'],details:[entry.short,entry.detail]};
  }
  if(/sicher/.test(key)&&/online|internet|webshop/.test(key))return lexEntry(findName('https'),key);
  if(/prokur|handlungsvollmacht/.test(key)&&/darf|durfen|erlaubt|kann|konnen/.test(key)){
    const section=base.find(s=>s.id==='s15');
    const t=section.blocks[7].table;
    const cols=[...(/prokur/.test(key)?[1]:[]),...(/handlungsvollmacht/.test(key)?[2]:[])];
    const i=[null,/ware|einkauf/,/personal|mitarbeiter|vertrag/,/kredit|darlehen/,/gericht|prozess/,/wechsel/,/grundstuck|immobilie|hypothek/,/prokura erteil|auflos/].findIndex(rx=>rx&&rx.test(key));
    if(i>0)return {section,heading:t[i][0],id:'s15b7r'+i+'c0',brief:cols.map(c=>t[0][c]+' – '+t[i][c]),details:['Bei einer Handlungsvollmacht kommt es auf den vereinbarten Aufgabenbereich an.']};
    const field=cols.length===1&&cols[0]===2?'handlungsvollmacht':'grenzen der prokura';
    if(cols.length===1)return lexEntry(findName(field),key);
  }
  const table=tableLookup(question);
  if(table)return table;
  if(/kaufvertrag/.test(key)&&/(?:wie|wodurch).*(?:zustande|entsteht|entstehen|abgeschlossen)/.test(key))return lexEntry(findName('vertragsabschluss'),key);
  if(/kaufvertrag/.test(key)&&/bestandteil|was gehort|was muss .*enthalten/.test(key)&&!/besondere|zusatz|kaufvertrag prufen/.test(key))return lexEntry(findName('gesetzliche bestandteile'),key);
  if(/aktienkurs/.test(key)&&/wovon|abhang|beeinfluss|bestimmt|wie entsteht|wie bildet|faktoren/.test(key))return lexEntry(findName('kurs'),key);
  if(/mangelhaft|mangel\b|gewahrleistung/.test(key)&&/moglichkeiten|behelfe|was kann ich|was darf ich|welche rechte|was tun/.test(key)&&!/verzug|rugepflicht|melden|frist/.test(key)){
    const row=findName('gewahrleistung');
    return {...row,heading:'Mangelhafte Ware',brief:[row.detail],details:[row.short,'Beispiel – Die neue Maschine funktioniert nicht. Du verlangst eine Reparatur oder einen Austausch. Bei einem bloß geringfügigen Mangel kannst du den Vertrag nicht auflösen.']};
  }
  if(/^(?:was regelt|was bedeutet|was ist|wofur steht) (?:das )?(?:fern und auswartsgeschafte gesetz(?: fagg)?|fagg)$/.test(key))return lexEntry(findName('fagg'),key);
  if(/(?:banken|kreditinstitute|eine bank|ein kreditinstitut)\b/.test(key)&&/aufgaben|was machen|was macht|leistungen|bankgeschafte/.test(key)){
    const row=findName('kreditinstitut');
    return {...row,heading:'Aufgaben der Banken',brief:['Banken nehmen Einlagen an, vergeben Kredite, wickeln Zahlungen ab und helfen bei der Geldanlage.'],details:[row.short,'Beispiel – Ein Hotel führt sein Konto bei der Bank und finanziert eine neue Küche mit einem Kredit.']};
  }
  if(/rucktritt|widerruf|zurucktreten/.test(key)){
    if(/hotel|zimmer|beherberg/.test(key)&&/buch|reservier/.test(key))return lexEntry(findName('hotelbuchung'),key);
    if(/b2b|c2c|privatverkauf/.test(key))return lexEntry(findName('fagg'),key);
    if(/ausnahme|kein |personalisiert/.test(key))return lexEntry(findName('ausnahmen vom rucktrittsrecht'),key);
    if(/wie lang|wann|tage|frist/.test(key))return lexEntry(findName('rucktrittsfrist'),key);
  }
  if(/gewahrleistung/.test(key)&&/frist|wie lang|wie viel[e]? jahre/.test(key))return lexEntry(findName('gewahrleistungsfrist'),key);
  if(/einlage/.test(key)&&/bank|kreditinstitut/.test(key))return lexEntry(findName('bankeinlage'),key);
  if(/einlage/.test(key)&&/\bkg\b|kommandit/.test(key))return lexEntry(findName('pflichteinlage'),key);
  if(/unterschied|unterscheid|verglei| vs | und | oder /.test(key)){
    const compare=bare.replace(/\b(aktien|anleihen|investmentfonds|fonds) (?=(?:aktien|anleihen|investmentfonds|fonds)\b)/g,'$1 und ').replace(/^wie unterscheiden sich |^wie unterscheidet sich |^was unterscheidet /,'')
      .replace(/(primar|sekundar|geld|kapital) und (primar|sekundar|geld|kapital)markt/,'$1markt und $2markt')
      .replace(/^(aktiv|passiv|liefer|annahme|zahlung|zahlungs|bezug) und (passiv|aktiv|liefer|annahme|zahlungs|bezug)(geschaft|verzug|preis)/,'$1$3 und $2$3');
    const names=compare.split(/ (?:und|oder|versus|vs|von|mit) /).map(x=>findName(bareQuestion(x)));
    if(names.length>=2&&names.every(Boolean))return lexPair(names);
  }
}
function setupLexicon(){
  const panel=$('lex-list'),filter=$('lex-filter'),box=$('lex-options');
  $('lex-count').textContent=lexRows.length+' Begriffe nachschlagen';
  function draw(){
    const k=lexKey(filter.value);
    box.replaceChildren();
    for(const n of [1,2,3]){
      const matches=lexRows.filter(r=>r.section.n===n&&r.aliases.some(a=>lexKey(a).includes(k)))
        .sort((a,b)=>a.heading.localeCompare(b.heading,'de'));
      if(!matches.length)continue;
      const title=document.createElement('h4');
      title.textContent='Lernteil '+n+' · '+shortTitles[n];
      box.append(title);
      for(const row of matches){
        const button=document.createElement('button');
        button.type='button';
        button.textContent=k?row.aliases.find(a=>lexKey(a).includes(k)):row.heading;
        button.onclick=()=>{
          askQuery.value='Was bedeutet '+button.textContent+'?';
          panel.open=false;
          $('ask-form').requestSubmit();
        };
        box.append(button);
      }
    }
    if(!box.childElementCount)box.textContent='Kein Begriff gefunden. Versuch einen kürzeren Wortteil.';
    box.scrollTop=0;
  }
  filter.oninput=draw;
  filter.onkeydown=e=>{
    if(e.key==='Enter'){e.preventDefault();box.querySelector('button')?.click()}
  };
  panel.ontoggle=()=>{if(panel.open){filter.value='';draw();filter.focus()}};
}
