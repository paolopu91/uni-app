const telecomSubject='Fondamenti di telecomunicazioni';
const zFile='CenSulTra_Mercatorum.pdf';
LESSONS.push({subject:telecomSubject,file:zFile,title:'Trasformata Z: convergenza e sistemi discreti',text:`PERCHÉ SI USA. La trasformata Z descrive una sequenza a tempo discreto in funzione di una variabile complessa z. È utile per studiare sequenze e sistemi lineari senza sviluppare ogni campione nel tempo. La trasformata bilaterale considera tutti gli indici interi; la monolaterale parte da n = 0 e compare spesso nello studio di sistemi con condizioni iniziali.

DEFINIZIONE BILATERALE
$$X(z) = Σ da n = −∞ a +∞  x[n] z⁻ⁿ$$

Il valore di z è complesso. La serie deve convergere: l’insieme dei valori di z ammessi si chiama regione di convergenza o ROC. Non basta conoscere l’espressione algebrica: la ROC può distinguere sequenze diverse con la stessa espressione. La ROC di una trasformata razionale non include i poli.

ESEMPIO PASSO PER PASSO. Sia x[n] = aⁿ u[n], con u[n] = 1 per n ≥ 0 e zero altrimenti. Sostituendo nella definizione, rimangono soltanto i termini con n ≥ 0:
$$X(z) = Σ da n = 0 a +∞ (a z⁻¹)ⁿ$$

È una serie geometrica, che converge quando |a z⁻¹| < 1. Quindi:
$$X(z) = [[frac:1|1 − a z⁻¹]]     ROC: |z| > |a|$$

Per a = 0,5 il polo è z = 0,5 e la ROC è l’esterno del cerchio di raggio 0,5. Sul cerchio unitario |z| = 1 la serie converge; si può quindi ottenere la trasformata di Fourier della sequenza ponendo z = eʲω. Per a = 2, invece, la ROC |z| > 2 esclude il cerchio unitario: questa valutazione non è valida come somma convergente ordinaria.

PROPRIETÀ E SISTEMI. La linearità consente di trasformare separatamente una combinazione di sequenze. Per la trasformata bilaterale, ritardare x[n] di k campioni moltiplica X(z) per z⁻ᵏ, con opportune attenzioni alla convergenza. Per un sistema lineare tempo-invariante e condizioni iniziali nulle, la convoluzione nel tempo diventa prodotto delle trasformate:
$$Y(z) = H(z) X(z)$$

H(z) è la trasformata della risposta all’impulso. Per un sistema causale razionale la ROC è esterna al polo di modulo maggiore; la stabilità BIBO richiede che la ROC includa il cerchio unitario. Perciò, in questo caso, tutti i poli devono essere strettamente interni al cerchio unitario.

ATTENZIONE. Non confondere polo e zero: un polo annulla il denominatore dopo eventuali semplificazioni; uno zero annulla il numeratore. La dispensa contiene formule come immagini non estratte automaticamente: le espressioni qui sono ricostruite per lo studio e vanno confrontate con il PDF originale.`});
const zq=[
['La trasformata Z bilaterale somma su quali indici?','Tutti gli interi da −∞ a +∞','Solo da 0 a +∞','Solo da −∞ a 0','Solo n = 0','La definizione bilaterale considera tutti gli indici interi.'],
['Che cosa indica la regione di convergenza?','I valori di z per cui la serie converge','I soli zeri del numeratore','La durata in secondi della sequenza','Il numero di campioni sempre pari a 24','La ROC specifica dove la serie della trasformata è convergente.'],
['Per x[n]=0,5ⁿu[n], qual è la ROC?','|z| > 0,5','|z| < 0,5','|z| = 0,5','|z| > 2','La serie geometrica converge per |0,5 z⁻¹|<1.'],
['Per x[n]=2ⁿu[n], il cerchio unitario appartiene alla ROC?','No','Sì, interamente','Solo z=1','Sempre per ogni valore di a','La ROC è |z|>2, quindi esclude |z|=1.'],
['Per un sistema LTI con condizioni iniziali nulle, quale relazione vale?','Y(z)=H(z)X(z)','Y(z)=H(z)+X(z) sempre','Y(z)=X(z)/0','H(z)=0 per definizione','La convoluzione nel tempo diventa prodotto nel dominio Z.'],
['Per un sistema razionale causale BIBO stabile, dove si trovano i poli?','Strettamente dentro il cerchio unitario','Tutti fuori dal cerchio unitario','Tutti sul cerchio unitario','Solo sull’asse reale positivo','La ROC esterna ai poli deve includere |z|=1.'],
['Perché indicare la ROC oltre alla formula algebrica?','Può distinguere sequenze diverse con uguale espressione','Perché la ROC è sempre tutto il piano','Per eliminare tutti i poli','Per definire il nome del file','La stessa espressione può corrispondere a sequenze differenti con ROC differenti.'],
['Un ritardo di k campioni nella trasformata bilaterale comporta','La moltiplicazione per z⁻ᵏ','La somma di k alla sequenza','La moltiplicazione per zero','La sostituzione di z con k sempre','Lo spostamento temporale introduce il fattore z⁻ᵏ.']];
zq.forEach((v,i)=>BANK.push({id:'tlc-z-'+i,subject:telecomSubject,topic:'Trasformata Z',question:v[0],options:v.slice(1,5),correct:0,explanation:v[5],source:zFile}));


