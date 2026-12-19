
// Varianti numeriche con risultato calcolato e controllo delle alternative.
{
  const cases = [
    ['Fisica','PrincDin.pdf','Dinamica',n=>[`Un corpo da ${n} kg subisce una forza risultante di ${n*3+6} N. Accelerazione in m/s² (arrotonda a due decimali)?`,(n*3+6)/n,[3,n*3+6,n/((n*3+6))],`a=F/m=(${n*3+6})/${n}.`]],
    ['Fisica','LavEnerMecc.pdf','Energia cinetica',n=>[`Un corpo da 2 kg passa da ${n} a ${n+2} m/s. Lavoro totale in J?`,(n+2)**2-n*n,[(n+2)**2,n*n,2*((n+2)**2-n*n)],'ΔK è metà della massa per la differenza dei quadrati delle velocità.']],
    ['Fisica','Calorimetria.pdf','Calore sensibile',n=>[`${n} kg di materiale con c=400 J/(kg K) si scaldano di 5 K. Calore in J?`,n*2000,[n*400,n*800,n*200],`Q=${n}×400×5.`]],
    ['Fisica','CinePunMater.pdf','Cinematica',n=>[`Da fermo, con accelerazione 3 m/s², quanti metri si percorrono in ${n} s?`,1.5*n*n,[3*n,3*n*n,0.5*n*n],'s=at²/2.']],
    ['Fisica','PrimoPrincipio.pdf','Primo principio',n=>[`Un gas assorbe ${n*100} J e compie ${n*40} J di lavoro. ΔU in joule?`,n*60,[n*140,-n*60,n*100],'ΔU=Q−L con lavoro uscente positivo.']],
    ['Fisica','ConduttoriCarichi.pdf','Condensatore',n=>[`Un condensatore da ${n} µF viene caricato a 6 V. Energia in µJ?`,18*n,[36*n,6*n,3*n],'U=CV²/2, in µJ perché C è in µF.']],
    ['Fisica','ResistivitaElettrica.pdf','Resistenza',n=>[`Un filo uniforme lungo ${n} m ha sezione 2 mm² e resistività 0,04 Ω mm²/m. Resistenza in Ω?`,0.02*n,[0.04*n,0.08*n,0.01*n],'R=ρL/A con unità coerenti.']],
    ['Fisica','ElettrCircuiti.pdf','Circuiti',n=>[`Resistori di ${n} Ω e ${2*n} Ω in serie, generatore da ${3*n*(n+1)} V. Corrente in A?`,n+1,[n,n+2,3*n*(n+1)],'R totale=3n e si divide la tensione per tale resistenza.']],
    ['Fisica','MutuaInduzione.pdf','Induttore',n=>[`Un induttore da ${n} H è attraversato da 3 A. Energia in J?`,4.5*n,[9*n,3*n,1.5*n],'U=LI²/2.']],
    ['Fisica','PrinFluido.pdf','Continuità',n=>[`Acqua in condotto incomprimibile: A₁=${n*3} cm², A₂=${n} cm², v₁=${n} m/s. v₂?`,3*n,[n,2*n,n/3],'A₁v₁=A₂v₂.']],
    ['Fisica','Termologia.pdf','Gas',n=>[`Gas ideale a volume costante da 300 K a ${300+n*30} K. Quale rapporto p₂/p₁?`,1+n/10,[1,3,n/10],'A V costante il rapporto delle pressioni è quello delle temperature assolute.']],
    ['Fisica','ProprietCic.pdf','Carnot',n=>[`Sorgente calda ${n*100} K, fredda ${n*50+20} K. Rendimento in percentuale (due decimali)?`,100*(1-(n*50+20)/(n*100)),[100*(n*50+20)/(n*100),100,0],'η=1−Tf/Tc, convertito in percentuale.']],
    ['Statistica per economia e impresa','MedAri_Mercatorum.pdf','Media ponderata',n=>[`Gruppi di ${n} e ${2*n} persone con medie ${n*3} e ${n*6}. Qual è la media complessiva?`,n*5,[n*4.5,n*9,n*6],'La media complessiva è il totale pesato diviso 3n.']],
    ['Statistica per economia e impresa','VarCasBin_Mercatorum.pdf','Binomiale',n=>[`Una binomiale con n=${n*5} e p=0,2. Quanto vale la varianza?`,n*0.8,[n,0.2*n,4*n],'Var(X)=np(1−p).']],
    ['Statistica per economia e impresa','NormStand_Mercatorum.pdf','Standardizzazione',n=>[`Con media ${n*10} e deviazione 4, valore ${n*10+3*n}. Quale z?`,3*n/4,[3*n,n/4,-3*n/4],'z=(x−μ)/σ.']],
    ['Statistica per economia e impresa','VarScaQuaMed_Mercatorum.pdf','Varianza',n=>[`Una variabile X ha varianza ${n}. Qual è Var(2X+10)?`,4*n,[2*n,n+10,n],'La traslazione non cambia la varianza; la scala 2 moltiplica per 4.']],
    ['Statistica per economia e impresa','Indice_chi_Mercatorum.pdf','Chi quadrato',n=>[`Una tabella ha totale ${n*100}, margini ${n*30} e ${n*20}. Frequenza attesa della cella?`,n*6,[n*30,n*20,n*10],'E=totale riga×totale colonna/totale generale.']],
    ['Statistica per economia e impresa','Intro_prob_Mercatorum.pdf','Probabilità',n=>[`In un gruppo da ${n*10} persone ${n+3} sono utenti di A. Probabilità empirica di A (due decimali)?`,(n+3)/(n*10),[1-(n+3)/(n*10),0.03,0.5],'Si divide la frequenza assoluta della modalità per il totale.']],
    ['Statistica per economia e impresa','Trend_Mercatorum.pdf','Trend',n=>[`Trend stimato y=5+3t. Previsione al periodo ${n}?`,5+3*n,[5+n,3*n,5+2*n],'Si sostituisce t nel modello lineare.']],
    ['Statistica per economia e impresa','AncoraModelliPrevisione_Mercatorum.pdf','Livellamento',n=>[`Livello precedente ${n*10}, osservazione ${n*20}, α=0,3. Nuovo livello?`,n*13,[n*17,n*15,n*20],'ℓ=0,3×osservazione+0,7×livello precedente.']],
    ['Statistica per economia e impresa','Modello_Lin_Semplice_Mercatorum.pdf','Residuo',n=>[`Il modello ŷ=2+3x è valutato per x=${n}, con y=${4*n+2}. Residuo?`,n,[-n,4*n+2,3*n+2],'e=y−ŷ=(4n+2)−(3n+2). ']],
    ['Fondamenti di telecomunicazioni','PulCodMod_Mercatorum.pdf','PCM',n=>[`Campionamento a ${n*1000} Hz e codifica a 12 bit. Bitrate in kbit/s?`,12*n,[8*n,24*n,n],'R=fₛ×b; si converte in kbit/s.']],
    ['Fondamenti di telecomunicazioni','ModDig_Mercatorum.pdf','Modulazione',n=>[`64-QAM a ${n} Mbaud senza overhead. Bitrate in Mbit/s?`,6*n,[64*n,8*n,4*n],'log₂64=6 bit per simbolo.']],
    ['Fondamenti di telecomunicazioni','TraFibOtt_Mercatorum.pdf','Bilancio fibra',n=>[`Fibra lunga ${n*10} km, attenuazione 0,2 dB/km e perdite concentrate 3 dB. Perdita totale in dB?`,2*n+3,[2*n,3*n+2,2*n+6],'Si sommano perdita distribuita e perdite concentrate.']],
    ['Fondamenti di telecomunicazioni','TrasfDisc_Mercatorum.pdf','DFT',n=>[`DFT con N=${n*100} campioni a 10 kHz. Spaziatura in Hz (due decimali)?`,100/n,[10/n,n*100,100*n],'Δf=fₛ/N.']],
    ['Fondamenti di telecomunicazioni','RetDig_Mercatorum.pdf','Ritardo',n=>[`Pacchetto di ${n*1000} byte su link a 8 Mbit/s. Serializzazione in ms?`,n,[8*n,0.125*n,1000*n],'L vale n×8000 bit e R=8 milioni bit/s.']],
    ['Fondamenti di telecomunicazioni','TemConTem_Mercatorum (1).pdf','Capacità canale',n=>[`Canale ideale AWGN di banda ${n} MHz, SNR lineare 15. Capacità in Mbit/s?`,4*n,[15*n,16*n,2*n],'C=B log₂(1+15)=4B.']],
    ['Fondamenti di telecomunicazioni','TraSat_Mercatorum.pdf','Propagazione',n=>[`Percorso totale ${n*15000} km. A 300000 km/s, ritardo in ms?`,50*n,[100*n,25*n,5*n],'d/c=n×0,05 s.']],
    ['Fondamenti di telecomunicazioni','TraSegEle_Mercatorum.pdf','Riflessione',n=>[`Linea Z₀=50 Ω terminata su ZL=${n*50} Ω resistivi. Coefficiente Γ (due decimali)?`,(n-1)/(n+1),[(n-1)/n,-(n-1)/(n+1),n],'Γ=(ZL−Z₀)/(ZL+Z₀). ']],
    ['Fondamenti di automatica','ConRet_Mercatorum.pdf','Sensibilità',n=>[`Anello unitaria negativo stabile con guadagno statico L=${n*2-1}. Errore percentuale per gradino unitario (due decimali)?`,50/n,[100/n,100-50/n,n*2],'e∞=1/(1+L), per cento.']],
    ['Fondamenti di automatica','RisSca_Mercatorum.pdf','Assestamento',n=>[`Primo ordine con costante di tempo ${n} s. Approssimazione 4τ dell’assestamento 2% in secondi?`,4*n,[n,2*n,5*n],'Si usa la regola del primo ordine 4τ.']],
    ['Fondamenti di automatica','AssAuto_Mercatorum.pdf','Assegnazione poli',n=>[`Sistema scalare A=${n}, B=1. Quale K porta il polo a −${n+1} con u=−Kx?`,2*n+1,[n,n+1,1],'A−K=−(n+1), quindi K=2n+1.']],
    ['Fondamenti di automatica','OssStato_Mercatorum.pdf','Osservatore',n=>[`A=${n}, C=1, L=${2*n}. Quale polo di errore?`,-n,[n,2*n,3*n],'A−LC=n−2n=−n.']],
    ['Tecniche e progettazione dei sistemi di controllo','FilKal_Mercatorum.pdf','Kalman',n=>[`Misura scalare diretta, covarianza predetta P=${n*3} e R=5. Quale guadagno di Kalman (due decimali)?`,n*3/(n*3+5),[5/(n*3+5),1,n*3/5],'K=P/(P+R).']],
    ['Tecniche e progettazione dei sistemi di controllo','TecAss_Mercatorum.pdf','Poli',n=>[`A=${n+1}, B=2. Quale K colloca il polo a −${n-1}?`,n,[n+1,2*n,n-1],'A−2K=−(n−1), da cui 2K=2n.']],
    ['Tecniche e progettazione dei sistemi di controllo','ModelliFisici_Mercatorum.pdf','Bilancio',n=>[`Serbatoio con sezione ${n} m², portata netta positiva ${(n*n)/50} m³/s. dh/dt in m/s?`,n/50,[n/100,n/10,n/25],'Si divide la portata netta per la sezione.']],
    ['Tecniche e progettazione dei sistemi di controllo','TeoriaStima_Mercatorum.pdf','MSE',n=>[`Uno stimatore ha bias ${n} e varianza ${2*n}. Quale MSE?`,n*n+2*n,[n*n,n*3,n*n-2*n],'MSE=bias²+varianza.']],
    ['Architetture e reti dei calcolatori','GerarcMemorie_Mercatorum.pdf','Cache',n=>[`Hit time ${n} ns, miss rate 5%, penalità 80 ns. AMAT in ns?`,n+4,[n+80,n+0.4,n+5],'AMAT=hit time+0,05×80.']],
    ['Architetture e reti dei calcolatori','RitCommPacchetto_Mercatorum.pdf','Serializzazione',n=>[`Pacchetto ${n*500} byte, link 4 Mbit/s. Ritardo di serializzazione in ms?`,n,[0.5*n,8*n,10*n],'n×4000 bit / 4×10⁶ bit/s = n ms.']],
    ['Architetture e reti dei calcolatori','DatoArray_Mercatorum.pdf','Array',n=>[`Base 1000, elementi da 8 byte. Indirizzo dell’indice ${n} da zero?`,1000+8*n,[1000+n,1000+4*n,1000+16*n],'Base+indice×dimensione.']],
    ['Architetture e reti dei calcolatori','InteriUnsigned_Mercatorum.pdf','Unsigned',n=>[`Quale massimo si rappresenta con ${n+3} bit unsigned?`,2**(n+3)-1,[2**(n+3),2**(n+2)-1,2**(n+3)+1],'Il massimo è 2 elevato al numero di bit meno uno.']],
    ['Analisi matematica 2','Deter_Matr.pdf','Determinante',n=>[`Matrice con righe (${n},2) e (3,${n+1}). Determinante?`,n*(n+1)-6,[n*(n+1)+6,n*(n+1),6-n*(n+1)],'det=ad−bc.']],
    ['Analisi matematica 2','IntegraliDefiniti_Mercatorum.pdf','Integrale',n=>[`Quanto vale ∫ da 0 a ${n} di 4x dx?`,2*n*n,[4*n,4*n*n,n*n],'La primitiva è 2x².']],
    ['Analisi matematica 2','Serie_Numeriche.pdf','Serie geometrica',n=>[`Serie geometrica con primo termine ${n} e ragione 0,25. Somma (due decimali)?`,n/0.75,[n/0.25,n*0.75,n],'Si divide il primo termine per 1−r.']],
    ['Analisi matematica 2','DifferenzialiII.pdf','Differenziale',n=>[`f=x²+2y, punto (${n},1), dx=0,1 e dy=0,2. Quanto vale df?`,0.2*n+0.4,[0.2*n,0.4*n,0.2*n-0.4],'df=2n×0,1+2×0,2.']],
    ['Ricerca Operativa per ICT','ModAll_Mercatorum.pdf','Risorsa',n=>[`Due prodotti x=${n}, y=2 consumano 3x+2y ore; capacità ${4*n+9}. Slack?`,n+5,[n+9,4,0],'Capacità meno consumo: (4n+9)−(3n+4). ']],
    ['Ricerca Operativa per ICT','IntEcoDua_Mercatorum.pdf','Prezzo ombra',n=>[`Prezzo ombra 4, risorsa aumentata di ${n} unità nel range di validità. Variazione obiettivo?`,4*n,[n,2*n,4+n],'Si moltiplica il prezzo marginale per la variazione della capacità.']],
    ['Ricerca Operativa per ICT','Reti_di_attività_e_CPM_Mercatorum.pdf','CPM',n=>[`Attività con predecessori che terminano a ${n} e ${n+3}, durata 4. Fine minima?`,n+7,[n+4,n+3,n+11],'ES=max dei fini, EF=ES+durata.']],
    ['Ricerca Operativa per ICT','Problema_del_massimo_flusso_Mercatorum.pdf','Tagli',n=>[`Un taglio contiene tre archi uscenti con capacità ${n},${n+1},${n+2}. Capacità totale?`,3*n+3,[3*n,n+3,n+2],'Capacità del taglio è la somma delle capacità uscenti.']],
    ['Economia aziendale','RettiRateiPassi_Mercatorum.pdf','Rateo',n=>[`Interessi annuali ${n*120} euro pagabili dopo chiusura, maturati 3 mesi. Rateo passivo in euro?`,n*30,[n*120,n*90,n*10],'Tre dodicesimi dell’importo annuale.']],
    ['Economia aziendale','RettiRiscoAtti_Mercatorum.pdf','Risconto',n=>[`Premio annuale ${n*120} euro pagato il 1 settembre. Risconto attivo al 31 dicembre?`,n*80,[n*40,n*120,n*10],'Otto mesi appartengono al nuovo esercizio.']],
    ['Economia aziendale','RettiSvaluCredi_Mercatorum.pdf','Ammortamento',n=>[`Bene acquistato a ${n*1000} euro, residuo nullo, vita 5 anni. Quota lineare annuale in euro?`,n*200,[n*1000,n*500,n*100],'Costo ammortizzabile diviso cinque.']],
    ['Economia aziendale','RettiRimaMate_Mercatorum.pdf','Consumo',n=>[`Iniziali ${n*100}, acquisti ${n*600}, finali ${n*200}. Consumi in euro?`,n*500,[n*700,n*900,n*300],'Iniziali+acquisti−finali.']],
    ['Economia aziendale','AlieImmoRite_Mercatorum.pdf','Dismissione',n=>[`Costo storico ${n*1000}, fondo ${n*700}, prezzo netto ${n*400}. Plusvalenza in euro?`,n*100,[n*400,n*300,-n*100],'Prezzo meno valore contabile netto.']]
  ];
  const format = number => String(Math.round(number * 100) / 100).replace('.', ',');
  for(const [subject,source,topic,make] of cases){
    const lesson=LESSONS.find(l=>l.subject===subject&&l.file===source);
    if(!lesson)throw Error('Dispensa per esercizio non trovata: '+source);
    for(let n=3;n<=8;n++){
      const [question,answer,wrong,explanation]=make(n);
      if(!Number.isFinite(answer))throw Error(question);
      const options=[format(answer),...wrong.map(format)];
      if(new Set(options).size!==4)continue;
      BANK.push({id:'num-'+subject+'-'+source+'-'+n,subject,topic,source,question,options,correct:0,explanation:explanation+' Risultato: '+format(answer)+'.'});
    }
  }
}
