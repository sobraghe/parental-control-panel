// Notifications of the "Ask for time" app. The console sends them encrypted; this file only shows them.
// It keeps no data and does not touch the network.
"use strict";
const TXT = {
  it: {ask: "{0} chiede altro tempo", ask0: "Richiesta di altro tempo", min: "Vorrebbe altri {0} minuti. Tocca per rispondere.", ora: "Vorrebbe un'altra ora. Tocca per rispondere.", on: "Notifiche attive", on1: "Qui arriveranno le richieste di {0}.", on0: "Qui arriveranno le richieste di altro tempo."},
  en: {ask: "{0} asks for more time", ask0: "Request for more time", min: "Would like {0} more minutes. Tap to answer.", ora: "Would like one more hour. Tap to answer.", on: "Notifications are on", on1: "Requests from {0} will arrive here.", on0: "Requests for more time will arrive here."},
  fr: {ask: "{0} demande plus de temps", ask0: "Demande de temps en plus", min: "Voudrait {0} minutes de plus. Touchez pour répondre.", ora: "Voudrait une heure de plus. Touchez pour répondre.", on: "Notifications activées", on1: "Les demandes de {0} arriveront ici.", on0: "Les demandes de temps arriveront ici."},
  de: {ask: "{0} fragt nach mehr Zeit", ask0: "Anfrage nach mehr Zeit", min: "Möchte {0} Minuten mehr. Zum Antworten tippen.", ora: "Möchte eine Stunde mehr. Zum Antworten tippen.", on: "Benachrichtigungen aktiv", on1: "Anfragen von {0} kommen hier an.", on0: "Anfragen nach mehr Zeit kommen hier an."},
  es: {ask: "{0} pide más tiempo", ask0: "Petición de más tiempo", min: "Quiere {0} minutos más. Toca para responder.", ora: "Quiere una hora más. Toca para responder.", on: "Notificaciones activadas", on1: "Aquí llegarán las peticiones de {0}.", on0: "Aquí llegarán las peticiones de más tiempo."},
  pt: {ask: "{0} pede mais tempo", ask0: "Pedido de mais tempo", min: "Quer mais {0} minutos. Toque para responder.", ora: "Quer mais uma hora. Toque para responder.", on: "Notificações ativas", on1: "Os pedidos de {0} vão chegar aqui.", on0: "Os pedidos de mais tempo vão chegar aqui."},
  nl: {ask: "{0} vraagt om meer tijd", ask0: "Verzoek om meer tijd", min: "Wil {0} minuten extra. Tik om te antwoorden.", ora: "Wil een uur extra. Tik om te antwoorden.", on: "Meldingen staan aan", on1: "Verzoeken van {0} komen hier binnen.", on0: "Verzoeken om meer tijd komen hier binnen."}
};
const L = TXT[new URL(self.location).searchParams.get("l")] || TXT.en, put = (t, x) => t.replace("{0}", () => x);
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {}; try { d = e.data.json(); } catch (x) {}
  let n = ""; try { n = decodeURIComponent(d.n || "").slice(0, 40); } catch (x) {}
  const c = /^[0-9a-f]{8}$/.test(d.c || "") ? d.c : "", on = d.t === "on", m = Number.isInteger(d.m) && d.m > 0 && d.m <= 180 ? d.m : 0;
  const title = on ? L.on : n ? put(L.ask, n) : L.ask0, body = on ? (n ? put(L.on1, n) : L.on0) : m === 60 ? L.ora : m ? put(L.min, m) : "";
  e.waitUntil(self.registration.showNotification(title, {body, tag: (on ? "on-" : "ask-") + c, renotify: true, requireInteraction: !on, icon: "icon-192.png", data: {c}}));
});
self.addEventListener("notificationclick", e => {
  e.notification.close(); const c = e.notification.data?.c || "";
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(l => {
    const w = l.find(x => x.url.startsWith(self.registration.scope));
    if (w) { w.postMessage({c}); return w.focus(); }
    return self.clients.openWindow("./" + (c ? "#c=" + c : ""));
  }));
});