{
const chapters = [
 {
  "file": "AnaArmSegPerTemCon_Mercatorum.pdf",
  "title": "Serie di Fourier",
  "body": "Un segnale periodico si scompone in esponenziali complessi a frequenze multiple della fondamentale. Il coefficiente di ordine zero è il valore medio. Per un segnale reale le righe a frequenze opposte sono complesse coniugate. Un coseno di ampiezza A ha quindi due righe di modulo A/2 nella rappresentazione bilatera.",
  "formula": "f₀ = [[frac:1|T₀]]",
  "q": "Un coseno di ampiezza 6 e periodo 2 ms ha due righe. Dove e con quale modulo?",
  "options": [
   "±500 Hz, modulo 3",
   "±500 Hz, modulo 6",
   "±2 Hz, modulo 3",
   "Solo +500 Hz, modulo 6"
  ],
  "why": "Il reciproco di 0,002 s è 500 Hz. La formula di Eulero divide l’ampiezza fra due esponenziali."
 },
 {
  "file": "CalTraFou_Mercatorum.pdf",
  "title": "Trasformate notevoli",
  "body": "Un impulso rettangolare centrato di altezza A e durata T ha area AT. La sua trasformata è una sinc con massimo al centro e zeri spaziati di 1/T. Allungare l’impulso a parità di altezza stringe il lobo principale e aumenta il valore in frequenza zero. Si usa qui sinc(u)=sin(πu)/(πu).",
  "formula": "X(f) = AT sinc(fT)",
  "q": "Un rettangolo dura 4 ms. Qual è la prima frequenza positiva a spettro nullo?",
  "options": [
   "250 Hz",
   "125 Hz",
   "500 Hz",
   "4 kHz"
  ],
  "why": "Il primo zero soddisfa fT=1."
 },
 {
  "file": "CodiciLineaSpettri_Mercatorum.pdf",
  "title": "Codici di linea",
  "body": "La forma d’onda associata a ciascun bit determina componente continua, transizioni disponibili per il sincronismo e banda occupata. Un codice polare NRZ mantiene un livello per tutto il bit. Manchester impone una transizione a metà bit e bilancia le due metà, a costo di commutazioni più frequenti. Una sequenza costante è quindi un buon caso di confronto.",
  "formula": "Tᵦ = [[frac:1|Rᵦ]]",
  "q": "Quale proprietà di Manchester facilita il recupero del clock durante una lunga sequenza di bit uguali?",
  "options": [
   "La transizione a metà bit",
   "La presenza di una continua elevata",
   "Un unico livello per tutto il bit",
   "La riduzione a zero della banda"
  ],
  "why": "Anche se il valore logico si ripete, la forma d’onda presenta una transizione con riferimento temporale noto."
 },
 {
  "file": "ComDig_Mercatorum.pdf",
  "title": "Commutazione digitale",
  "body": "In un commutatore temporale i campioni PCM vengono scritti in memoria in un ordine e letti negli intervalli assegnati alle destinazioni. Un commutatore spaziale seleziona invece percorsi fisici diversi. La combinazione delle due operazioni consente di collegare utenti su linee e intervalli temporali differenti.",
  "formula": "",
  "q": "Un campione entra nello slot 2 e deve uscire nello slot 6 della stessa trama periodica. Quale risorsa consente il cambio di slot?",
  "options": [
   "Memoria con lettura programmata",
   "Amplificatore analogico",
   "Filtro antialias",
   "Modulatore di frequenza"
  ],
  "why": "La memoria conserva il campione fino all’istante di uscita previsto."
 },
 {
  "file": "CondNyq_Mercatorum.pdf",
  "title": "Campionamento e interpolazione",
  "body": "Campionare replica lo spettro a multipli della frequenza di campionamento. Per un segnale passa-basso limitato a B, scegliere una frequenza superiore a 2B separa le repliche. Un filtro ideale può allora isolare la copia centrale. Nel dominio del tempo l’interpolazione ideale somma sinc pesate dai campioni. In pratica il filtro richiede una banda di transizione.",
  "formula": "fₛ > 2B",
  "q": "Un tono di 6 kHz viene campionato a 8 kHz. Quale frequenza positiva si osserva nella prima banda di Nyquist?",
  "options": [
   "2 kHz",
   "3 kHz",
   "6 kHz",
   "14 kHz"
  ],
  "why": "La replica a 6−8=−2 kHz coincide con un tono reale di frequenza 2 kHz."
 },
 {
  "file": "ConTerTeoSeg_Mercatorum.pdf",
  "title": "Energia e potenza dei segnali",
  "body": "Il quadrato del modulo misura il contributo energetico istantaneo normalizzato. L’integrale nel tempo dà l’energia. La potenza media divide l’energia di una finestra per la sua durata e prende il limite per durata crescente. Un impulso finito ha energia finita e potenza media nulla, mentre una sinusoide permanente ha potenza media finita ed energia infinita.",
  "formula": "E = ∫ x(t)² dt  (segnale reale)",
  "q": "Un impulso di ampiezza 3 dura 2 secondi ed è nullo altrove. Qual è l’energia normalizzata?",
  "options": [
   "18",
   "6",
   "9",
   "4,5"
  ],
  "why": "Si integra 3² per due secondi."
 },
 {
  "file": "DisSegRum_Mercatorum.pdf",
  "title": "Rumore e distorsione non lineare",
  "body": "Il rumore additivo si sovrappone al segnale e si caratterizza attraverso potenza e densità spettrale. Una non linearità può generare frequenze assenti all’ingresso. Per esempio il quadrato di un coseno contiene una componente continua e una a frequenza doppia. Restringere la banda riduce la potenza di rumore bianco ricevuta, ma può anche eliminare parte del segnale.",
  "formula": "SNR in dB = 10 log₁₀(Pₛ/Pₙ)",
  "q": "Un amplificatore pilotato da un tono a 1 kHz produce una riga stabile a 2 kHz. Qual è la spiegazione più diretta?",
  "options": [
   "Distorsione armonica",
   "Puro ritardo",
   "Attenuazione costante",
   "Rumore bianco ideale"
  ],
  "why": "La seconda armonica è tipica di una non linearità. Un sistema lineare tempo-invariante non la genera."
 },
 {
  "file": "EffSisSeg_Mercatorum.pdf",
  "title": "Trasmissione senza distorsione",
  "body": "Una replica fedele può essere attenuata e ritardata. Nella banda occupata occorrono modulo costante e fase lineare con la frequenza per realizzare un ritardo puro. Se frequenze diverse subiscono ritardi di gruppo diversi, un impulso si deforma anche se il modulo resta piatto.",
  "formula": "y(t) = K x(t − τ)",
  "q": "Un sistema ha modulo piatto ma ritardo di gruppo variabile nella banda del segnale. Che cosa può accadere?",
  "options": [
   "La forma dell’impulso cambia",
   "Il segnale resta sempre identico",
   "Il sistema genera necessariamente armoniche",
   "La potenza del rumore diventa nulla"
  ],
  "why": "Le componenti spettrali si ricombinano con relazioni di fase diverse."
 },
 {
  "file": "EleAnaSpe_Mercatorum.pdf",
  "title": "Analisi spettrale",
  "body": "Una densità spettrale descrive come energia o potenza si distribuiscono lungo la frequenza. Per ottenere la potenza in una banda si integra la densità su quella banda. Occorre distinguere convenzione monolatera e bilatera. Per segnali reali la potenza delle frequenze negative viene riportata sul lato positivo nella convenzione monolatera.",
  "formula": "P in banda = ∫ S(f) df",
  "q": "Una densità monolatera vale 2 µW/Hz tra 100 e 400 Hz. Quanto contribuisce quella banda?",
  "options": [
   "600 µW",
   "800 µW",
   "300 µW",
   "1200 µW"
  ],
  "why": "La larghezza è 300 Hz. Il prodotto per la densità dà 600 µW senza raddoppiare."
 },
 {
  "file": "FonTlc_Mercatorum.pdf",
  "title": "Dalla telegrafia alla radio",
  "body": "Il telegrafo ottico usa segnali visivi convenuti e richiede visibilità tra stazioni. Il telegrafo elettrico rappresenta i caratteri con sequenze temporali. Il telefono converte invece le variazioni di pressione acustica in un segnale elettrico variabile e le ricostruisce al ricevitore. La radio introduce la propagazione elettromagnetica senza un collegamento fisico continuo fra le stazioni.",
  "formula": "",
  "q": "Quale passaggio distingue il telefono analogico dal telegrafo Morse?",
  "options": [
   "Rappresentare direttamente le variazioni della voce",
   "Trasmettere solo caratteri con impulsi brevi e lunghi",
   "Ripetere segnali visivi tra torri",
   "Riservare una frequenza a ogni lettera"
  ],
  "why": "Il trasduttore del telefono conserva l’andamento temporale della voce."
 },
 {
  "file": "GenSegSisTel_Mercatorum.pdf",
  "title": "Catena di comunicazione",
  "body": "La sorgente produce informazione, il trasmettitore la rappresenta con un segnale adatto al mezzo e il ricevitore stima il messaggio. Attenuazione, distorsione e rumore hanno effetti diversi. Un guadagno può compensare una perdita di ampiezza, ma applicato a segnale e rumore insieme lascia invariato il loro rapporto ideale.",
  "formula": "",
  "q": "Un amplificatore ideale moltiplica per due sia la tensione del segnale sia quella del rumore. Come cambia il rapporto tra le potenze?",
  "options": [
   "Resta invariato",
   "Raddoppia",
   "Quadruplica",
   "Si dimezza"
  ],
  "why": "Entrambe le potenze si moltiplicano per quattro a parità di impedenza."
 },
 {
  "file": "InterferenzaIntersimbolica_Mercatorum.pdf",
  "title": "Interferenza intersimbolica",
  "body": "Ogni simbolo trasmesso genera un impulso che attraversa trasmettitore, canale e ricevitore. Al decisore si sommano le code degli impulsi adiacenti. Il criterio di Nyquist per ISI nulla richiede che la risposta complessiva si annulli agli istanti di decisione degli altri simboli. Gli impulsi possono quindi sovrapporsi tra gli istanti di campionamento.",
  "formula": "p(kT) = 0 per k intero diverso da 0",
  "q": "Due impulsi si sovrappongono fra gli istanti di decisione. È inevitabile avere ISI nei campioni?",
  "options": [
   "No, se i contributi degli altri simboli sono nulli agli istanti di decisione",
   "Sì, per qualunque forma d’onda",
   "No, purché il canale sia rumoroso",
   "Sì, tranne quando il bit rate è nullo"
  ],
  "why": "Il criterio vincola i campioni della risposta complessiva."
 },
 {
  "file": "IntFenAle_Mercatorum.pdf",
  "title": "Fenomeni aleatori",
  "body": "Un processo aleatorio è una famiglia di segnali. Fissando il risultato dell’esperimento si ottiene una realizzazione temporale, fissando l’istante si ottiene una variabile aleatoria. La media d’insieme pesa le realizzazioni secondo la loro probabilità. Sostituire questa media con una media temporale richiede ipotesi di ergodicità per la grandezza osservata.",
  "formula": "",
  "q": "Si estrae una tensione casuale una volta e la si mantiene costante per tutta la prova. La media temporale di una prova cosa misura?",
  "options": [
   "Il valore estratto in quella prova",
   "La media di tutte le prove per definizione",
   "La varianza dell’insieme",
   "L’autocorrelazione nulla"
  ],
  "why": "Una singola traccia costante conserva il valore estratto. Ripetendo l’esperimento si osserva la distribuzione."
 },
 {
  "file": "IntTra_Mercatorum.pdf",
  "title": "Rete di trasporto",
  "body": "La rete di trasporto aggrega flussi tributari su collegamenti condivisi. Nella multiplazione temporale sincrona ciascun tributario dispone di posizioni periodiche in trama. Il ricevitore usa l’allineamento di trama per separarle. La capacità lorda deve includere anche l’informazione di servizio.",
  "formula": "R utile totale = N R tributario",
  "q": "Sedici tributari da 64 kbit/s condividono un flusso. Qual è la capacità utile minima senza overhead?",
  "options": [
   "1,024 Mbit/s",
   "64 kbit/s",
   "4,096 Mbit/s",
   "128 kbit/s"
  ],
  "why": "Il trasporto deve sostenere contemporaneamente 16×64 kbit/s."
 },
 {
  "file": "ModAna_Mercatorum.pdf",
  "title": "Modulazione analogica",
  "body": "Una portante sinusoidale permette di traslare l’informazione intorno a una frequenza assegnata. Nella modulazione di ampiezza varia l’inviluppo, nella modulazione di frequenza varia la frequenza istantanea. Il prodotto tra un tono modulante e la portante genera due componenti laterali. La AM convenzionale presenta anche la portante.",
  "formula": "f laterali = f꜀ ± fₘ",
  "q": "Portante a 100 kHz e tono modulante a 3 kHz in AM. Dove cadono le bande laterali del tono?",
  "options": [
   "97 e 103 kHz",
   "3 e 100 kHz",
   "100 e 200 kHz",
   "93 e 107 kHz"
  ],
  "why": "Somma e differenza delle frequenze derivano dal prodotto delle sinusoidi."
 },
 {
  "file": "ModDig_Mercatorum.pdf",
  "title": "Modulazione digitale",
  "body": "Ogni simbolo seleziona un punto della costellazione. ASK distingue ampiezze, PSK fasi e QAM combinazioni di componenti in fase e quadratura. Con M simboli equiprobabili e codifica binaria a lunghezza fissa, se M è una potenza di due ogni simbolo porta log₂M bit. A parità di energia media costellazioni più fitte possono richiedere maggiore precisione al ricevitore.",
  "formula": "Rᵦ = Rₛ log₂ M",
  "q": "Una 16-QAM opera a 2 Mbaud senza ridondanza. Quanto vale il bit rate?",
  "options": [
   "8 Mbit/s",
   "32 Mbit/s",
   "4 Mbit/s",
   "2 Mbit/s"
  ],
  "why": "Servono 4 bit per scegliere tra 16 punti. Si moltiplicano 4 bit/simbolo per 2 milioni di simboli al secondo."
 },
 {
  "file": "ProDat_Mercatorum.pdf",
  "title": "Stratificazione dei protocolli",
  "body": "Un protocollo definisce struttura dei messaggi, regole di scambio e reazioni agli eventi. L’incapsulamento aggiunge informazioni di controllo per il livello destinatario. Numerazione, controllo degli errori e conferme risolvono problemi distinti. Una conferma persa può portare alla ritrasmissione di un dato che era già arrivato.",
  "formula": "",
  "q": "Quale informazione permette di riconoscere una ritrasmissione duplicata dopo la perdita di una conferma?",
  "options": [
   "Il numero di sequenza",
   "La sola lunghezza del cavo",
   "La potenza del trasmettitore",
   "La sola frequenza di clock"
  ],
  "why": "Una copia corretta può avere controllo di errore valido come l’originale. La sequenza ne identifica la posizione."
 },
 {
  "file": "PropTras_Mercatorum.pdf",
  "title": "Proprietà della trasformata di Fourier",
  "body": "La linearità permette di scomporre ingressi complessi. Un ritardo temporale moltiplica la trasformata per un fattore di fase di modulo uno. Una compressione nel tempo allarga lo spettro. Moltiplicare per un esponenziale complesso trasla lo spettro in frequenza. Queste operazioni agiscono su aspetti diversi della trasformata.",
  "formula": "x(t−τ) ↔ X(f) exp(−j2πfτ)",
  "q": "Ritardando un impulso senza modificarne l’ampiezza, quale grandezza rimane identica?",
  "options": [
   "Il modulo dello spettro",
   "La fase a ogni frequenza",
   "Il tempo del massimo",
   "Il centro temporale dell’impulso"
  ],
  "why": "Il fattore esponenziale del ritardo ha modulo unitario."
 },
 {
  "file": "ProSerFou_Mercatorum.pdf",
  "title": "Sintesi di segnali periodici",
  "body": "Per ricostruire un segnale si sommano armoniche pesate dai coefficienti della serie. La simmetria semplifica il calcolo. Con origine scelta nel centro di simmetria un segnale reale pari ha coefficienti sinusoidali nulli. Troncare la serie limita la banda e arrotonda le transizioni. Presso un salto la serie, nelle condizioni ordinarie, converge alla media dei limiti laterali.",
  "formula": "x al salto = [[frac:x⁻ + x⁺|2]]",
  "q": "Una forma d’onda periodica passa bruscamente da −2 a 4. A quale valore converge la sua serie nel punto del salto?",
  "options": [
   "1",
   "2",
   "4",
   "−2"
  ],
  "why": "La semisomma vale (−2+4)/2=1."
 },
 {
  "file": "ProVarAle_Mercatorum.pdf",
  "title": "Probabilità e variabili aleatorie",
  "body": "La distribuzione associa probabilità agli eventi. Il valore atteso è una media pesata e la varianza misura dispersione attorno a tale media. Indipendenza implica che la probabilità dell’intersezione è il prodotto delle probabilità, mentre incompatibilità implica intersezione vuota. Due eventi incompatibili di probabilità positiva sono quindi dipendenti.",
  "formula": "Var(X) = E[X²] − E[X]²",
  "q": "Un simbolo vale +2 o −2 con uguale probabilità. Quanto vale la varianza?",
  "options": [
   "4",
   "2",
   "0",
   "8"
  ],
  "why": "La media è zero e il quadrato vale sempre quattro."
 },
 {
  "file": "PulCodMod_Mercatorum.pdf",
  "title": "PCM",
  "body": "Una catena PCM campiona, quantizza e codifica. La frequenza di campionamento controlla la separazione delle repliche spettrali. Il numero di bit controlla invece il numero dei livelli di quantizzazione. Aumentare di un bit raddoppia i livelli a parità di intervallo e aumenta il bit rate di un bit per campione.",
  "formula": "Rᵦ = fₛ b",
  "q": "Un canale vocale usa 8000 campioni al secondo e 8 bit per campione. Quanto richiede senza overhead?",
  "options": [
   "64 kbit/s",
   "8 kbit/s",
   "128 kbit/s",
   "1 kbit/s"
  ],
  "why": "Ogni secondo contiene 8000 parole da otto bit."
 },
 {
  "file": "RetDig_Mercatorum.pdf",
  "title": "Reti digitali",
  "body": "Una rete a circuito riserva risorse alla connessione. In una rete a pacchetto la condivisione statistica consente di usare la capacità disponibile al momento, ma introduce code quando più flussi richiedono la stessa uscita. Il ritardo include elaborazione, attesa, serializzazione e propagazione.",
  "formula": "t serializzazione = [[frac:L bit|R bit/s]]",
  "q": "Quanto tempo serve per immettere 1500 byte su un collegamento a 10 Mbit/s?",
  "options": [
   "1,2 ms",
   "0,15 ms",
   "12 ms",
   "1,2 µs"
  ],
  "why": "1500×8 bit divisi per dieci milioni di bit al secondo."
 },
 {
  "file": "RetLANWAN_Mercatorum.pdf",
  "title": "LAN, MAN e WAN",
  "body": "Le reti locali collegano dispositivi su distanze limitate, le reti metropolitane aggregano sedi in una città e le WAN collegano reti anche molto distanti. Nelle LAN Ethernet commutate lo switch apprende le associazioni fra indirizzi MAC sorgente e porte. Un router inoltra invece datagrammi fra reti IP in base alla destinazione.",
  "formula": "",
  "q": "Uno switch Ethernet riceve una trama valida da un nuovo host. Quale associazione apprende normalmente?",
  "options": [
   "MAC sorgente e porta di ingresso",
   "MAC destinazione e porta di ingresso",
   "Indirizzo IP remoto e distanza geografica",
   "Numero di porta TCP e fibra"
  ],
  "why": "La sorgente della trama identifica l’host raggiungibile attraverso la porta che l’ha ricevuta."
 },
 {
  "file": "RetLocDis_Mercatorum.pdf",
  "title": "Reti locali e a lunga distanza",
  "body": "Su collegamenti lunghi la propagazione può dominare il tempo richiesto per inviare un piccolo pacchetto. Il prodotto banda-ritardo indica quanti bit possono essere contemporaneamente in volo. Nei protocolli con conferma una finestra troppo piccola lascia inutilizzata una parte della capacità durante l’attesa.",
  "formula": "Bit in volo = R τ",
  "q": "Un collegamento a 100 Mbit/s ha ritardo di sola andata di 10 ms. Quanti bit possono essere in volo in una direzione?",
  "options": [
   "1 Mbit",
   "10 Mbit",
   "100 kbit",
   "1 kbit"
  ],
  "why": "Si moltiplicano 100 milioni di bit/s per 0,01 s."
 },
 {
  "file": "Segnalazione_Mercatorum.pdf",
  "title": "Segnalazione telefonica",
  "body": "Stabilire una chiamata richiede identificazione della destinazione, verifica delle risorse, instradamento e rilascio. La segnalazione associata al canale lega i messaggi di controllo a un circuito, quella a canale comune permette a un solo canale di controllo di servire numerosi circuiti. Si distingue così il percorso della voce da quello del controllo.",
  "formula": "",
  "q": "Un messaggio di controllo identifica quale fra molti circuiti liberare. Quale architettura rende naturale questo meccanismo?",
  "options": [
   "Segnalazione a canale comune",
   "Campionamento uniforme",
   "Multiplex a divisione di lunghezza d’onda senza controllo",
   "Codifica di linea NRZ"
  ],
  "why": "Un canale condiviso porta messaggi riferiti esplicitamente a circuiti diversi."
 },
 {
  "file": "SegPas_Mercatorum.pdf",
  "title": "Segnali passabanda",
  "body": "Un segnale reale concentrato intorno a una portante presenta una copia spettrale speculare alle frequenze negative. L’inviluppo complesso rappresenta in banda base ampiezza e fase. Le componenti I e Q pesano due portanti in quadratura e permettono di ricostruire la forma d’onda reale.",
  "formula": "s(t) = I(t) cos(2πf꜀t) − Q(t) sin(2πf꜀t)",
  "q": "Se la componente Q è nulla e I è costante positiva, che cosa si trasmette?",
  "options": [
   "Una cosinusoide alla portante",
   "Un impulso isolato",
   "Un rumore bianco",
   "Un tono a frequenza doppia"
  ],
  "why": "La ricostruzione si riduce al termine I cos(2πf꜀t)."
 },
 {
  "file": "SisLinMon_Mercatorum.pdf",
  "title": "Sistemi LTI continui",
  "body": "Linearità significa sovrapposizione degli effetti e invarianza temporale significa che ritardare l’ingresso ritarda nello stesso modo l’uscita. Insieme rendono sufficiente la risposta all’impulso h per determinare la risposta a ogni ingresso mediante convoluzione. La causalità richiede h(t)=0 per t negativo.",
  "formula": "y(t) = ∫ x(τ) h(t−τ) dτ",
  "q": "Se h(t)=δ(t−2) e il tempo è in secondi, qual è l’uscita?",
  "options": [
   "x(t−2)",
   "x(t+2)",
   "2x(t)",
   "La derivata di x(t)"
  ],
  "why": "La convoluzione con un impulso traslato effettua un ritardo della stessa durata."
 },
 {
  "file": "SisLinTem_Mercatorum.pdf",
  "title": "Filtri continui",
  "body": "Un filtro seleziona componenti in frequenza mediante la funzione di trasferimento. Per un passa-basso RC del primo ordine il modulo cala gradualmente. Alla frequenza di taglio il modulo vale 1/√2 rispetto al guadagno in continua, quindi la potenza relativa si dimezza a parità di impedenza.",
  "formula": "f꜀ = [[frac:1|2πRC]]",
  "q": "Raddoppiando C in un passa-basso RC e lasciando R costante, il taglio come cambia?",
  "options": [
   "Si dimezza",
   "Raddoppia",
   "Quadruplica",
   "Resta uguale"
  ],
  "why": "Il taglio è inversamente proporzionale alla costante di tempo."
 },
 {
  "file": "SisLinTem_Mercatorum (1).pdf",
  "title": "Filtri discreti",
  "body": "Un filtro a tempo discreto usa campioni e ritardi interi. Per un sistema FIR ogni uscita è una somma pesata di un numero finito di ingressi. Una media su due campioni attenua le variazioni rapide perché campioni consecutivi di segno opposto si cancellano. La somma dei coefficienti determina il guadagno in continua.",
  "formula": "y[n] = ½ (x[n] + x[n−1])",
  "q": "In regime permanente una media mobile di due campioni riceve +1,−1,+1,−1. Quale uscita produce?",
  "options": [
   "Zero a ogni campione",
   "La stessa sequenza",
   "Sempre +1",
   "Sempre −1"
  ],
  "why": "Ogni finestra contiene una coppia di valori opposti."
 },
 {
  "file": "SisRadCel_Mercatorum.pdf",
  "title": "Sistemi cellulari",
  "body": "La copertura è suddivisa in celle servite da stazioni radio base. Riutilizzare risorse in celle sufficientemente separate aumenta la capacità territoriale. La distanza di riuso e il controllo della potenza influenzano l’interferenza. Durante il moto l’handover trasferisce la connessione verso una cella più adatta.",
  "formula": "",
  "q": "Un utente in chiamata lascia la copertura della prima cella ed entra nella seconda. Quale procedura mantiene il servizio?",
  "options": [
   "Handover",
   "Quantizzazione",
   "Interleaving",
   "Demultiplazione PCM"
  ],
  "why": "Il collegamento radio viene trasferito mentre la comunicazione è in corso."
 },
 {
  "file": "TelDig_Mercatorum.pdf",
  "title": "Televisione digitale",
  "body": "Il video genera molti campioni correlati nello spazio e nel tempo. La codifica di sorgente sfrutta queste correlazioni per comprimere il flusso. La codifica di canale aggiunge ridondanza controllata per proteggere i dati durante la trasmissione. Il multiplex combina programmi e dati ausiliari entro una capacità complessiva.",
  "formula": "",
  "q": "A parità di bit rate del canale fisico, si aumenta la ridondanza per correggere errori. Cosa accade alla capacità utile disponibile per i programmi?",
  "options": [
   "Diminuisce",
   "Aumenta sempre",
   "Resta sempre invariata",
   "Diventa indipendente dalla codifica"
  ],
  "why": "Più bit della capacità lorda vengono destinati alla protezione."
 },
 {
  "file": "TemConTem_Mercatorum (1).pdf",
  "title": "Informazione e capacità",
  "body": "L’informazione di un evento raro è maggiore di quella di un evento frequente. L’entropia è la media dell’informazione per simbolo. Per un canale ideale limitato in banda con rumore gaussiano bianco additivo, la capacità cresce linearmente con la banda a SNR fissato e logaritmicamente con il rapporto segnale-rumore a banda fissata.",
  "formula": "C = B log₂(1 + S/N)",
  "q": "Con banda 1 MHz e rapporto di potenze lineare S/N=7, quale capacità dà Shannon?",
  "options": [
   "3 Mbit/s",
   "7 Mbit/s",
   "8 Mbit/s",
   "1 Mbit/s"
  ],
  "why": "log₂(8)=3. Usare un SNR espresso in dB dentro il logaritmo produrrebbe un risultato errato."
 },
 {
  "file": "TemConTem_Mercatorum.pdf",
  "title": "Dal continuo al discreto",
  "body": "Il campionamento discretizza il tempo, la quantizzazione discretizza l’ampiezza e la codifica associa una parola binaria a ogni livello. Il rumore di quantizzazione diminuisce usando più livelli entro lo stesso intervallo. Se l’ingresso supera il fondo scala si verifica sovraccarico e il limite di mezzo passo all’errore cessa di valere.",
  "formula": "Δ = [[frac:ampiezza intervallo|2ᵇ]]",
  "q": "Un quantizzatore uniforme copre 4 V con 8 bit e 256 intervalli uguali. Quanto misura un passo?",
  "options": [
   "15,625 mV",
   "31,25 mV",
   "0,5 V",
   "4 mV"
  ],
  "why": "Si divide 4 V per 256."
 },
 {
  "file": "TeoFonTra_Mercatorum.pdf",
  "title": "Proprietà della DFT",
  "body": "La DFT tratta gli indici modulo N. Moltiplicare due DFT e antitrasformare produce quindi convoluzione circolare. Per ricavare con questo metodo la convoluzione lineare di due sequenze finite si aggiungono zeri fino ad almeno L+M−1 punti. In caso contrario la coda si sovrappone ai primi campioni.",
  "formula": "N ≥ L + M − 1",
  "q": "Due sequenze hanno lunghezza 5 e 4. Qual è il minimo numero di punti per ottenere la convoluzione lineare con il prodotto delle DFT?",
  "options": [
   "8",
   "9",
   "5",
   "20"
  ],
  "why": "La convoluzione lineare ha 5+4−1=8 campioni."
 },
 {
  "file": "TraDat_Mercatorum.pdf",
  "title": "Trasmissione dati",
  "body": "Una comunicazione asincrona può delimitare ogni carattere con bit di start e stop. In trasmissione sincrona il ricevitore mantiene il riferimento temporale e possono essere inviate trame più lunghe. Il bit rate lordo conta anche i bit di servizio, mentre quello utile considera soltanto i dati dell’utente.",
  "formula": "R utile = R lordo × bit utili / bit trasmessi",
  "q": "A 9600 bit/s ogni carattere contiene 8 bit utili, uno di start e uno di stop. Quanti caratteri al secondo si trasmettono?",
  "options": [
   "960",
   "1200",
   "768",
   "96"
  ],
  "why": "Servono dieci intervalli di bit per ogni carattere."
 },
 {
  "file": "TraDatCan_Mercatorum.pdf",
  "title": "Dati su canale analogico e digitale",
  "body": "Il modem associa i bit a simboli trasportabili dal canale disponibile e li stima in ricezione. Il baud misura simboli al secondo, il bit/s misura bit al secondo. Aumentare i bit per simbolo consente velocità utili maggiori a parità di ritmo simbolico ma rende più esigente la distinzione tra simboli in presenza di rumore.",
  "formula": "bit per simbolo = log₂ M",
  "q": "Un modem trasmette 9600 bit/s a 2400 baud, senza ridondanza. Quanti simboli distinti richiede?",
  "options": [
   "16",
   "4",
   "8",
   "32"
  ],
  "why": "Il rapporto è 4 bit/simbolo. Quattro bit distinguono 16 possibilità."
 },
 {
  "file": "TraFibOtt_Mercatorum.pdf",
  "title": "Fibra ottica",
  "body": "La guida confina la luce grazie alla struttura di nucleo e mantello. L’attenuazione riduce la potenza ricevuta e si somma in dB lungo il percorso. La dispersione allarga gli impulsi e può causare interferenza fra simboli anche quando la potenza ricevuta è sufficiente. Un bilancio di potenza e un bilancio di dispersione rispondono quindi a domande diverse.",
  "formula": "Perdita in dB = α L + perdite concentrate",
  "q": "Una tratta di 40 km attenua 0,25 dB/km e introduce altri 2 dB ai connettori. Qual è la perdita complessiva?",
  "options": [
   "12 dB",
   "10 dB",
   "8 dB",
   "42 dB"
  ],
  "why": "La fibra introduce 10 dB, ai quali si sommano 2 dB."
 },
 {
  "file": "TraFou_Mercatorum.pdf",
  "title": "Trasformata continua",
  "body": "Per segnali aperiodici la rappresentazione in frequenza è in generale continua. La trasformata pesa gli esponenziali complessi necessari per la sintesi. Il valore in frequenza zero coincide con l’integrale temporale del segnale se questo esiste. Non coincide in generale con il valore del segnale all’istante zero.",
  "formula": "X(0) = ∫ x(t) dt",
  "q": "Un impulso vale +1 per 2 ms e poi −1 per altri 2 ms, nullo altrove. Quanto vale X(0)?",
  "options": [
   "Zero",
   "1",
   "2 ms",
   "4 ms"
  ],
  "why": "Le aree firmate delle due porzioni si cancellano."
 },
 {
  "file": "TraFouOpe_Mercatorum.pdf",
  "title": "Prodotto e convoluzione",
  "body": "La convoluzione nel tempo diventa prodotto in frequenza. Questo consente di studiare una cascata LTI moltiplicando le risposte in frequenza. Il prodotto nel tempo diventa invece convoluzione degli spettri. È il motivo per cui una finestra temporale finita può allargare lo spettro osservato.",
  "formula": "H totale(f) = H₁(f) H₂(f)",
  "q": "Due filtri in cascata hanno moduli rispettivamente 0,5 e 0,2 a 1 kHz. Qual è il modulo totale a quella frequenza?",
  "options": [
   "0,1",
   "0,7",
   "2,5",
   "0,3"
  ],
  "why": "In cascata i guadagni lineari si moltiplicano."
 },
 {
  "file": "TraRad_Mercatorum.pdf",
  "title": "Collegamenti radio",
  "body": "La potenza si distribuisce nello spazio durante la propagazione. Nel modello di spazio libero a frequenza, guadagni e potenza trasmessa fissati la potenza ricevuta decresce con il quadrato della distanza. Ostacoli e cammini multipli possono introdurre perdite o fluttuazioni ulteriori.",
  "formula": "Pᵣ ∝ [[frac:1|d²]]",
  "q": "Raddoppiando la distanza in spazio libero, quale variazione di potenza ricevuta si attende?",
  "options": [
   "Circa −6 dB",
   "Circa −3 dB",
   "Circa +6 dB",
   "0 dB"
  ],
  "why": "Il rapporto è 1/4, il cui logaritmo in dB vale circa −6."
 },
 {
  "file": "TraSat_Mercatorum.pdf",
  "title": "Collegamenti satellitari",
  "body": "Un collegamento via satellite comprende tratta di salita e di discesa. Il ritardo di propagazione dipende dalla lunghezza totale del percorso. Un satellite geostazionario appare fermo rispetto alla superficie e semplifica il puntamento di antenne fisse, ma la sua quota elevata pesa sul ritardo e sul bilancio di potenza.",
  "formula": "τ = [[frac:d totale|c]]",
  "q": "Un percorso terra-satellite-terra misura complessivamente 72 000 km. Quanto impiega il segnale a 300 000 km/s?",
  "options": [
   "240 ms",
   "120 ms",
   "480 ms",
   "24 ms"
  ],
  "why": "Il percorso totale include già salita e discesa. Il rapporto vale 0,24 s."
 },
 {
  "file": "TraSegEle_Mercatorum.pdf",
  "title": "Linee di trasmissione",
  "body": "Quando i tempi di propagazione lungo un conduttore diventano significativi, tensione e corrente dipendono dalla posizione. Un carico differente dall’impedenza caratteristica provoca una riflessione. Per un carico resistivo uguale all’impedenza caratteristica il coefficiente di riflessione è nullo e l’onda incidente viene assorbita dal carico.",
  "formula": "Γ = [[frac:Zᴸ − Z₀|Zᴸ + Z₀]]",
  "q": "Una linea da 50 Ω termina su un carico resistivo da 100 Ω. Qual è il coefficiente di riflessione di tensione?",
  "options": [
   "+1/3",
   "−1/3",
   "+1/2",
   "0"
  ],
  "why": "Il numeratore vale 50 Ω e il denominatore 150 Ω."
 },
 {
  "file": "TrasfDisc_Mercatorum.pdf",
  "title": "Trasformata discreta di Fourier",
  "body": "La DFT rappresenta N campioni con N coefficienti complessi. Con frequenza di campionamento fissata la spaziatura tra le frequenze analizzate vale fₛ/N. Una sinusoide centrata su un bin si rappresenta senza dispersione sugli altri bin per finestra rettangolare e osservazione coerente. Riempire con zeri infittisce la griglia, ma non aggiunge osservazioni del segnale.",
  "formula": "Δf = [[frac:fₛ|N]]",
  "q": "Con 1024 campioni a 8192 Hz quale frequenza corrisponde al bin k=10?",
  "options": [
   "80 Hz",
   "8 Hz",
   "800 Hz",
   "102,4 Hz"
  ],
  "why": "Ogni bin dista 8 Hz dal successivo, quindi il decimo corrisponde a 80 Hz."
 },
 {
  "file": "TrasfFour_Mercatorum.pdf",
  "title": "Fourier per sequenze discrete",
  "body": "Una sequenza discreta può avere una trasformata continua nella variabile frequenza. La periodicità della trasformata dipende dal fatto che aggiungere 2π alla pulsazione lascia invariato ogni esponenziale campionato a un indice intero. Per sequenze assolutamente sommabili la serie converge. Questa periodicità riguarda lo spettro anche quando la sequenza temporale è aperiodica.",
  "formula": "X(ω + 2π) = X(ω)",
  "q": "Qual è il periodo della DTFT esprimendo la frequenza in rad/campione?",
  "options": [
   "2π",
   "La lunghezza N di una finestra",
   "Il periodo temporale della sequenza per forza",
   "1 Hz"
  ],
  "why": "Per n intero exp(−j2πn)=1 in ciascun termine della somma."
 }
];
for (const chapter of chapters) {
  const {file,title,body,formula,q,options,why} = chapter;
  const text = body + (formula ? "\n\n$$" + formula + "$$" : "") + "\n\nEsempio svolto\n" + q + "\n" + options[0] + ". " + why;
  LESSONS.push({subject:telecomSubject,file,title,text});
  BANK.push({id:"tlc-"+file,subject:telecomSubject,topic:title,question:q,options,correct:0,explanation:why,source:file});
}
}

