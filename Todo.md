# Tongue News: cosa fare

## Fase 0: setup
- [x] Progetto creato con Vite
- [x] Cartelle `js` e `css`, pagina HTML di base
- [x] Repository Git collegato a GitHub

## Fase 1: i dati
- [x] Chiamata a `newstories` e lista di ID
- [x] Primi 10 ID (`getPage`)
- [x] Dettaglio di una singola notizia (`getStoryDetail`)
- [x] Dettaglio di tutte e 10 (`Promise.all`)
- [ ] Spostare le chiamate in `js/api.js`

## Fase 2: la pagina
- [ ] Mostrare i titoli
- [ ] Link e data (la data va convertita)
- [ ] Gestire le notizie senza link

## Fase 3: "Load more"
- [ ] Ricordare a che punto sono
- [ ] Il bottone aggiunge i 10 successivi
- [ ] Messaggio d'errore se una chiamata fallisce

## Fase 4: test
- [ ] Test con Vitest (data, pagina)

## Fase 5: aspetto
- [ ] Riquadri, colori in variabili CSS, font
- [ ] Controllo su telefono

## Fase 6: consegna
- [ ] README con link online
- [ ] Deploy su Netlify
- [ ] PDF di presentazione con link al repository