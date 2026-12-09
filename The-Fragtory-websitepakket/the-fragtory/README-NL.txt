THE FRAGTORY 2.0 — WEBSHOP + PRODUCTBEHEER (CLOUDFLARE PAGES)

Wat zit erin?
- De goedgekeurde v8-vormgeving blijft behouden.
- Producten worden opgehaald via /api/products.
- Adminpagina: /admin.html (afgeschermd met wachtwoord en sessiecookie).
- Verkoopmethode per product: per formaat (Small/Medium/Large) of WYSIWYG (elk exact exemplaar apart).
- Elk formaat/exemplaar heeft eigen prijs, voorraad en foto.
- Winkelmandje en WhatsApp-/e-mailbestelling tonen gekozen formaat of WYSIWYG-exemplaar. De klant kan naam, e-mail, telefoonnummer en een bericht toevoegen.
- Producten en voorraad worden bewaard in Cloudflare D1.
- Foto's kunnen via de adminpagina naar Cloudflare R2 worden geüpload.

BELANGRIJK
Dit pakket is nog niet live gekoppeld aan jouw Cloudflare-account en wijzigt je bestaande website niet. De databank en opslag moeten eerst in Cloudflare worden aangemaakt en gekoppeld. Er wordt niets naar productie gepubliceerd.

EENMALIGE CLOUDFLARE-INSTELLING
1. Maak in Cloudflare een D1-database aan, bijvoorbeeld met de naam fragtory-products.
2. Open de database en voer de SQL uit bestand schema.sql uit.
3. Ga naar Workers & Pages > jouw Pages-project > Settings > Functions > D1 database bindings.
   Voeg binding toe met variabelenaam DB en selecteer de database fragtory-products.
4. Maak een R2-bucket aan, bijvoorbeeld fragtory-product-images.
5. Voeg bij hetzelfde Pages-project onder R2 bucket bindings een binding toe met variabelenaam IMAGES en selecteer die bucket.
6. Voeg onder Settings > Variables and Secrets twee secrets toe:
   - ADMIN_PASSWORD: een sterk, uniek wachtwoord van minstens 12 tekens voor /admin.html. Er is geen tweede geheim nodig.
   Stel deze instellingen in voor de Preview-omgeving én later afzonderlijk voor Production.
7. Deploy deze projectbestanden naar een Cloudflare Pages preview-omgeving om te testen. Pas na controle kan productie worden bijgewerkt.

GEBRUIK
- Open /admin.html en meld aan met ADMIN_PASSWORD.
- Kies New om een product te maken.
- Kies Per size of WYSIWYG.
- Voeg per formaat/exemplaar prijs, voorraad en foto toe. Foto's uploaden kan via de bestandskiezer; daarvoor moet de R2-binding actief zijn.
- Save product. Het product verschijnt in de shop als Visible in shop is aangevinkt.

TECHNISCHE NOTITIES
- De voorbeeldproducten worden alleen lokaal getoond wanneer je de demo rechtstreeks opent of via localhost bekijkt. Op de echte website verschijnen bij een API-storing geen fictieve demo-producten.
- Adminbeheer vereist D1 en ADMIN_PASSWORD. Foto-upload vereist ook R2.
- Bestellen verloopt als aanvraag via WhatsApp of e-mail. E-mailbestellingen openen Gmail met thefragtory@gmail.com als ontvanger en vullen de winkelmand plus klantgegevens in. De naam is verplicht; e-mail, telefoon en bericht zijn optioneel. Op het moment van verzenden wordt de actuele voorraad opnieuw gecontroleerd.
- De winkelmand bewaakt de voorraad en controleert die nogmaals vlak vóór het openen van WhatsApp of Gmail. Dit is nadrukkelijk geen voorraadreservering: twee klanten kunnen bijna gelijktijdig een aanvraag sturen. Pas nadat jij de aanvraag aanvaardt, bevestig je de bestelling en pas je de voorraad handmatig aan in het productbeheer. Er wordt dus nooit automatisch voorraad afgeboekt op basis van een vrijblijvende aanvraag.
- Test de adminlogin en API alleen via HTTPS op Cloudflare Pages; de sessiecookie is Secure.
