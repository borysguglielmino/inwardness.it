// ====== CONFIGURAZIONE INVIO MODULO ======
// Email dell'associazione che riceve le richieste di tesseramento.
const DEST_EMAIL = 'inwardness2023@gmail.com';
// Lascia vuoto per aprire il programma di posta del visitatore con la mail precompilata (mailto).
// Per l'invio diretto dal sito, inserisci l'endpoint di un servizio come Formspree
// (es. 'https://formspree.io/f/xxxxxxxx'): la mail arriva a DEST_EMAIL con lo stesso oggetto.
const FORM_ENDPOINT = '';

// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// Anno corrente nel footer
const anno = document.getElementById('anno');
if (anno) anno.textContent = new Date().getFullYear();

// Modulo di richiesta tesseramento
const form = document.getElementById('modulo-tesseramento');
if (form) {
  const esito = document.getElementById('form-esito');
  const mostra = (testo, tipo) => {
    if (!esito) return;
    esito.textContent = testo;
    esito.className = 'form-notice ' + (tipo || '');
    esito.hidden = false;
  };

  const pulisci = (v) => (v || '').toString().trim();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const d = Object.fromEntries(new FormData(form).entries());
    const nome = pulisci(d.nome), cognome = pulisci(d.cognome);
    const subject = `Richiesta di tesseramento per ${nome} ${cognome}`;
    const righe = [
      `Nome: ${nome}`,
      `Cognome: ${cognome}`,
      `Email: ${pulisci(d.email)}`,
      `Telefono: ${pulisci(d.telefono) || '-'}`,
      `Area di interesse: ${pulisci(d.area) || '-'}`,
      `Messaggio: ${pulisci(d.messaggio) || '-'}`,
      '',
      'Informativa privacy letta: sì',
      'Richiesta inviata dal sito web di Inwardness A.P.S.'
    ];
    const body = righe.join('\n');

    if (FORM_ENDPOINT) {
      // Invio diretto tramite servizio esterno (Formspree o compatibile)
      const bottone = form.querySelector('button[type="submit"]');
      bottone.disabled = true;
      try {
        const r = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...d, nome, cognome, _subject: subject, subject, _replyto: pulisci(d.email), messaggio_completo: body })
        });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        form.reset();
        mostra('Richiesta inviata. Ti ricontatteremo al più presto per completare il tesseramento.', 'ok');
      } catch (err) {
        mostra(`Invio non riuscito. Scrivi a ${DEST_EMAIL} indicando come oggetto "${subject}".`, 'errore');
      } finally {
        bottone.disabled = false;
      }
      return;
    }

    // Senza servizio: apre il programma di posta del visitatore con la mail già compilata
    const href = `mailto:${DEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.dataset.lastMailto = href;
    const a = document.createElement('a');
    a.href = href;
    a.hidden = true;
    document.body.appendChild(a);
    a.click();
    a.remove();
    mostra(`Si sta aprendo il tuo programma di posta con la richiesta già compilata: controlla e premi Invia. Se non si apre, scrivi a ${DEST_EMAIL} con oggetto "${subject}".`, 'ok');
  });
}
