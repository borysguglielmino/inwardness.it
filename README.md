# Sito Inwardness A.P.S. — https://inwardness.it

Sito statico (HTML, CSS e un po' di JavaScript) pubblicato con **GitHub Pages** sul dominio
`inwardness.it`. Non c'è un server da tenere acceso né rinnovi mensili: ogni modifica caricata
su GitHub va online da sola in un paio di minuti.

## Struttura

```
index.html        pagina principale con tutte le sezioni
privacy.html      informativa privacy (GDPR)
404.html          pagina "non trovata"
css/style.css     stile (palette della locandina)
js/main.js        menu mobile, anno nel footer, invio del modulo «Diventa socio»
img/              logo, icone delle aree, favicon, immagine per i social (og-image.jpg)
CNAME             dominio del sito per GitHub Pages: NON cancellarlo
robots.txt        indicazioni per i motori di ricerca
sitemap.xml       elenco delle pagine per Google
site.webmanifest  nome e icona quando il sito viene aggiunto alla schermata Home
.nojekyll         dice a GitHub di pubblicare i file così come sono
```

## Vederlo sul PC

```bash
python -m http.server 8000
```

poi aprire http://localhost:8000.

## Modificare il sito

1. Modificare i file (testi in `index.html`, contatti nel footer di `index.html` e nell'informativa).
2. Caricare le modifiche su GitHub (`git add -A`, `git commit -m "..."`, `git push`)
   oppure trascinarle dalla pagina del repository con «Add file → Upload files».
3. Dopo 1-2 minuti il sito è aggiornato. Se si aggiunge una pagina nuova, aggiungerla anche a `sitemap.xml`.

## Modulo «Diventa socio»

Oggi apre il programma di posta del visitatore con la richiesta già compilata, indirizzata a
`inwardness2023@gmail.com`. Per spedirla direttamente dal sito:

1. creare un form gratuito su [formspree.io](https://formspree.io) con l'email dell'associazione;
2. incollare l'indirizzo ottenuto (tipo `https://formspree.io/f/xxxxxxxx`) in `js/main.js`, costante `FORM_ENDPOINT`;
3. aggiungere Formspree tra i fornitori nell'informativa privacy (punti 2, 6 e 7).

## Dominio e Google

- DNS su Aruba: record A e AAAA del dominio verso GitHub Pages, `www` in CNAME verso `<utente>.github.io`.
  Il record MX della posta (`mx.inwardness.it`) non va toccato.
- Google Search Console: proprietà di dominio `inwardness.it` verificata con un record TXT,
  sitemap inviata: `https://inwardness.it/sitemap.xml`.
