const reteFinali=[
['algrtm','HMAC e CMAC',`HMAC è un codice di autenticazione ottenuto combinando una funzione hash con una chiave condivisa: H((K′ ⊕ opad) || H((K′ ⊕ ipad) || m)). K′ è la chiave preparata alla dimensione del blocco dell’hash; ipad e opad separano i due passaggi. Mittente e destinatario ricalcolano il tag con la stessa chiave. HMAC protegge integrità e autenticità rispetto a chi non conosce la chiave, ma non cifra il messaggio.\n\nCMAC costruisce invece un MAC a partire da un cifrario a blocchi; usa sottochiavi e un trattamento specifico dell’ultimo blocco. Esempio: chi riceve un ordine controlla il tag prima di accettarlo; se il testo cambia senza ricalcolare un tag valido, la verifica fallisce. Chi possiede la chiave condivisa può generare tag: un MAC non attribuisce da solo la paternità esclusiva come una firma digitale.`,[['Quale ingrediente segreto usa HMAC?','Una chiave condivisa','La sola lunghezza del messaggio','Un numero sempre pubblico','Il certificato del browser','La chiave permette di distinguere chi può produrre il tag.'],['CMAC si basa principalmente su','Un cifrario a blocchi','Una tabella DNS','Un indirizzo MAC di rete','Una password pubblicata','CMAC costruisce un MAC a partire da un cifrario a blocchi.'],['HMAC cifra automaticamente il messaggio?','No','Sì, sempre','Solo per messaggi brevi','Solo con IPv6','Autenticazione e riservatezza sono funzioni distinte.']]],
['algSHA','SHA-512',`SHA-512 è una funzione hash della famiglia SHA-2: trasforma un messaggio di lunghezza arbitraria in un digest di 512 bit. Non usa di per sé una chiave e non è cifratura reversibile. Un hash crittografico mira a rendere difficili preimmagine, seconda preimmagine e collisione; una collisione esiste necessariamente perché gli input possibili sono più dei digest.\n\nIl messaggio viene completato con padding e indicazione della lunghezza, poi elaborato in blocchi da 1024 bit. Ogni blocco modifica uno stato interno attraverso una sequenza di 80 round con operazioni su parole da 64 bit, rotazioni, funzioni booleane e costanti. Esempio: modificare una lettera di un file produce normalmente un digest molto diverso; confrontare un hash protegge da modifiche solo se il valore atteso proviene da una fonte attendibile.`,[['Quanto misura il digest SHA-512?','512 bit','128 bit','1024 byte','64 bit','Il nome indica la dimensione in bit del digest.'],['SHA-512 è una cifratura reversibile?','No','Sì, con la chiave pubblica','Sì, se il file è breve','Sì, con la password del browser','Una funzione hash non è progettata per essere decifrata.'],['Quanti bit ha un blocco di input SHA-512?','1024','512','128','56','SHA-512 elabora blocchi da 1024 bit.']]],
['AutenticazMessaggi','Autenticazione dei messaggi',`L’autenticazione di un messaggio mira a verificare provenienza e integrità; può richiedere anche protezione dalla ripetizione. Un avversario può alterare dati, impersonare il mittente o ritrasmettere un messaggio valido. Numeri di sequenza, nonce e controlli temporali possono contribuire alla freschezza, se gestiti correttamente.\n\nUn MAC è un tag calcolato con chiave condivisa; una funzione hash senza chiave produce un’impronta, ma chi modifica il testo può ricalcolarla. La firma digitale usa una chiave privata e consente verifica con la pubblica. Esempio: un bonifico con MAC valido ma senza verifica di freschezza può essere ritrasmesso: il MAC da solo non impedisce il replay.`,[['Perché un hash senza chiave non basta ad autenticare un messaggio?','Un attaccante può modificare testo e hash','Perché non produce alcun valore','Perché usa sempre RSA','Perché protegge solo la disponibilità','Senza segreto o firma l’impronta può essere ricalcolata.'],['Quale misura aiuta contro il replay?','Verificare nonce o numeri di sequenza','Rimuovere il controllo delle chiavi','Usare sempre lo stesso messaggio','Pubblicare la chiave segreta','La freschezza richiede controlli sul riutilizzo.'],['Quale proprietà non è automaticamente fornita da un MAC?','Riservatezza','Verifica dell’integrità','Autenticazione con chiave condivisa','Rilevazione di alterazioni senza chiave','Un MAC non cifra il contenuto.']]],
['Blockledgdis','Ledger distribuito e transazioni',`Un ledger è un registro delle transazioni; in un sistema distribuito più nodi conservano e verificano copie secondo regole condivise. In Bitcoin le transazioni spendono uscite precedenti e generano nuove uscite; le firme dimostrano l’autorizzazione richiesta dalla regola di spesa. I nodi verificano validità e consistenza prima di accettarle.\n\nIl mining seleziona transazioni e cerca un blocco che soddisfi la proof-of-work; la rete controlla il risultato e la storia condivisa viene aggiornata secondo le regole del protocollo. Le conferme successive aumentano il costo di riscrivere la storia, ma la definitività non è istantanea e assoluta. Esempio: spendere la stessa uscita due volte crea un conflitto che le regole di validazione devono risolvere.`,[['Che cos’è un ledger distribuito?','Un registro condiviso e verificato da più nodi','Una chiave privata pubblicata','Un antivirus locale','Un sistema di cifratura RSA','Più partecipanti conservano e verificano lo stato del registro.'],['Una firma su una transazione serve soprattutto a','Dimostrare l’autorizzazione richiesta per spenderla','Garantire che il prezzo salga','Cifrare automaticamente tutta la blockchain','Eliminare il bisogno di validazione','La firma è verificata rispetto alle regole di spesa.'],['Le conferme in Bitcoin','Rendono più costosa una riscrittura della storia','Garantiscono immediatamente irreversibilità assoluta','Eliminano ogni rischio operativo','Sostituiscono le firme','Le conferme successive rafforzano la stabilità probabilistica.']]],
['Blockproof','Blockchain e proof-of-work',`Una blockchain collega blocchi tramite riferimenti crittografici: ogni blocco include un riferimento all’hash del precedente. Cambiare un vecchio blocco altera il suo hash e rende incoerenti i riferimenti successivi; un attaccante dovrebbe ricostruire la catena e competere con il resto della rete secondo le regole di consenso.\n\nNella proof-of-work i miner cercano un valore che faccia rispettare all’hash del blocco un obiettivo di difficoltà. Trovare una soluzione richiede in media molti tentativi, mentre verificarla è relativamente semplice. Esempio: con un bersaglio più restrittivo una frazione minore di hash possibili è accettabile, quindi servono più tentativi attesi. La sicurezza dipende anche dalla distribuzione della potenza e dalle regole della rete.`,[['Cosa collega un blocco al precedente?','Un riferimento al suo hash','La password del singolo utente','Il nome del browser','Il MAC address del computer','Il riferimento crittografico lega la sequenza dei blocchi.'],['Nella proof-of-work trovare una soluzione è normalmente','Costoso rispetto alla verifica','Impossibile da verificare','Garantito al primo tentativo','Equivalente a firmare un PDF','Molti tentativi possono essere necessari; il controllo è semplice.'],['Un obiettivo più restrittivo comporta mediamente','Più tentativi','Sempre un tentativo','Zero lavoro','Nessuna variazione','Una quota minore di risultati soddisfa il vincolo.']]],
['CifraturaBlocchi','Cifratura a blocchi e Feistel',`Un cifrario a blocchi con chiave fissa realizza una trasformazione reversibile su blocchi di dimensione fissata. Sicurezza e prestazioni dipendono da chiave, numero di round e struttura. Confusione e diffusione rendono più complessa la relazione tra chiave, testo in chiaro e testo cifrato.\n\nUna rete di Feistel divide lo stato in due metà. In un round tipico Lᵢ=Rᵢ₋₁ e Rᵢ=Lᵢ₋₁ ⊕ F(Rᵢ₋₁,Kᵢ). La decifratura usa la stessa struttura con sottochiavi in ordine inverso; F non deve essere invertibile perché XOR permette di recuperare la metà precedente. DES è un esempio storico di struttura Feistel. Esempio: conoscendo Lᵢ e Rᵢ si ricava Lᵢ₋₁=Rᵢ ⊕ F(Lᵢ,Kᵢ).`,[['In una rete Feistel la funzione F deve essere invertibile?','No','Sì, sempre','Solo per RSA','Solo con chiavi pubbliche','La struttura si inverte mediante XOR e sottochiavi in ordine inverso.'],['Che cosa si inverte nella decifratura Feistel?','L’ordine delle sottochiavi','La lunghezza del file','Il nome dell’algoritmo','Il valore di tutte le porte IP','Le sottochiavi vengono applicate in ordine inverso.'],['Che cosa significa diffusione?','Le variazioni dell’input si propagano nell’output','Pubblicare la chiave segreta','Eliminare ogni round','Trasmettere senza rete','La diffusione distribuisce l’influenza dei bit in ingresso.']]],
['CifraturaDES','DES e struttura a round',`DES è un cifrario simmetrico a blocchi con blocco da 64 bit e chiave effettiva da 56 bit; gli ulteriori bit della rappresentazione della chiave sono usati come bit di parità. Applica una permutazione iniziale, 16 round Feistel e una permutazione finale. Ogni round usa una sottochiave derivata dalla chiave principale.\n\nLa funzione di round espande la metà destra, combina il risultato con la sottochiave tramite XOR, applica S-box e una permutazione. L’effetto valanga indica che una piccola modifica dell’input tende a cambiare molti bit dell’output. DES è storicamente importante ma la chiave da 56 bit è troppo corta contro ricerca esaustiva moderna. Esempio: provare tutte le chiavi richiede al massimo 2⁵⁶ tentativi, non 2⁶⁴ chiavi effettive.`,[['Quanti bit di chiave effettiva usa DES?','56','64','128','256','Otto dei 64 bit rappresentati sono bit di parità.'],['Quanti round Feistel usa DES?','16','10','12','80','La struttura DES prevede 16 round.'],['Perché DES non è più adeguato come scelta moderna?','La chiave effettiva è troppo corta','Il blocco è di 1024 bit','Non usa chiavi','È una funzione hash','La ricerca esaustiva su 56 bit è oggi praticabile.']]],
['CifraturaMultipla','Cifratura multipla: 2DES e 3DES',`La cifratura multipla applica più volte un cifrario con chiavi diverse. 2DES cifra con K₁ e poi con K₂: C=E(K₂,E(K₁,P)). Non fornisce però l’intera sicurezza attesa da una ricerca ingenua su due chiavi: un attacco meet-in-the-middle confronta risultati intermedi E(K₁,P) e D(K₂,C), scambiando memoria e calcolo. Ulteriori coppie testo in chiaro/cifrato eliminano candidati errati.\n\n3DES applica tre operazioni, spesso nella forma EDE: E(K₃,D(K₂,E(K₁,P))). L’uso di cifratura-decifratura-cifratura permette compatibilità con DES in configurazioni particolari. 3DES è rilevante storicamente ma è lento e usa blocchi da 64 bit; non è la scelta moderna per nuovi sistemi.`,[['Quale attacco riduce il vantaggio teorico di 2DES?','Meet-in-the-middle','SQL injection','Phishing','Attacco al DNS locale','L’attacco confronta i valori intermedi delle due operazioni.'],['Che cosa rappresenta EDE in 3DES?','Cifratura, decifratura, cifratura','Tre funzioni hash','Solo tre decifrature','Tre password di accesso','E e D indicano le operazioni del cifrario.'],['Perché un attacco meet-in-the-middle richiede memoria?','Per conservare e confrontare valori intermedi','Per stampare i certificati','Per aumentare il blocco a 128 bit','Per eliminare la chiave','Il confronto tra valori intermedi comporta un compromesso memoria-tempo.']]],
['codmac','MAC, hash e attacco del compleanno',`Un codice MAC associa messaggio e tag mediante una chiave segreta condivisa. La verifica ricalcola il tag; se coincide, e il sistema è progettato correttamente, ciò fornisce integrità e autenticazione rispetto a chi non possiede la chiave. Una funzione hash non richiede necessariamente una chiave ed è usata per ottenere un’impronta a lunghezza fissa.\n\nUna collisione è una coppia di messaggi diversi con lo stesso digest. Per un hash ideale di n bit, il fenomeno del compleanno porta a una complessità di ricerca di collisioni dell’ordine di 2^(n/2), non 2^n. Esempio: per un digest ideale da 128 bit si considerano circa 2⁶⁴ valutazioni per una collisione generica; trovare la preimmagine di un digest specificato è un problema diverso.`,[['Quanto costa approssimativamente trovare una collisione generica in un hash ideale a 128 bit?','2^64 valutazioni','2^128 valutazioni sempre','128 valutazioni','64 bit di memoria senza calcoli','L’effetto compleanno porta a circa 2^(n/2).'],['Che cos’è una collisione?','Due messaggi diversi con lo stesso digest','Due chiavi uguali','Un messaggio senza rete','Una firma non verificata','Input diversi producono il medesimo hash.'],['Un MAC si distingue da un semplice hash perché','Usa una chiave segreta','È sempre lungo 64 bit','Non elabora messaggi','È una porta di rete','La chiave rende il tag verificabile dalle parti autorizzate.']]],
['ComAnoDeWeb','Tor, servizi onion e deep web',`Tor mira a ridurre la correlazione tra origine e destinazione attraverso un circuito di relay e cifratura a strati. In una connessione tipica il nodo di ingresso conosce l’indirizzo del client ma non dovrebbe conoscere la destinazione finale; il nodo di uscita raggiunge il servizio ordinario ma non dovrebbe conoscere direttamente l’origine. La sicurezza dipende dal modello di minaccia e dalla corretta configurazione.\n\nI servizi onion permettono a client e servizio di comunicare attraverso la rete Tor senza un normale nodo di uscita verso il web pubblico. Deep web indica contenuti non indicizzati dai comuni motori di ricerca; non è sinonimo di attività illegale né coincide interamente con i servizi onion. Esempio: una casella di posta privata è generalmente deep web perché richiede autenticazione. Tor non elimina il rischio di accessi con account personali o di correlazione del traffico.`,[['Il deep web coincide necessariamente con attività illegali?','No','Sì, per definizione','Sì, se usa HTTPS','Solo se è un PDF','Indica contenuti non indicizzati, anche leciti.'],['A cosa serve la cifratura a strati in Tor?','A proteggere le informazioni dei diversi passaggi del circuito','A pubblicare la chiave privata','A sostituire ogni autenticazione','A garantire anonimato assoluto','Ogni relay tratta il proprio livello di informazione.'],['Un servizio onion','È raggiunto tramite la rete Tor senza un normale nodo di uscita web','È sempre indicizzato dai motori comuni','È necessariamente illegale','Elimina ogni rischio del client','I servizi onion usano un meccanismo dedicato nella rete Tor.']]],
['Comuncrowmix','Anonimato, Crowds e Mix',`Le comunicazioni anonime cercano di limitare il collegamento tra un messaggio e il suo mittente. Occorre distinguere contenuto, identità e metadati: cifrare il contenuto non nasconde automaticamente chi comunica, quando e con quale frequenza. L’anonimato dipende dall’insieme di utenti tra cui il mittente può essere confuso e dalle capacità dell’avversario.\n\nCrowds inoltra richieste attraverso membri del gruppo scelti secondo il protocollo, rendendo meno immediato identificare il richiedente originario. Un Mix riceve messaggi, li trasforma e li riordina o ritarda prima dell’inoltro, ostacolando l’associazione diretta ingresso-uscita. Esempio: se un Mix inoltra diversi messaggi in ordine diverso, osservare solo l’ordine non basta a collegare con certezza ciascun mittente al destinatario.`,[['Quale informazione può restare esposta anche se il contenuto è cifrato?','I metadati della comunicazione','La chiave privata necessariamente','Ogni password del destinatario','Il testo in chiaro per definizione','Tempi e relazioni di traffico possono restare osservabili.'],['Un Mix può ostacolare la correlazione','Ritardando e riordinando messaggi','Pubblicando l’identità dei mittenti','Rimuovendo ogni crittografia','Eliminando i destinatari','Il mescolamento rende meno diretta l’associazione ingresso-uscita.'],['Crowds utilizza','Inoltro attraverso membri del gruppo','Solo un singolo server sempre identificabile come origine','Una chiave DES obbligatoria','Una blockchain per ogni pacchetto','La richiesta può attraversare più membri del gruppo.']]],
['CrittoAsimm','Crittografia asimmetrica',`La crittografia asimmetrica usa coppie di chiavi matematicamente correlate: una pubblica e una privata. Nel caso della riservatezza il mittente cifra per il destinatario con la sua chiave pubblica; il destinatario usa la privata. Nelle firme il firmatario usa la propria privata e la verifica richiede la pubblica corrispondente. Non sono operazioni intercambiabili senza considerare lo schema crittografico.\n\nLa pubblica può essere distribuita, ma serve verificarne l’associazione all’identità corretta; altrimenti è possibile una sostituzione di chiave. Poiché le operazioni asimmetriche sono spesso più costose, nei sistemi ibridi si protegge o negozia una chiave di sessione e poi si usa cifratura simmetrica per i dati. Esempio: un certificato valido aiuta a collegare una chiave pubblica a un nome verificato.`,[['Per cifrare al destinatario si usa normalmente','La sua chiave pubblica','La sua chiave privata','La privata del mittente','Un hash senza chiave','Solo il destinatario deve possedere la privata di decifratura.'],['Perché verificare l’identità associata a una chiave pubblica?','Per evitare sostituzioni della chiave','Perché la pubblica deve restare segreta','Per evitare di usare cifrari simmetrici','Per ridurre la dimensione del PDF','Una chiave sostituita può favorire un attacco di interposizione.'],['Un sistema ibrido combina spesso','Crittografia asimmetrica e simmetrica','Solo due hash pubblici','Solo password in chiaro','Solo indirizzi IP','La simmetrica protegge efficientemente i dati della sessione.']]],
['CrittografiaSimmetrica','Crittografia simmetrica e Cesare',`Nella crittografia simmetrica le parti condividono una chiave segreta usata nelle operazioni di protezione e recupero secondo lo schema adottato. Il testo in chiaro viene trasformato in testo cifrato; un crittoanalista cerca di ricavare informazioni o chiavi senza autorizzazione. La sicurezza di un sistema moderno non deve dipendere dal mantenere segreto l’algoritmo, ma dalla protezione della chiave.\n\nIl cifrario di Cesare sostituisce ogni lettera con quella spostata di un numero fisso di posizioni nell’alfabeto. Con alfabeto di 26 lettere e spostamento 3, A diventa D. È utile per capire sostituzione e ricerca esaustiva, ma non è sicuro: esistono poche chiavi e la frequenza delle lettere resta riconoscibile.`,[['Quale elemento deve rimanere segreto nella cifratura simmetrica?','La chiave','Il nome pubblico dell’algoritmo','La dimensione del blocco','Il formato del messaggio sempre','La protezione moderna si basa sulla segretezza della chiave.'],['Nel cifrario di Cesare con spostamento 3 A diventa','D','C','Z','A','Si avanza di tre posizioni nell’alfabeto.'],['Perché Cesare è facile da attaccare?','Ha poche chiavi e conserva strutture statistiche','Usa sempre blocchi da 128 bit','Richiede un certificato','È una firma digitale','La ricerca esaustiva delle rotazioni è semplice.']]],
['CrittoSimmTecSost','Sostituzione, trasposizione e one-time pad',`La sostituzione cambia i simboli secondo una regola; nella monoalfabetica la stessa lettera viene sempre trasformata nello stesso simbolo, lasciando tracce statistiche. La trasposizione mantiene i simboli ma ne cambia la posizione. Playfair cifra coppie di lettere usando una matrice costruita dalla chiave, secondo regole dipendenti dalla loro posizione.\n\nIl one-time pad combina il messaggio con una chiave casuale della stessa lunghezza tramite XOR. Offre segretezza perfetta solo se la chiave è veramente casuale, segreta, lunga quanto il messaggio e mai riutilizzata. Esempio: se si riusa la stessa sequenza K, C₁⊕C₂=(P₁⊕K)⊕(P₂⊕K)=P₁⊕P₂, rivelando una relazione tra testi. Le macchine a rotazione cambiano sostituzione durante l’elaborazione, ma i sistemi storici non sono automaticamente sicuri oggi.`,[['Quale condizione è necessaria per il one-time pad ideale?','Chiave casuale, segreta, lunga come il messaggio e mai riutilizzata','Chiave pubblica e riutilizzata','Chiave breve pubblicata','Una sola lettera ripetuta','Sono condizioni essenziali della segretezza perfetta.'],['Qual è la differenza generale tra sostituzione e trasposizione?','La prima cambia simboli, la seconda ne cambia l’ordine','Sono entrambe firme digitali','La trasposizione cambia sempre la chiave pubblica','La sostituzione elimina tutti i simboli','La trasposizione riordina i simboli presenti.'],['Riutilizzare la chiave del one-time pad può rivelare','Lo XOR dei due testi in chiaro','La password del computer per definizione','Solo la dimensione dello schermo','Un certificato TLS','Le due copie della chiave si cancellano nello XOR dei cifrati.']]],
['IntrusioniSoftwareDoloso','Intrusioni, malware e virus',`Un’intrusione è un accesso o uso non autorizzato di risorse. Può derivare da credenziali sottratte, errori di configurazione o vulnerabilità sfruttate. La difesa combina prevenzione, rilevazione e risposta: aggiornamenti, controllo degli accessi, registrazione degli eventi e analisi di comportamenti anomali.\n\nIl software doloso include virus, worm, trojan e altre categorie. Un virus si associa tipicamente a un programma o documento ospite e si replica quando l’ospite viene eseguito o aperto in condizioni favorevoli; un worm può diffondersi autonomamente. Esempio: un allegato malevolo eseguito dall’utente può compromettere una postazione anche se proviene da un canale consentito dal firewall. Backup verificati e isolamento aiutano la risposta, ma non sostituiscono la prevenzione.`,[['Un virus informatico si caratterizza tipicamente perché','Si associa a un ospite e può replicarsi','È sempre un firewall','Non può contenere codice','È una chiave RSA','Il virus sfrutta l’esecuzione o l’apertura di un ospite.'],['Quale misura aiuta a rilevare intrusioni?','Analisi di log ed eventi','Disattivare ogni registrazione','Condividere tutte le password','Ignorare accessi anomali','I log permettono di individuare e investigare eventi sospetti.'],['Quale situazione può compromettere un computer pur con un firewall attivo?','Esecuzione di un allegato malevolo','Esistenza di un monitor','Utilizzo di un archivio locale innocuo','Lettura di una data','Un firewall non blocca automaticamente ogni contenuto o azione.']]],
['ipsprot','IPsec ESP e gestione delle chiavi',`ESP (Encapsulating Security Payload) è un protocollo IPsec che può fornire riservatezza, integrità e autenticazione secondo la configurazione; le modalità operative e gli algoritmi scelti determinano quali proprietà siano effettivamente offerte. Usa un Security Parameters Index per identificare la SA insieme agli altri parametri pertinenti e un numero di sequenza utilizzabile nella difesa anti-replay.\n\nIn trasporto si protegge il carico del pacchetto IP; in tunnel un intero pacchetto IP viene incapsulato, utile tra gateway. Una SA è unidirezionale e combinazioni di SA possono proteggere diversi tratti o livelli. I protocolli di gestione delle chiavi, come IKE, aiutano autenticazione, negoziazione e creazione delle SA. Esempio: due sedi configurano due SA, una per ciascuna direzione, con parametri coerenti.`,[['Quale protocollo IPsec può fornire riservatezza?','ESP configurato con cifratura','AH da solo','ARP','DNS in chiaro','ESP può offrire cifratura secondo la configurazione.'],['A che cosa serve il numero di sequenza ESP?','A contribuire alla protezione anti-replay','A indicare il prezzo del pacchetto','A sostituire ogni chiave','A comprimere il payload','Il ricevente può individuare pacchetti ripetuti.'],['Qual è il ruolo generale di IKE?','Negoziare parametri e chiavi per SA','Sostituire IP con HTTP','Creare un file PDF','Aumentare la dimensione del blocco DES','IKE supporta autenticazione e negoziazione delle associazioni.']]],
['protocssl','Architettura SSL e handshake',`SSL è una famiglia storica di protocolli di protezione del trasporto, predecessore di TLS. La dispensa distingue il record protocol, che frammenta e protegge i dati secondo i parametri della sessione, e protocolli di controllo come handshake, alert e change cipher spec. Le proprietà e i dettagli variano nelle diverse versioni.\n\nL’handshake permette di concordare parametri, autenticare tipicamente il server e costruire il materiale di chiave. Gli alert segnalano condizioni o errori; change cipher spec indica il passaggio a parametri negoziati nelle versioni trattate. Esempio: se la verifica del certificato fallisce, il client non dovrebbe considerare autenticato il server. SSL e versioni TLS obsolete sono argomenti storici del corso e non devono essere abilitati per nuove installazioni.`,[['Quale componente SSL protegge i dati applicativi in record?','SSL Record Protocol','ARP','DNS resolver','Una tabella Excel','Il livello record applica i parametri di protezione negoziati.'],['Quale funzione svolge l’handshake?','Concordare parametri e stabilire materiale di chiave','Sostituire tutti gli indirizzi IP','Eliminare i certificati','Comprimere ogni PDF','L’handshake prepara la comunicazione protetta.'],['SSL obsoleto va abilitato nei nuovi sistemi?','No','Sì, sempre','Solo se la password è corta','Solo per accelerare i file','È materiale storico e presenta problemi di sicurezza.']]],
['SecureElectronicTransaction','SET e doppia firma',`SET (Secure Electronic Transaction) è un protocollo storico per pagamenti con carta su reti aperte. Coinvolge titolare della carta, esercente, banca o gateway e autorità di certificazione; usa certificati e crittografia per autenticare partecipanti e proteggere informazioni di pagamento. Va studiato come modello descritto dal corso, senza assumere che sia il sistema normalmente usato oggi.\n\nLa doppia firma collega informazioni sull’ordine e informazioni sul pagamento senza richiedere che ogni destinatario legga entrambe. Il titolare calcola impronte delle due parti e firma un valore derivato da esse; il venditore può verificare il legame con l’ordine, mentre il soggetto che autorizza il pagamento tratta i dati finanziari secondo il protocollo. Esempio: l’esercente deve poter associare autorizzazione e ordine senza ricevere necessariamente tutti i dati della carta in chiaro.`,[['Qual è lo scopo della doppia firma SET?','Collegare ordine e pagamento limitando la visibilità delle due parti','Firmare due volte lo stesso PDF senza hash','Eliminare ogni banca dal pagamento','Rendere pubblici i dati della carta','Le impronte collegano i dati destinati a interlocutori diversi.'],['SET è','Un protocollo storico per transazioni elettroniche','Una funzione hash da 512 bit','Un tipo di worm','Un firewall stateful','SET riguarda i pagamenti con carta su reti aperte.'],['Quale ruolo hanno i certificati nello schema SET?','Contribuiscono ad autenticare i partecipanti','Sostituiscono automaticamente il pagamento','Cancellano l’ordine','Eliminano ogni necessità di chiavi','I certificati aiutano a collegare identità e chiavi pubbliche.']]],
['SegretezzaCrittografiaSimm','Segretezza e distribuzione di chiavi simmetriche',`La cifratura simmetrica protegge la riservatezza quando la chiave resta nota solo alle parti autorizzate e algoritmo e modalità sono usati correttamente. La cifratura di canale protegge singoli collegamenti tra nodi; la protezione end-to-end mira a mantenere i dati cifrati tra estremi applicativi. I punti intermedi possono vedere o trattare dati diversamente a seconda dell’architettura.\n\nDistribuire chiavi segrete a molte coppie di utenti è un problema organizzativo. Un centro di distribuzione delle chiavi può condividere chiavi a lungo termine con gli utenti e fornire chiavi di sessione temporanee secondo un protocollo autenticato. Esempio: Alice e Bruno ricevono una chiave di sessione da un centro fidato; compromissione del centro o delle chiavi a lungo termine ha conseguenze rilevanti.`,[['Cosa caratterizza la protezione end-to-end?','La protezione è pensata tra gli estremi della comunicazione','Ogni nodo intermedio riceve sempre il testo in chiaro','Elimina la necessità di chiavi','Rende pubblico ogni messaggio','Gli estremi applicativi mantengono il controllo della protezione.'],['Qual è una funzione di un centro di distribuzione delle chiavi?','Aiutare le parti a ottenere chiavi di sessione','Pubblicare tutte le chiavi segrete','Sostituire ogni firewall','Generare esclusivamente indirizzi IP','Il centro supporta la distribuzione secondo un protocollo.'],['Quale conseguenza può avere la compromissione del centro?','Esporre le chiavi o le comunicazioni che dipendono da esso','Aumentare automaticamente la riservatezza','Rendere impossibile ogni attacco futuro','Eliminare la necessità di revoca','Il centro è un componente fidato critico.']]],
['ServiziMeccanismiSicurezza','Servizi e meccanismi di sicurezza',`I servizi di sicurezza descrivono gli obiettivi: autenticazione di entità e origine dei dati, controllo degli accessi, riservatezza, integrità e non ripudio. Il non ripudio riguarda la possibilità di fornire evidenze contro la negazione di un’azione; non coincide semplicemente con la cifratura. La disponibilità richiede ulteriori misure per garantire la fruibilità del servizio.\n\nI meccanismi sono strumenti per realizzare i servizi: cifratura, firme, controlli di integrità, scambio di autenticazione, controllo accessi e registrazione. Un servizio può richiedere più meccanismi e uno stesso meccanismo può contribuire a diversi obiettivi. Esempio: cifrare un messaggio tutela la riservatezza, ma per rilevarne alterazioni e autenticarne l’origine serve un’appropriata verifica di integrità e autenticazione.`,[['Quale è un servizio di sicurezza?','Integrità','Cavo Ethernet','Indirizzo IP','Dimensione dello schermo','L’integrità è un obiettivo di protezione.'],['Quale è un meccanismo che può supportare autenticità e integrità?','Firma digitale','Spegnimento del monitor','Riduzione della luminosità','Nome del file','Una firma verificabile può supportare questi obiettivi.'],['Il non ripudio riguarda','Evidenze contro la negazione di un’azione','Solo la velocità della rete','La compressione del testo','La lunghezza di una chiave AES','Serve a sostenere l’attribuzione e le prove delle azioni.']]]
];
for(const [stem,title,text,qs] of reteFinali){const file=stem+'_Mercatorum.pdf'; LESSONS.push({subject:reteSubject,file,title,text});qs.forEach((v,i)=>BANK.push({id:'rete-terzo-'+stem+'-'+i,subject:reteSubject,topic:title,question:v[0],options:v.slice(1,5),correct:0,explanation:v[5],source:file}));}

