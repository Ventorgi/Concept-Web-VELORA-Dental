# VELORA Dental

Proiect de portofoliu VENTORGI. Paginile sunt statice și au `noindex, follow`. Identitatea clinicii, echipa și tarifele sunt ilustrative. Contactul folosește un număr mascat și un domeniu .example.

## Editare și testare

Modifică datele și șabloanele în `build-site.cjs`, apoi rulează `node build-site.cjs` pentru regenerarea celor cinci pagini. Stilurile de bază sunt în `assets/css/style.css`, iar ajustările responsive în `assets/css/refinements.css`. Păstrează căile relative pentru GitHub Pages.

Formularul folosește validarea HTML și feedback local. Nu are destinatar. JavaScript oprește trimiterea, iar metoda HTML dialog împiedică navigarea și transmiterea câmpurilor inclusiv fără JavaScript.

Motion Mini este inclus local, cu Web Animations API ca rezervă. Efectele de intrare sunt limitate la grupuri de conținut. Deplasarea la derulare se aplică numai fotografiei panoramice pe desktop. [Videoclipul din Hero](https://www.pexels.com/video/video-of-a-dental-clinic-room-6070803/) folosește `assets/videos/hero-stable-a.mp4` și posterul `assets/images/hero-stable-a.jpg`. La cel mult 960 px, cu mișcare redusă sau economisire de date, se afișează posterul. Filmul din pagina clinicii pornește la cerere.

Pentru regresii locale rulează cu Node.js fișierele `verify.cjs`, `interaction-check.cjs`, `media-check.cjs`, `motion-check.cjs` și `http-check.cjs`. Pentru verificarea vizuală pornește un server static din rădăcina proiectului și testează în browser.

## Starea materialelor media

Materialele sunt acum descărcate și integrate: 16 fotografii stock WebP, trei portrete originale generate cu ImageGen, două videoclipuri MP4 720p și două postere oficiale JPEG. Portretele nu reprezintă medici reali. Toate sunt locale; nu există hotlinkuri. Ilustrațiile SVG inițiale rămân în folder ca resurse neutilizate.

Manrope și Cormorant Garamond sunt locale în WOFF2, cu subset latin-ext și licențe OFL. `assets/css/fonts.css` este încărcat înainte de stilurile site-ului. Generatorul preferă WebP, apoi JPEG, apoi SVG și citește dimensiunile imaginilor. `Download-Photos.ps1` poate recupera fotografiile absente din selecția documentată în `assets/photos.json`; omite fișierele existente. Nu este necesar pentru vizitarea site-ului.