{
  const exercises = [["Perché il coefficiente di ordine zero di una sinusoide pura è nullo?","Le aree positiva e negativa in un periodo si compensano","La frequenza fondamentale è nulla","L’energia di ogni semiperiodo è nulla","I coefficienti negativi sono assenti","Il valore medio si ricava integrando il segnale con segno su un periodo. L’energia usa invece il quadrato del modulo."],["Se si dimezza la durata del rettangolo mantenendo costante la sua area, come cambia il primo zero?","Si allontana da zero di un fattore due","Si avvicina di un fattore due","Resta fermo","Diventa il valore medio","La posizione dello zero dipende dalla durata. L’area fissa conserva X(0) e modifica l’altezza dell’impulso."],["Quale sequenza mette maggiormente in difficoltà il recupero del clock da un segnale NRZ polare ideale?","Molti bit uguali consecutivi","Bit alternati continuamente","Coppie 01 regolari","Un preambolo alternato","Durante una lunga sequenza costante mancano fronti utili per correggere la temporizzazione."],["Uno slot di un circuito sincrono resta vuoto durante una pausa. Quale conseguenza ha una prenotazione fissa?","La capacità riservata può restare inutilizzata","Lo slot passa automaticamente al primo altro utente","La frequenza di trama raddoppia","Il circuito diventa una rete a pacchetto","La posizione ricorrente è una risorsa assegnata indipendentemente dal contenuto."],["Dopo che due repliche spettrali si sono sovrapposte, un passa-basso ideale può separarle in generale?","No, contributi diversi occupano le stesse frequenze","Sì, aumentando il guadagno","Sì, dimezzando la frequenza del filtro","Sì, purché il quantizzatore abbia molti bit","L’aliasing perde informazione al campionamento. Il filtro antialias opera prima del campionatore."],["Un segnale periodico non nullo di potenza media positiva e durata infinita possiede","Energia infinita","Energia finita uguale alla potenza","Potenza nulla","Energia nulla per simmetria","Ogni periodo aggiunge la stessa quantità positiva di energia. Il valore medio del segnale può anche essere zero."],["Un rumore bianco ha densità costante nella banda di ricezione. Dimezzando tale banda e mantenendo tutto il segnale, come varia SNR?","Raddoppia","Si dimezza","Resta uguale","Quadruplica","La potenza del rumore è l’area sotto la densità. Dimezzando la larghezza si dimezza il denominatore."],["Un sistema introduce solo un ritardo di 2 ms. Qual è lo scarto di fase non ridotto modulo 2π a 100 Hz?","−0,4π rad","−0,2π rad","+0,4π rad","−4π rad","Un ritardo introduce fase −2πfτ. Il segno indica che la forma d’onda arriva più tardi."],["Un picco spettrale si restringe con area immutata. Che cosa resta invariato nella banda che lo contiene interamente?","La potenza associata","L’altezza massima necessariamente","La larghezza a metà altezza","La densità in ogni singola frequenza","La potenza dipende dall’integrale della densità."],["Quale caratteristica del telegrafo ottico condiziona la disposizione delle stazioni?","La visibilità reciproca","La presenza di una coppia in rame continua","La frequenza di campionamento vocale","Il diametro del nucleo ottico","Un ostacolo impedisce di osservare il segnale della stazione precedente."],["Quale passaggio trasforma direttamente una grandezza acustica in un segnale elettrico?","Il trasduttore di ingresso","Il multiplatore","Il decisore binario","Il filtro ricostruttore","Prima di trattare elettronicamente la voce occorre rappresentare la pressione con una tensione o una corrente."],["Una risposta impulsiva ha zeri perfetti ai multipli non nulli di T. Si campiona con errore temporale. Quale effetto può comparire?","ISI nei campioni","Aumento garantito di capacità","Eliminazione del rumore","Perfetta cancellazione di ogni interferenza","Spostare il campionamento significa misurare le code lontano dai loro zeri."],["Quale caratteristica riguarda la correlazione temporale di un processo stazionario in senso lato?","Dipende dal ritardo tra gli istanti","Dipende soltanto dal primo istante assoluto","Deve essere nulla per ogni ritardo","Coincide sempre con la media","La traslazione simultanea degli istanti lascia immutata l’autocorrelazione."],["Una trama assegna 24 slot utili su 25, tutti di uguale durata. Qual è l’efficienza utile?","96%","24%","25%","104%","Si divide il numero degli slot di dati per il totale. Lo slot di servizio occupa il restante 4%."],["In AM convenzionale, perché la sovramodulazione crea un problema a un rivelatore di inviluppo?","L’inviluppo perde la corrispondenza univoca con il messaggio","La portante sparisce sempre del tutto","La frequenza modulante diventa zero","Le bande laterali cessano di esistere","Quando il fattore di ampiezza cambia segno, il rivelatore segue il suo valore assoluto."],["A parità di 12 Mbit/s senza codifica, quale ritmo simbolico richiede QPSK?","6 Mbaud","12 Mbaud","3 Mbaud","24 Mbaud","Le quattro fasi rappresentano due bit per simbolo."],["Un controllo di ridondanza segnala una trama errata. Quale operazione permette il recupero in uno schema ARQ?","Richiedere o attendere la ritrasmissione","Trattare ogni trama errata come valida","Cambiare la velocità di propagazione","Dimezzare sempre il numero di sequenza","Il controllo rileva l’errore e il protocollo gestisce un ulteriore invio."],["Se x(t) diventa x(2t), come cambia la larghezza dello spettro?","Raddoppia","Si dimezza","Resta uguale","Si annulla","La compressione temporale produce X(f/2)/2. Il fattore di ampiezza non va confuso con la dilatazione dell’asse."],["Quale termine è assente nella serie trigonometrica di un segnale reale pari su un intervallo simmetrico?","Ogni termine sinusoidale","Ogni termine cosinusoidale","La fondamentale sempre","La componente continua sempre","Il prodotto fra funzione pari e seno dispari ha integrale nullo sull’intervallo simmetrico."],["Due eventi indipendenti hanno probabilità 0,3 e 0,4. Quanto vale la probabilità della loro intersezione?","0,12","0,70","0,58","0","Si moltiplicano le probabilità. La somma riguarda un’altra operazione tra eventi."],["Si passa da PCM a 8 bit a PCM a 10 bit per campione a parità di fondo scala. Come cambia il passo uniforme?","Diventa un quarto","Si dimezza","Raddoppia","Diventa un ottavo","Due bit in più quadruplicano il numero degli intervalli."],["Su una tratta fissa si raddoppia il bit rate mantenendo pacchetti di uguale lunghezza. Quale ritardo si dimezza?","Serializzazione","Propagazione","Elaborazione per definizione","Attesa in coda sempre","Per trasmettere tutti i bit serve L/R, mentre il tempo di volo dipende dalla distanza."],["Quale dispositivo inoltra normalmente tra due sottoreti IP distinte?","Router","Ripetitore","Hub fisico","Solo il terminatore di linea","L’inoltro fra sottoreti richiede una decisione sulla destinazione al livello rete."],["Una finestra permette solo 1000 bit in attesa di conferma e il round trip dura 0,1 s. Qual è il limite ideale dovuto alla finestra?","10 kbit/s","100 kbit/s","1 kbit/s","100 Mbit/s","Prima di riusare i 1000 bit di finestra si deve attendere la conferma. Il limite è finestra/RTT."],["Quale fase della telefonata libera le risorse assegnate al circuito?","Rilascio","Codifica vocale","Quantizzazione","Equalizzazione del canale","Il controllo di chiamata associa la terminazione al rilascio del percorso impegnato."],["Le componenti I e Q costanti valgono rispettivamente 3 e 4. Qual è il modulo dell’inviluppo complesso?","5","7","1","25","Il modulo di 3+j4 è la radice di 9+16."],["Con h(t)=2δ(t) quale operazione subisce l’ingresso?","Moltiplicazione per 2","Ritardo di 2 s","Derivazione","Integrazione","L’impulso non traslato è l’identità della convoluzione. Il coefficiente introduce il guadagno."],["Un filtro RC passa-basso ha costante di tempo 1 ms. Il taglio è circa","159 Hz","1 kHz","6,28 kHz","1 Hz","Il reciproco di 2π per un millisecondo vale circa 159 Hz. La pulsazione è invece 1000 rad/s."],["Una media mobile su due campioni riceve da tempo x[n]=3 costante. Quanto vale l’uscita?","3","6","1,5","0","La somma dei coefficienti 1/2+1/2 è uno e determina il guadagno in continua."],["Celle vicine riutilizzano la stessa frequenza a distanza minore. Quale grandezza può peggiorare?","Il rapporto segnale/interferenza","La velocità della luce","La lunghezza fisica dell’antenna già installata","La risoluzione del quantizzatore per definizione","Un trasmettitore cocanale più vicino può fornire più potenza interferente."],["Un encoder video sfrutta la somiglianza tra fotogrammi successivi. Quale ridondanza sta riducendo?","Temporale","Della codifica di canale","Del segnale di clock","Delle sole portanti radio","La previsione da fotogrammi adiacenti permette di trasmettere differenze e dati di movimento."],["Qual è l’entropia di una sorgente binaria equiprobabile senza memoria?","1 bit per simbolo","2 bit per simbolo","0 bit per simbolo","0,5 bit per simbolo","I due messaggi possibili hanno ciascuno informazione −log₂(1/2)=1."],["Un convertitore raggiunge il massimo codice mentre la tensione cresce oltre il fondo scala. Qual è l’errore dominante?","Sovraccarico","Solo errore di mezzo passo","Alias temporale necessariamente","Ritardo di propagazione","Il codice saturo rappresenta lo stesso livello anche per tensioni esterne all’intervallo."],["Nel prodotto di due DFT senza padding sufficiente dove torna la coda della convoluzione lineare?","Sui primi campioni modulo N","Solo sui bin di frequenza negativi","Viene sempre moltiplicata per zero","Si inserisce automaticamente in un nuovo blocco","La convoluzione calcolata dalla DFT è periodica sugli indici."],["Otto bit di dati e due di servizio per carattere. Qual è l’efficienza rispetto al bit rate lordo?","80%","125%","20%","100%","Otto bit utili occupano dieci intervalli totali."],["A parità di ritmo simbolico, passando da 4 a 16 simboli quante volte cresce il bit rate lordo senza ridondanza?","Due volte","Quattro volte","Otto volte","Resta uguale","Il numero di bit per simbolo passa da due a quattro."],["Due impulsi ottici si allargano e si sovrappongono pur con buona potenza al ricevitore. Quale effetto spiega il problema?","Dispersione","Sola attenuazione uniforme","Variazione del costo della fibra","Riflessione nulla al connettore","L’allargamento temporale può compromettere il riconoscimento del simbolo successivo."],["Una forma d’onda reale ha trasformata X(f). Come è legato X(−f) a X(f)?","È il complesso coniugato","È sempre l’opposto","È sempre nullo","È sempre reale positivo","La realtà del segnale nel tempo implica simmetria hermitiana in frequenza."],["Osservare un segnale moltiplicandolo per una finestra rettangolare equivale in frequenza a","Convolvere con lo spettro della finestra","Moltiplicare per lo stesso rettangolo in frequenza","Ritardare ogni frequenza di un secondo","Eliminare tutte le frequenze laterali","La dualità prodotto-convoluzione spiega l’allargamento dovuto alla finestra."],["A frequenza fissa e distanza tripla, come cambia la potenza ricevuta nel modello di spazio libero?","Diventa 1/9","Diventa 1/3","Diventa tripla","Diventa 1/27","La dipendenza è inversamente quadratica."],["Con un ritardo di andata di 240 ms, quale contributo minimo dà la propagazione a domanda e risposta sulla stessa tratta simmetrica?","480 ms","240 ms","120 ms","960 ms","La risposta percorre la tratta una seconda volta."],["Una linea è terminata su un carico identico alla sua impedenza caratteristica. Quanto vale Γ?","0","1","−1","0,5","La differenza al numeratore si annulla e manca l’onda riflessa al carico."],["A parità di durata effettiva dei dati, lo zero padding della DFT migliora soprattutto","Il campionamento grafico dello spettro","La durata dell’osservazione fisica","Il numero di misure indipendenti","La banda antialias dell’acquisizione","I campioni aggiunti sono zeri e non contengono nuova informazione sul segnale."],["Due pulsazioni discrete π/2 e 5π/2 generano lo stesso esponenziale complesso per ogni indice intero?","Sì, differiscono di 2π","No, una ha ampiezza cinque volte maggiore","Solo per indici negativi","Solo per sequenze finite","Il fattore exp(j2πn) vale sempre uno."]];
  const files = ["AnaArmSegPerTemCon_Mercatorum.pdf","CalTraFou_Mercatorum.pdf","CodiciLineaSpettri_Mercatorum.pdf","ComDig_Mercatorum.pdf","CondNyq_Mercatorum.pdf","ConTerTeoSeg_Mercatorum.pdf","DisSegRum_Mercatorum.pdf","EffSisSeg_Mercatorum.pdf","EleAnaSpe_Mercatorum.pdf","FonTlc_Mercatorum.pdf","GenSegSisTel_Mercatorum.pdf","InterferenzaIntersimbolica_Mercatorum.pdf","IntFenAle_Mercatorum.pdf","IntTra_Mercatorum.pdf","ModAna_Mercatorum.pdf","ModDig_Mercatorum.pdf","ProDat_Mercatorum.pdf","PropTras_Mercatorum.pdf","ProSerFou_Mercatorum.pdf","ProVarAle_Mercatorum.pdf","PulCodMod_Mercatorum.pdf","RetDig_Mercatorum.pdf","RetLANWAN_Mercatorum.pdf","RetLocDis_Mercatorum.pdf","Segnalazione_Mercatorum.pdf","SegPas_Mercatorum.pdf","SisLinMon_Mercatorum.pdf","SisLinTem_Mercatorum.pdf","SisLinTem_Mercatorum (1).pdf","SisRadCel_Mercatorum.pdf","TelDig_Mercatorum.pdf","TemConTem_Mercatorum (1).pdf","TemConTem_Mercatorum.pdf","TeoFonTra_Mercatorum.pdf","TraDat_Mercatorum.pdf","TraDatCan_Mercatorum.pdf","TraFibOtt_Mercatorum.pdf","TraFou_Mercatorum.pdf","TraFouOpe_Mercatorum.pdf","TraRad_Mercatorum.pdf","TraSat_Mercatorum.pdf","TraSegEle_Mercatorum.pdf","TrasfDisc_Mercatorum.pdf","TrasfFour_Mercatorum.pdf"];
  exercises.forEach(([question,a,b,c,d,explanation], index) => {
    const source = files[index];
    const lesson = LESSONS.find(item => item.subject === telecomSubject && item.file === source);
    lesson.text += "\n\nDomanda di approfondimento\n"+question+"\n"+a+". "+explanation;
    BANK.push({id:"tlc-caso-"+index,subject:telecomSubject,topic:lesson.title,source,question,options:[a,b,c,d],correct:0,explanation});
  });
}