{
  const subject='Sicurezza delle reti e cybersecurity';
  for(const [stem,body,formula,question,a,b,c,d,explanation] of [
 [
  "AlgoritmoRSA",
  "RSA usa aritmetica modulare: si scelgono primi distinti p,q, si calcola n=pq e φ=(p−1)(q−1), poi si trova d inverso di e modulo φ. Per cifrare si calcola c=mᵉ mod n e per recuperare m si applica d. Lo schema elementare è deterministico e non è una costruzione sicura per dati reali: si usano schemi di padding e protocolli standardizzati. Nella verifica di firma non si confonde la chiave pubblica con un segreto condiviso.",
  "ed≡1 (mod φ(n))",
  "Con p=5, q=11, e=3, quale d positivo minimo soddisfa la relazione?",
  "27",
  "13",
  "7",
  "40",
  "φ=40 e 3×27=81≡1."
 ],
 [
  "CifraturaAES",
  "AES opera su uno stato di 16 byte. Ogni round combina sostituzione non lineare, permutazione delle righe, mescolamento lineare delle colonne e XOR con la sottochiave. Il round finale omette MixColumns. L’espansione della chiave produce sottochiavi e dipende dalla dimensione della chiave; la dimensione del blocco resta 128 bit per tutte le varianti.",
  " ",
  "Quanti round ha AES-192?",
  "12",
  "10",
  "14",
  "192",
  "Le varianti da 128,192,256 bit usano rispettivamente 10,12,14 round."
 ],
 [
  "ConcettiBase",
  "Riservatezza, integrità e disponibilità sono obiettivi distinti. Una minaccia è una possibile causa di danno, la vulnerabilità è una debolezza sfruttabile e il rischio dipende da probabilità e impatto. Gli attacchi passivi osservano informazioni senza modificarle; quelli attivi possono alterare comunicazioni o disponibilità. Il controllo scelto deve essere proporzionato all’obiettivo e al contesto.",
  " ",
  "Una copia non autorizzata di dati riservati, senza modifica o interruzione, viola direttamente quale proprietà?",
  "Riservatezza",
  "Disponibilità",
  "Solo integrità",
  "Ridondanza",
  "La lettura a soggetti non autorizzati è perdita di confidenzialità."
 ],
 [
  "I_firewall",
  "Un filtro stateless decide sui singoli pacchetti; quello stateful mantiene stato delle connessioni e può riconoscere traffico di risposta coerente. Un proxy applicativo comprende protocollo e contenuto autorizzato. La segmentazione e una DMZ limitano la portata di una compromissione. Regole devono avere ordine, criterio predefinito e logging appropriato; la cifratura del traffico può limitare la visibilità ai livelli non terminati.",
  " ",
  "Quale informazione distingue tipicamente un firewall stateful da uno stateless?",
  "Lo stato di una connessione osservata",
  "La sola lunghezza del pacchetto",
  "Il solo indirizzo di destinazione",
  "Il nome del produttore",
  "Lo stateful considera il contesto dei pacchetti precedenti."
 ],
 [
  "FirmeDigitali",
  "La firma digitale associa integrità e autenticità a un messaggio mediante una chiave privata, verificata con la corrispondente pubblica. Di norma si applica un algoritmo di firma su una rappresentazione del messaggio che comprende hashing e codifica previsti dallo schema. Il certificato collega identità e chiave pubblica; la verifica include fiducia nel certificato, validità e contesto. La firma non rende segreto il contenuto.",
  " ",
  "Un destinatario verifica una firma generata da Alice. Quale chiave usa?",
  "Chiave pubblica di Alice",
  "Chiave privata di Alice",
  "Chiave privata del destinatario",
  "Una chiave AES casuale",
  "La chiave pubblica è distribuita per la verifica."
 ],
 [
  "gestchiav",
  "Il problema della distribuzione è assicurare che chiavi e identità siano associate correttamente. Diffie-Hellman consente di calcolare un segreto comune su un canale osservabile usando esponenti privati e parametri pubblici. Senza autenticazione è vulnerabile alla sostituzione dei messaggi da parte di un intermediario. Certificati o credenziali precondivise possono autenticare lo scambio; le chiavi derivate vanno gestite e ruotate secondo il protocollo.",
  "K=g^(ab) mod p",
  "Quale protezione manca nello scambio DH elementare non autenticato?",
  "Identità dell’interlocutore",
  "Compresenza di parametri pubblici",
  "Possibilità di calcolo del segreto comune",
  "Uso di esponenti privati",
  "Un intermediario può negoziare segreti distinti con le due parti."
 ],
 [
  "ModFunzCifrBlocchi",
  "ECB cifra blocchi uguali nello stesso modo a chiave fissata e rivela schemi. CBC combina il blocco corrente con il precedente cifrato e usa un vettore iniziale secondo i requisiti della modalità. CTR genera un flusso tramite contatore e permette elaborazioni parallele; la ripetizione del nonce/contatore con stessa chiave compromette riservatezza. Le modalità autenticate combinano cifratura e verifica di integrità.",
  "Cᵢ=Pᵢ XOR Eₖ(contatoreᵢ) per CTR",
  "Perché non bisogna riutilizzare uno stesso flusso CTR per due messaggi?",
  "Lo XOR dei due cifrati rivela lo XOR dei due testi",
  "La chiave pubblica diventa privata",
  "Il blocco AES cambia dimensione",
  "Le firme assumono sempre lo stesso valore",
  "Lo XOR dei due keystream identici si annulla."
 ],
 [
  "ProtTLSHTT",
  "TLS negozia parametri e stabilisce chiavi di sessione mediante handshake; il record protegge traffico applicativo con algoritmi negoziati. HTTPS aggiunge TLS alla comunicazione HTTP. La verifica del server richiede controllare la catena di fiducia e l’identità del nome richiesto; la sola presenza del lucchetto non dimostra l’affidabilità commerciale del sito. La cifratura termina agli endpoint del canale.",
  " ",
  "Quale verifica collega il certificato TLS al sito richiesto?",
  "Verifica del nome host nel certificato",
  "Confronto della lunghezza del download con la password",
  "Sola presenza di HTTPS nell’URL",
  "Conoscenza della chiave privata del server",
  "La validità della catena deve essere accompagnata dall’identità corretta."
 ],
 [
  "ipsc",
  "IPsec opera al livello IP. AH protegge integrità e autenticità delle parti non mutabili e non offre confidenzialità. Una Security Association definisce unidirezionalmente parametri, chiavi e algoritmi. Il modo trasporto protegge il contenuto del pacchetto a seconda del protocollo; il modo tunnel incapsula un pacchetto IP interno. Numeri di sequenza e finestra anti-replay aiutano a respingere ripetizioni.",
  " ",
  "Quale servizio manca ad AH?",
  "Cifratura del contenuto",
  "Integrità",
  "Autenticazione di origine nel contesto della SA",
  "Protezione anti-replay se attivata",
  "AH non cifra i dati."
 ],
 [
  "Tipi_di_malware_e_DDoS",
  "Un virus dipende da un ospite, un worm si propaga autonomamente, un trojan si presenta come programma desiderabile. Ransomware compromette accesso ai dati, spesso tramite cifratura. DDoS sfrutta molte sorgenti per saturare risorse; la mitigazione può richiedere capacità a monte, filtraggio e limitazione del tasso. Difesa in profondità comprende aggiornamenti, backup verificati e segmentazione.",
  " ",
  "Quale controllo aiuta direttamente a recuperare dati cifrati da ransomware?",
  "Backup isolati e verificati",
  "Aumento delle porte aperte",
  "Riutilizzo delle password",
  "Disabilitazione del logging",
  "Una copia recuperabile riduce la dipendenza dal dato colpito."
 ],
 [
  "algrtm",
  "HMAC costruisce un MAC a chiave segreta da una funzione hash usando trasformazioni interne ed esterne. CMAC usa invece un cifrario a blocchi, con trattamento dell’ultimo blocco e sottochiavi. Verificare un tag significa ricomputarlo con la chiave e confrontarlo in modo appropriato. Il MAC autentica fra soggetti che conoscono la chiave e non fornisce da solo riservatezza o prova verso terzi.",
  " ",
  "Quale meccanismo usa tipicamente AES anziché una funzione hash come base?",
  "CMAC",
  "HMAC",
  "SHA-512",
  "Cifratura RSA",
  "CMAC è un MAC basato su cifrario a blocchi."
 ],
 [
  "algSHA",
  "SHA-512 usa una funzione di compressione iterata su blocchi con padding e codifica della lunghezza. L’output è di 512 bit anche se l’ingresso è arbitrariamente lungo entro i limiti specificati. La resistenza alla preimmagine è diversa da quella alle collisioni. Una funzione hash non è una cifratura reversibile e non usa di per sé una chiave. Effetto valanga significa che piccole modifiche dell’ingresso alterano diffusamente l’output.",
  " ",
  "Quale lunghezza in byte ha il digest SHA-512?",
  "64",
  "512",
  "32",
  "128",
  "Si dividono 512 bit per otto."
 ],
 [
  "AutenticazMessaggi",
  "Autenticare un messaggio richiede distinguere origine, integrità e freschezza. Un hash non autenticato può essere ricalcolato da chi altera il messaggio. Un MAC protegge integrità e origine rispetto a chi non conosce la chiave. La freschezza richiede elementi come nonce, timestamp o numeri di sequenza verificati nel contesto. Un messaggio autentico può comunque essere replay se non esiste controllo di freschezza.",
  " ",
  "Quale meccanismo aiuta a rilevare la ritrasmissione di un messaggio valido già usato?",
  "Numero di sequenza controllato",
  "Sola compressione del testo",
  "Aumento della lunghezza del file",
  "Codifica Base64",
  "Il ricevitore può riconoscere un numero già accettato."
 ],
 [
  "Blockledgdis",
  "Un registro distribuito replica informazioni e usa regole condivise per validare transazioni. Si distingue la validazione della singola transazione (firme, condizioni di spesa) dall’accordo sulla storia. Un nodo può mantenere una copia verificabile senza essere autorizzato a spendere fondi altrui. La finalità dipende dal protocollo di consenso; un registro replicato non è automaticamente immutabile in ogni situazione.",
  " ",
  "Quale proprietà dimostra una firma valida su una transazione?",
  "Controllo della chiave richiesta secondo le regole",
  "Conferma finale automatica della transazione",
  "Disponibilità di tutti i nodi",
  "Prezzo di mercato futuro",
  "La firma autentica l’autorizzazione, separata dalla conferma nel consenso."
 ],
 [
  "Blockproof",
  "Un blocco contiene dati e un collegamento crittografico al precedente. La proof-of-work richiede trovare un hash che rispetti una soglia di difficoltà variando dati ammessi del blocco. Verificare il risultato è relativamente economico; produrlo richiede in media tentativi. Alterare un vecchio blocco cambia il suo hash e rompe i collegamenti successivi. La sicurezza dipende da regole, consenso e distribuzione delle risorse.",
  " ",
  "Se la soglia del target viene ridotta, come cambia il numero medio di tentativi PoW?",
  "Aumenta",
  "Diminuisce",
  "Resta sempre uno",
  "Diventa zero",
  "Meno risultati casuali soddisfano la soglia."
 ],
 [
  "CifraturaBlocchi",
  "Un cifrario a blocchi realizza una permutazione dipendente dalla chiave. La struttura Feistel divide il blocco in due metà e aggiorna una metà combinando con XOR il risultato di una funzione di round. La rete si decifra invertendo l’ordine delle sottochiavi anche se la funzione di round non è invertibile in sé. Confusione e diffusione sono obiettivi distinti della trasformazione.",
  "Lᵢ=Rᵢ₋₁; Rᵢ=Lᵢ₋₁ XOR F(Rᵢ₋₁,Kᵢ)",
  "Una rete Feistel richiede che F sia invertibile?",
  "No",
  "Sì sempre",
  "Solo per blocchi di 128 bit",
  "Solo alla prima iterazione",
  "La struttura permette di recuperare le metà con XOR."
 ],
 [
  "CifraturaDES",
  "DES è un cifrario a blocchi da 64 bit con chiave effettiva da 56 bit e 16 round Feistel. La funzione di round espande la metà, la combina con sottochiave, applica S-box e permutazione. I bit di parità non aumentano la chiave effettiva. Si studia DES per comprendere i cifrari storici: la sua dimensione della chiave è insufficiente per i contesti moderni.",
  " ",
  "Quale operazione introduce non linearità in DES?",
  "S-box",
  "Sola permutazione dei bit",
  "Scambio delle metà da solo",
  "XOR con costante da solo",
  "Le sostituzioni non lineari impediscono che l’intera trasformazione sia lineare."
 ],
 [
  "CifraturaMultipla",
  "Comporre due cifrature non implica automaticamente raddoppiare la sicurezza in bit. Nella doppia cifratura un attacco meet-in-the-middle confronta valori intermedi calcolati a partire da testo in chiaro e cifrato noti. 3DES usa tre passaggi con schema EDE e può impiegare diverse chiavi; resta una tecnologia storica. La valutazione considera anche dimensione del blocco e sicurezza effettiva.",
  " ",
  "Quale punto confronta l’attacco meet-in-the-middle su doppia cifratura?",
  "Il valore dopo il primo passo con quello ottenuto invertendo il secondo",
  "Solo gli indirizzi IP",
  "Solo il risultato di un hash pubblico",
  "La durata della sessione",
  "Due calcoli indipendenti possono incontrarsi allo stato intermedio."
 ],
 [
  "codmac",
  "Una collisione di hash è una coppia di ingressi diversi con lo stesso digest. Per un hash ideale a n bit, la ricerca di una collisione richiede ordine di 2^(n/2) tentativi, mentre cercare una preimmagine per un digest fissato richiede ordine 2ⁿ. Un MAC richiede invece una chiave e l’avversario deve produrre un tag valido senza conoscerla. Collisione e falsificazione non sono automaticamente la stessa cosa.",
  " ",
  "Per un digest ideale da 128 bit, quale ordine di lavoro per una collisione generica?",
  "2⁶⁴",
  "2¹²⁸",
  "128",
  "2³²",
  "L’effetto compleanno dimezza l’esponente nella stima generica."
 ],
 [
  "ComAnoDeWeb",
  "Tor instrada traffico in circuiti a più nodi usando protezioni stratificate. Ogni nodo conosce soltanto alcune informazioni sul percorso e i servizi onion evitano il normale nodo di uscita verso la rete pubblica. Un osservatore globale, correlazioni di traffico o dati rivelati dall’applicazione possono minacciare l’anonimato. Deep web indica contenuto non indicizzato dai motori comuni; non implica di per sé illegittimità.",
  " ",
  "Quale informazione volontariamente inviata dall’utente può compromettere l’anonimato anche usando Tor?",
  "Il proprio account nominativo",
  "Il numero di livelli crittografici in astratto",
  "Il solo nome del protocollo",
  "La frequenza di clock del processore remoto",
  "Rivelare direttamente l’identità all’applicazione supera la protezione del percorso."
 ],
 [
  "Comuncrowmix",
  "Crowds mira a rendere meno evidente quale membro abbia originato una richiesta mediante inoltro fra partecipanti. Le reti mix raccolgono, trasformano e riordinano messaggi per ostacolare il collegamento tra input e output. Anonimato e riservatezza sono distinti: un contenuto può essere cifrato mentre i metadati rendono riconoscibile un rapporto di comunicazione. Ritardi e traffico di copertura possono entrare nei compromessi.",
  " ",
  "Quale proprietà di un mix rende più difficile correlare ingressi e uscite?",
  "Riordino dei messaggi in uscita",
  "Cifratura sempre disabilitata",
  "Identità del mittente resa pubblica",
  "Inoltro immediato in ordine fisso sempre",
  "Il riordino spezza la corrispondenza temporale diretta."
 ],
 [
  "CrittoAsimm",
  "Le chiavi pubblica e privata hanno ruoli diversi a seconda dell’algoritmo: la cifratura a chiave pubblica protegge un destinatario, la firma usa il segreto del firmatario, lo scambio di chiavi stabilisce segreti di sessione. Nelle costruzioni ibride l’asimmetria autentica o stabilisce chiavi, la simmetrica protegge grandi quantità di dati. Non si presume la cifratura e la firma siano lo stesso primitivo.",
  " ",
  "Quale approccio usa normalmente un protocollo ibrido per grandi quantità di dati?",
  "Cifratura simmetrica dopo l’instaurazione sicura delle chiavi",
  "RSA elementare per ogni singolo byte sempre",
  "Hash senza chiave come cifratura",
  "Chiave privata inviata in chiaro",
  "La simmetrica è più efficiente per proteggere il flusso."
 ],
 [
  "CrittografiaSimmetrica",
  "La crittografia simmetrica usa una chiave condivisa e richiede un canale o protocollo adeguato per distribuirla. Le cifrature storiche come Cesare operano su un alfabeto e sono soggette a ricerca esaustiva e analisi di frequenza. Un sistema moderno si valuta assumendo conosciuto l’algoritmo. La sicurezza dipende da chiave, modalità, parametri e implementazione.",
  " ",
  "Con Cesare su alfabeto di 26 lettere, spostamento 3, quale cifrato per C?",
  "F",
  "Z",
  "E",
  "C",
  "Si avanza di tre posizioni: C→D→E→F."
 ],
 [
  "CrittoSimmTecSost",
  "La sostituzione cambia i simboli mantenendo le posizioni, la trasposizione cambia le posizioni mantenendo i simboli. La sostituzione monoalfabetica conserva le frequenze a meno della rinominazione. Il one-time pad è perfettamente segreto nel modello ideale se la chiave è uniforme, indipendente, lunga quanto il messaggio e usata una sola volta. Il riuso della chiave annulla tale garanzia.",
  "C=P XOR K",
  "Cifrando due testi con lo stesso pad quale relazione si ottiene?",
  "C₁ XOR C₂=P₁ XOR P₂",
  "C₁=C₂ sempre",
  "K diventa automaticamente pubblico per intero",
  "I due testi risultano indipendenti per definizione",
  "Il pad compare due volte nello XOR e si annulla."
 ],
 [
  "IntrusioniSoftwareDoloso",
  "Un sistema di rilevazione delle intrusioni può usare firme note o modelli di anomalie. Le firme hanno difficoltà con attacchi inediti; le anomalie possono generare falsi allarmi. La prevenzione può bloccare traffico o attività, mentre il monitoraggio registra eventi per analisi. Si distinguono falsi positivi, eventi legittimi segnalati, e falsi negativi, eventi malevoli non rilevati.",
  " ",
  "Un IDS non segnala una vera intrusione. Che errore è?",
  "Falso negativo",
  "Falso positivo",
  "Vero negativo",
  "Vero positivo",
  "L’evento malevolo è mancato al rilevatore."
 ],
 [
  "ipsprot",
  "ESP protegge riservatezza quando configurato con cifratura e può fornire integrità/autenticazione secondo la suite. In modalità tunnel protegge il pacchetto interno incapsulato, utile tra gateway. IKE negozia e autentica parametri delle associazioni e deriva chiavi. Le associazioni sono direzionali, quindi una comunicazione bidirezionale richiede parametri per entrambi i versi.",
  " ",
  "Quale elemento negozia tipicamente le associazioni e il materiale chiave di IPsec?",
  "IKE",
  "FTP",
  "ARP",
  "DNS in chiaro da solo",
  "IKE è il protocollo di gestione e negoziazione delle chiavi."
 ],
 [
  "protocssl",
  "SSL è la famiglia storica da cui si è evoluto TLS. L’handshake negozia parametri e autentica secondo il protocollo, mentre il record incapsula e protegge i dati della connessione. Alert e messaggi di cambio stato nelle versioni storiche coordinano gli endpoint. La distinzione tra componenti è utile per comprendere il funzionamento, anche quando si studiano versioni obsolete per il corso.",
  " ",
  "Quale componente si occupa della protezione dei dati applicativi dopo la negoziazione?",
  "Record protocol",
  "DNS",
  "ARP",
  "Sola gestione delle porte TCP",
  "Il record usa i parametri e le chiavi instaurati."
 ],
 [
  "SecureElectronicTransaction",
  "SET è un protocollo storico per pagamenti elettronici con ruoli di titolare, commerciante e gateway di pagamento. La doppia firma lega informazioni d’ordine e di pagamento tramite digest correlati, permettendo a soggetti diversi di accedere alla parte necessaria. Certificati e chiavi sostengono l’autenticazione. È importante distinguere ciò che il commerciante deve verificare dai dettagli finanziari riservati al pagamento.",
  " ",
  "Perché SET separa informazioni d’ordine e pagamento?",
  "Per limitare a ciascun soggetto i dati necessari e collegarli crittograficamente",
  "Per rendere pubblici i dati della carta",
  "Per evitare qualunque autenticazione",
  "Per annullare il legame con la transazione",
  "La doppia firma permette di verificare la relazione preservando separazione informativa."
 ],
 [
  "SegretezzaCrittografiaSimm",
  "La cifratura di canale protegge ogni tratta e può decifrare presso nodi intermedi, mentre end-to-end mantiene il contenuto protetto fino al destinatario. Con chiavi simmetriche occorre distribuirle in modo autentico e confidenziale. Un centro di distribuzione può gestire chiavi di sessione con chiavi di lungo periodo; la compromissione del centro ha ampia portata. Si valuta anche quali metadati restano visibili.",
  " ",
  "Quale modello protegge il contenuto anche da intermediari che inoltrano pacchetti senza essere endpoint autorizzati?",
  "Cifratura end-to-end",
  "Cifratura del solo collegamento locale",
  "Hash pubblico da solo",
  "Base64",
  "La chiave per decifrare il contenuto è detenuta dagli endpoint previsti."
 ],
 [
  "ServiziMeccanismiSicurezza",
  "I servizi descrivono gli obiettivi di protezione; i meccanismi sono strumenti per realizzarli. Cifratura offre riservatezza, firma e MAC integrità/autenticazione secondo chiavi e contesto, controllo accessi limita operazioni autorizzate. La disponibilità richiede anche ridondanza e recupero. Nessun meccanismo singolo garantisce tutti i servizi e la combinazione va verificata in funzione delle minacce.",
  " ",
  "Quale coppia obiettivo-meccanismo è coerente?",
  "Disponibilità — ridondanza e ripristino",
  "Riservatezza — sola checksum pubblica",
  "Autenticazione — sola compressione",
  "Integrità — spegnimento del logging",
  "Risorse ridondanti e ripristino riducono le interruzioni."
 ]
]){
    const source=stem+'_Mercatorum.pdf';
    const lesson=LESSONS.find(l=>l.subject===subject&&l.file===source);
    if(!lesson)throw Error(source);
    lesson.text+='\n\nApprofondimento\n'+body+(formula.trim()?'\n\n$$'+formula+'$$':'')+'\n\nEsercizio ragionato\n'+question+'\n'+a+'. '+explanation;
    BANK.push({id:'rete-deep-'+stem,subject,topic:lesson.title,source,question,options:[a,b,c,d],correct:0,explanation});
  }
}
