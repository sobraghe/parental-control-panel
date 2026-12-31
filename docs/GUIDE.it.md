# Parental Control: guida all'installazione

*[Read in English](GUIDE.md)*

Una pagina web per gestire da qualsiasi dispositivo (telefono, tablet o computer) i limiti di tempo impostati con [PlayGuard](https://github.com/boreale-labs/PlayGuard) su una Nintendo Switch con Atmosphère.

Puoi vedere quanto tempo resta e a cosa si è giocato, aggiungere o togliere minuti, fermare il gioco per oggi, bloccare tutti i giochi e cambiare i limiti e l'ora della nanna.

È un progetto indipendente: non è fatto né approvato da Nintendo, da Boréale o da flespi.

## Come funziona

```
Pannello (la tua pagina web)  <->  flespi (il broker)  <->  Agente Boréale (sulla console)
```

- La **console** invia a flespi il suo stato e riceve i comandi.
- **flespi** fa da tramite. È un servizio esterno, con un piano gratuito.
- Il **pannello** è una sola pagina. Funziona tutta nel browser: il server la distribuisce e basta, non riceve né conserva i dati.

Non devi aprire porte sul router. Il pannello funziona anche fuori casa.

## Che cosa ti serve

- Una Switch con Atmosphère e PlayGuard 1.4.0 o successivo già configurato, con il PIN impostato.
- L'**agente Boréale**, che tiene il collegamento anche quando PlayGuard è chiuso.
- Un account flespi.
- Per la pagina: niente, un account GitHub gratuito oppure uno spazio web in **HTTPS**. Il [passo 4](#4-scegli-dove-aprire-il-pannello) spiega le tre scelte.

## 1. Crea l'account flespi

1. Vai su [flespi.io](https://flespi.io) e registrati. Per iniziare basta il piano gratuito.
2. Proteggi bene l'account: chi entra nell'account può creare altri token.

flespi elimina gli account gratuiti rimasti inattivi per 60 giorni. Contano come attività anche i collegamenti della console e del pannello, quindi non devi rientrare apposta nel sito. Se la console resta spenta a lungo, apri ogni tanto il pannello.

Prima di iniziare, tieni presente che:

- Il piano gratuito di flespi serve a provare la piattaforma, ma se i suoi limiti bastano per il tuo uso personale puoi usarlo. Prima di iniziare controlla i [limiti attuali](https://flespi.com/kb/how-flespi-pricing-works#restrictions), che possono cambiare.
- Non c'è [garanzia di continuità del servizio](https://flespi.com/kb/how-flespi-pricing-works#sla): ogni tanto può non rispondere.
- Ogni famiglia usa **un solo account**, il proprio. Non aprirne altri per aggirare i limiti.

## 2. Crea i token

Un token è una chiave di accesso. Ne servono **due**, uno per la console e uno per il pannello.

**Perché due?** Ne basterebbe uno, ma con due è più facile rimediare se qualcosa va storto:

- **Perdi il telefono o lasci aperto l'accesso su un altro computer:** elimini il token del pannello e la console resta collegata.
- **Qualcuno scopre il token della console:** cambi solo quello e il pannello continua a funzionare. È il più esposto, perché è scritto in chiaro sulla scheda SD.
- **Vedi un accesso strano:** flespi mostra quando è stato usato ciascun token, quindi capisci da dove arriva.

Entrambi permettono di leggere i dati e mandare comandi, quindi vanno protetti allo stesso modo. Se il pannello lo usano più persone, crea un token per ciascuna: potrai togliere l'accesso a una sola.

**Non usare un token Master o Standard**, perché aprono molto più del necessario. Crea token **ACL**, che permettono solo quello che scrivi tu.

### Token della console

1. Nel menu a sinistra, accanto a **Tokens**, premi **+**.
2. Tra i modelli scegli **MQTT ACL token**. Durata (**TTL**, 1 anno) e tipo di accesso (**ACL**) sono già impostati.
3. In **Info** scrivi `console`.
4. Il modello contiene due regole di esempio. Apri ciascuna con la freccia e cambia il campo **Topic**, lasciando le **actions** come sono:

| Regola | Topic | Actions | A cosa serve |
|---|---|---|---|
| Prima | `boreale/#` | publish, subscribe | stato della console e comandi |
| Seconda | `homeassistant/status` | subscribe | l'agente la richiede per collegarsi, anche se non usi Home Assistant |

5. Premi **Save** e **copia subito la chiave**: flespi la mostra per intero una volta sola.

L'etichetta rossa **REST DENIED** è normale: il token vale solo per i messaggi.

La durata si conta dall'ultimo utilizzo, quindi un token in uso non scade.

### Token del pannello

Ripeti gli stessi passaggi, con due differenze:

- in **Info** scrivi `pannello`;
- lascia **solo la prima regola**, `boreale/#`, ed elimina la seconda con il cestino.

### Tieni al sicuro i token

- Non mandarli in chat, non pubblicarli e non metterli in una foto dello schermo.
- **Non condividere `config/boreale/link.conf`**: contiene il token della console in chiaro.
- Se un token finisce in mani sbagliate, eliminalo da flespi e creane uno nuovo.

## 3. Collega la console

1. In PlayGuard vai in **Connessioni › Componenti** e installa l'**agente Boréale**.
2. Vai in **Connessioni › Home Assistant › Collega questa console**. Il nome del menu è questo anche se non usi Home Assistant.
3. Inserisci:

| Campo | Valore |
|---|---|
| Indirizzo del broker | `mqtt.flespi.io` |
| Porta | `1883` |
| Utente | il token della console |
| Password | lascia vuoto |

4. Attiva **Connetti al broker**. Dopo qualche secondo lo stato diventa **Connesso**.
5. Imposta **Comandi ricevuti** su **Eseguili subito**. Con le altre scelte i comandi aspettano una conferma sulla console o vengono rifiutati.
6. Attiva **I comandi possono cambiare il tempo di gioco**.
7. Se non usi Home Assistant, puoi disattivare **Crea il dispositivo in Home Assistant**. Anche se lo lasci attivo il collegamento funziona: il token limitato non permette quel messaggio.

In **Dati pubblicati** scegli che cosa inviare. Se vuoi condividere il minimo, disattiva **Rete** e **Numero di serie**: al pannello non servono.

> **Attenzione: la porta 1883 non è cifrata.** Il token della console viaggia in chiaro fino a flespi, e chi controlla la rete può leggerlo. È un altro motivo per usare un token limitato e per non collegare la console a Wi-Fi pubblici. La porta cifrata 8883 al momento non resta collegata ([segnalazione](https://github.com/boreale-labs/PlayGuard/discussions/931)).

Il collegamento tra pannello e flespi, invece, è sempre cifrato.

## 4. Scegli dove aprire il pannello

Non serve un dominio. In tutti e tre i casi la pagina è la stessa, non contiene token e manda il tuo token solo a flespi, con un collegamento cifrato.

### A. Usa il pannello già pronto

Apri **<https://sobraghe.github.io/parental-control-panel/>**. Non c'è niente da installare e mostra sempre l'ultima versione stabile.

Affidi a questa pagina il token del pannello: chi la pubblica può modificarla, e una versione nuova arriva subito a tutti. Se preferisci decidere tu, scegli B o C.

### B. Fai una copia tua su GitHub

Serve un account GitHub gratuito.

1. Nella [pagina del progetto](https://github.com/sobraghe/parental-control-panel) premi **Fork**, poi **Create fork**.
2. Nella tua copia apri **Settings › Pages**.
3. In **Build and deployment** scegli **Deploy from a branch**, poi il ramo **main** e la cartella **/ (root)**. Premi **Save**.
4. Dopo qualche minuto apri `https://TUO-NOME.github.io/parental-control-panel/panel/`, con il tuo nome GitHub al posto di `TUO-NOME`.

L'indirizzo è pubblico, ma chi lo apre senza un token vede solo la richiesta di accesso e la demo. Per aggiornare, premi **Sync fork** nella tua copia quando esce una nuova versione stabile.

### C. Caricalo nel tuo spazio web

1. Dall'[ultima versione](https://github.com/sobraghe/parental-control-panel/releases/latest) scarica `parental-control-panel.zip` ed estrai la cartella `panel`.
2. Caricala nel tuo spazio web, per esempio in `https://iltuosito.it/panel/`.
3. Apri l'indirizzo e controlla che inizi con `https://`.

Se poi cambi indirizzo, entra di nuovo e riattiva le notifiche: ogni indirizzo ha le sue.

## 5. Primo accesso

1. Premi **Guarda una demo** se vuoi prima provare senza console.
2. Inserisci il **token del pannello**.
3. Spunta **Ricorda su questo dispositivo** solo su un dispositivo tuo e bloccato da un codice: il token resta salvato in quel browser.
4. Premi **Collegati**.

La lingua segue quella del browser. Puoi cambiarla nella schermata di accesso o in **Avanzate › Collegamento**.

Per averlo a portata di mano, aggiungi la pagina alla schermata iniziale o ai preferiti.

### Prova che funzioni

Con la console accesa e un limite impostato per oggi, aggiungi 5 minuti. In **Avanzate › Ultimi comandi** deve comparire **eseguito**.

## 6. Lascia che tuo figlio chieda altro tempo (facoltativo)

Con l'app [Ask for Time](https://github.com/sobraghe/ask-for-time) sulla console, tuo figlio può chiedere altri minuti e tu rispondi dal telefono.

1. Installa l'app sulla console, come spiega la sua pagina.
2. Dal telefono apri **Avanzate › Richieste di altro tempo** e tocca **Attiva le notifiche su questo dispositivo**. Su iPhone e iPad, prima aggiungi il pannello alla schermata Home (in Safari: Condividi › Aggiungi alla schermata Home), aprilo da lì e inserisci di nuovo il token.
3. Lascia aperto il pannello e avvia una volta l'app sulla console. Arriva una notifica di conferma.

Quando arriva una richiesta, tocca la notifica. Il pannello propone i minuti chiesti: puoi darne di più o di meno, oppure rifiutare.

Per le notifiche serve il file `sw.js` accanto a `index.html`. La console le manda cifrate: Google, Apple o Mozilla le consegnano ma non possono leggerle.

## Da sapere

- **Se flespi o internet non funzionano, i limiti restano attivi:** sono salvati sulla console e li applica lei. Finché il collegamento non torna, però, non vedi dati aggiornati e non puoi mandare comandi.
- **Console spenta o in standby:** il pannello mostra gli ultimi dati. I comandi del momento, come aggiungere tempo o fermare il gioco, scadono dopo un po' (30 minuti, se non hai cambiato l'impostazione). Le modifiche ai limiti, invece, aspettano e valgono appena la console si ricollega.
- **Brevi interruzioni:** ogni tanto flespi riavvia i suoi server. La console e il pannello si ricollegano da soli in pochi secondi.
- **Modalità aereo:** la console esce dalla rete e i comandi non arrivano.
- **PlayGuard aperto:** mentre è aperto il controllo parentale è sospeso. Chiudilo quando hai finito.
- **Limiti:** aggiungere o togliere minuti cambia il limite di quel giorno della settimana. Il pannello te lo ricorda e ti offre **Ripristina**.
- **Più console:** usa lo stesso token. Compaiono tutte nello stesso pannello. In **Avanzate › Nome della console nel pannello** puoi dare a ciascuna un nome tuo, che ritrovi su ogni dispositivo.
- **Chi ha il token del pannello comanda la console.** Dallo solo a chi deve gestirla.

## Se qualcosa non va

| Che cosa vedi | Che cosa controllare |
|---|---|
| Token non corretto o scaduto | Che sia copiato per intero e che esista ancora in flespi |
| Il broker non permette a questo token di leggere… | La regola `boreale/#`, con publish **e** subscribe |
| Sei collegato al broker, ma non arrivano dati da nessuna console | Che in PlayGuard lo stato sia Connesso e che il prefisso (`boreale`) sia lo stesso nel pannello, sulla console e nelle regole dei token |
| La console non si collega | La regola `homeassistant/status`, la porta e il Wi-Fi |
| I comandi aspettano una conferma | **Comandi ricevuti** su **Eseguili subito** |
| Il comando risulta non eseguito | **I comandi possono cambiare il tempo di gioco** attivo |

## Usare un altro broker

Il pannello ha bisogno di un broker MQTT che accetti anche le connessioni **WebSocket cifrate (WSS)** all'indirizzo `/mqtt`. Nella schermata di accesso apri **Avanzate** e cambia indirizzo, porta, password e prefisso. Provato solo con flespi.

## Rimuovere tutto

1. Nel pannello, con la console spenta: **Avanzate › Rimuovi questa console**, per cancellare i suoi dati da flespi.
2. Poi **Esci**, che cancella il token da quel dispositivo.
3. In PlayGuard disattiva il collegamento.
4. In flespi elimina i due token.
5. Se hai fatto una copia del pannello, eliminala dal tuo spazio web o da GitHub.

I limiti già impostati sulla console restano.
