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
