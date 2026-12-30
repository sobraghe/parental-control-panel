> **Bozza privata, non ancora pubblicata.** Aspetta PlayGuard 1.5.0 e il funzionamento della connessione cifrata (TLS) sulla console.

# Pannello Parental Control

*[Read in English](README.md)*

**Un telecomando non ufficiale per [PlayGuard](https://github.com/boreale-labs/PlayGuard)** di [JigSawFr](https://github.com/JigSawFr): una pagina web per gestire il tempo di gioco su una Nintendo Switch modificata da qualsiasi dispositivo, telefono, tablet o computer.

![Tempo di oggi, limiti giornalieri e storico](docs/images/pannello.png)

*Dati di esempio.*

## Lavora insieme a PlayGuard

Questo pannello affianca PlayGuard e non è un controllo parentale a sé: **senza PlayGuard e il suo accesso remoto non fa niente.** Ogni parte ha il suo compito:

| Parte | Che cosa fa |
|---|---|
| **[PlayGuard](https://github.com/boreale-labs/PlayGuard)** di [JigSawFr](https://github.com/JigSawFr), sulla console | Applica i limiti, l'ora della nanna, i blocchi e il PIN. Riceve i comandi tramite il suo agente, Boréale. **Necessario** |
| **Questo pannello**, sul telefono o sul computer | Mostra i dati di PlayGuard e gli manda i tuoi comandi. Da solo non applica niente |
| **[Ask for Time](https://github.com/sobraghe/ask-for-time)**, sulla console | Permette a tuo figlio di chiedere altro tempo. Può solo chiedere: decidi tu dal pannello, e PlayGuard aggiunge il tempo. Facoltativa |

Le tre parti si parlano attraverso il tuo broker MQTT. Questo è un progetto indipendente: per domande e problemi di PlayGuard vai alla [sua pagina](https://github.com/boreale-labs/PlayGuard).

## Che cosa puoi fare

- Vedere quanto tempo resta e a che cosa si è giocato, oggi e negli ultimi 14 giorni.
- Aggiungere o togliere minuti, o fermare il gioco per oggi.
- Bloccare tutti i giochi con un pulsante.
- Cambiare i limiti giornalieri, l'ora della nanna, il profilo e il filtro per età.
- Gestire più console dalla stessa pagina.
- Ricevere come notifiche le richieste di altro tempo di tuo figlio, con l'app facoltativa [Ask for Time](https://github.com/sobraghe/ask-for-time).

![Una richiesta di altro tempo nel pannello e le impostazioni delle notifiche](docs/images/richieste.png)

Se internet non funziona i limiti restano attivi: sono salvati sulla console.

## Come funziona

```
Pannello (la tua pagina web)  <->  Broker MQTT (flespi)  <->  Agente Boréale (sulla console)
```

Il pannello è una sola pagina che gira nel browser. La carichi nel tuo spazio web. Il server la distribuisce e basta: non servono PHP o database e non riceve mai i tuoi dati.

Il token di accesso lo inserisci tu quando entri. Non è nella pagina né in questo repository.

## Provalo

Apri `panel/index.html` dal tuo spazio web e scegli **Guarda una demo**. Non servono né console né account.

## Installalo

Ti servono una Switch con Atmosphère e PlayGuard, l'agente Boréale, un account flespi (può bastare il piano gratuito) e uno spazio web in HTTPS.

**[Segui la guida](docs/GUIDE.it.md)**: spiega l'account, i due token limitati, la console e il primo accesso.

## Lingue

Italiano e inglese. Il pannello segue la lingua del browser e puoi cambiarla dalla pagina.

Per aggiungere una lingua, traduci [`src/languages/en.json`](src/languages/en.json) ed esegui `python build.py`.

## Da sapere

- Chi ha il token del pannello può comandare la console. Tienilo per te.
- Provato solo con flespi. Altri broker possono funzionare se accettano connessioni WebSocket cifrate all'indirizzo `/mqtt`.
- Il pannello non sostituisce PlayGuard: sulla console serve comunque.

## Crediti e licenza

- [PlayGuard](https://github.com/boreale-labs/PlayGuard) e [boreale-link](https://github.com/boreale-labs/boreale-link) di JigSawFr fanno il lavoro vero sulla console. Questo pannello non contiene il loro codice.
- [MQTT.js](https://github.com/mqttjs/MQTT.js) collega la pagina al broker. La sua licenza e quelle dei suoi componenti sono in [THIRD-PARTY.txt](panel/THIRD-PARTY.txt).

Il pannello è distribuito con [licenza MIT](LICENSE). È un progetto indipendente, non fatto né approvato da Nintendo, da Boréale o da flespi. Nintendo Switch è un marchio di Nintendo.
