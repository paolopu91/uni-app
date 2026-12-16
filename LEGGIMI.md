# Simulatore di studio

## Aprire l'app

Apri index.html per fare i quiz già disponibili. Per elaborare i PDF è necessario eseguire il servizio locale come descritto sotto. L'app prevede 14 materie; solo Ricerca operativa contiene una banca iniziale di 145 domande e schede sintetiche, che non copre tutto il programma.

## Riassunti e quiz dai PDF

Servono Python 3 e una chiave OpenAI API con accesso al modello e fatturazione attiva. Le chiamate API possono avere un costo distinto da un eventuale abbonamento ChatGPT. I PDF sono inviati a OpenAI quando confermi la generazione; non vengono caricati su GitHub. Evita documenti riservati e verifica i termini applicabili. La chiave resta nel processo Python e non va inserita nel sito né caricata su GitHub.

1. Apri PowerShell nella cartella dell'app.
2. Imposta la chiave solo nella sessione corrente: `$env:OPENAI_API_KEY = 'LA_TUA_CHIAVE'` (non incollarla in file o repository).
3. Avvia il servizio: `python server.py`.
4. Apri http://127.0.0.1:8765 oppure la pagina pubblicata su GitHub Pages dallo stesso computer.
5. Seleziona la materia, seleziona uno o pi? PDF (massimo 15 MB ciascuno), premi il pulsante di generazione e conferma l'invio. Lascia aperta la pagina: i file vengono elaborati uno alla volta. I risultati vengono salvati dopo ciascun PDF; se uno fallisce, riprova selezionando solo i file indicati.

Ogni PDF produce un riassunto e fino a 12 domande; puoi selezionare pi? PDF insieme per ampliare la banca. Per avviare una prova servono almeno 24 quesiti per materia. I PDF sono inviati interamente e potrebbero avere costi elevati se lunghi. Il servizio usa il modello gpt-4.1-mini, configurabile tramite la variabile OPENAI_MODEL. Se un PDF supera limiti di contesto o servizio, suddividilo. Le pagine immagine vengono inviate al modello come parte del PDF. Controlla riassunti, formule, risposte e riferimenti: possono contenere errori. La funzione necessita di connessione a Internet e del servizio locale acceso; non funziona autonomamente su altri dispositivi senza tale servizio.

I risultati, le domande generate e i riassunti sono salvati nel browser usato, non vengono sincronizzati e si perdono se i dati del browser vengono cancellati. Il PDF originale non viene conservato dall'app. L'importazione JSON è disponibile come alternativa. I dati in `file://`, localhost e GitHub Pages appartengono ad archivi separati.

## GitHub Pages

Pubblica nella radice index.html, style.css, questions.js, notes.js e app.js. Il servizio server.py deve comunque essere scaricato e avviato sul proprio computer: GitHub Pages ospita solo file statici. Nelle impostazioni del repository apri Pages, seleziona Deploy from a branch, branch main e cartella / (root), quindi salva. Non pubblicare PDF universitari, chiavi o materiali riservati.
