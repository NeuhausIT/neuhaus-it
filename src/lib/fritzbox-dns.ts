export const fritzboxDnsMeta = {
  path: "/fritzbox-dns-over-tls",
  url: "https://neuhaus-it.de/fritzbox-dns-over-tls",
  title: "FRITZ!Box: verschlüsseltes DNS ohne Zensur einrichten (DNS over TLS) – Neuhaus-IT",
  headline: "FRITZ!Box: verschlüsseltes DNS ohne Zensur einrichten",
  description: "Schritt-für-Schritt-Anleitung: FRITZ!Box auf verschlüsseltes, unzensiertes DNS umstellen – mit UncensoredDNS per DNS over TLS. Oder Sie lassen es einrichten: Neuhaus-IT, Castrop-Rauxel.",
  datePublished: "2026-11-27",
  dateModified: "2026-11-27",
  displayDate: "27. November 2026",
  author: "Till Neuhaus",
};

export const shortAnswer = "In der FRITZ!Box lässt sich unter Internet → Zugangsdaten → DNS-Server die verschlüsselte Namensauflösung (DNS over TLS) aktivieren. Als unabhängigen, unzensierten Anbieter empfiehlt Neuhaus-IT UncensoredDNS aus Dänemark mit den Auflösungsnamen anycast.uncensoreddns.org und unicast.uncensoreddns.org. Wichtig: Zertifikatsprüfung erzwingen und den Rückfall auf unverschlüsselte und öffentliche DNS-Server abschalten.";

export const dnsSettings = {
  resolverNames: ["anycast.uncensoreddns.org", "unicast.uncensoreddns.org"],
  bootstrapV4: ["9.9.9.9", "149.112.112.112"],
  bootstrapV6: ["2620:fe::fe", "2620:fe::9"],
  expectedServers: ["91.239.100.100", "89.233.43.71", "2001:67c:28a4::", "2a01:3a0:53:53::"],
  testCommand: "dig +tls @91.239.100.100 heise.de +short",
  publicFallback: false,
  edns0: false,
  dotEnabled: true,
  enforceCertificateCheck: true,
  unencryptedFallback: false,
  minFritzOs: "7.20",
};

export const preparation = "Einstellungen der FRITZ!Box sichern (System → Sicherung) und FRITZ!OS aktualisieren.";

export type HowToStep = { name: string; text: string; values?: string[] };

export const howToSteps: HowToStep[] = [
  { name: "Optional testen (für Fortgeschrittene, Linux/macOS)", text: "Der Befehl muss eine IP-Adresse liefern. Hinweis: In meinem Test vom 27.11.2026 hat UncensoredDNS nur verschlüsselt (Port 853) geantwortet, nicht auf dem klassischen Port 53.", values: [dnsSettings.testCommand] },
  { name: "FRITZ!Box-Oberfläche öffnen", text: "Öffnen Sie Internet → Zugangsdaten → Registerkarte „DNS-Server“." },
  { name: "DNSv4-Server eintragen", text: "Wählen Sie „Andere DNSv4-Server verwenden“. Diese Quad9-Adressen dienen nur als Starthilfe, damit die FRITZ!Box die Namen der verschlüsselten Server findet.", values: dnsSettings.bootstrapV4 },
  { name: "DNSv6-Server eintragen", text: "Wählen Sie „Andere DNSv6-Server verwenden“.", values: dnsSettings.bootstrapV6 },
  { name: "Rückfall auf öffentliche DNS-Server ausschalten", text: "Schalten Sie „Bei DNS-Störungen auf öffentliche DNS-Server zurückgreifen“ aus. Sonst weicht die Box bei Störungen still auf fremde, unverschlüsselte Server aus." },
  { name: "EDNS0 ausgeschaltet lassen", text: "„MAC-Adresse und Namen des anfragenden Netzwerkgeräts übermitteln“ (EDNS0) bleibt ausgeschaltet. So erfährt der DNS-Server nicht, welches Gerät fragt." },
  { name: "DNS over TLS aktivieren", text: "„Verschlüsselte Namensauflösung im Internet“ aktivieren, „Zertifikatsprüfung erzwingen“ aktivieren, „Fallback auf unverschlüsselte Namensauflösung“ deaktivieren." },
  { name: "Auflösungsnamen eintragen", text: "Tragen Sie je eine Zeile ein und klicken Sie auf „Übernehmen“.", values: dnsSettings.resolverNames },
  { name: "Ergebnis prüfen", text: "Unter Internet → Online-Monitor → „Genutzte DNS-Server“ müssen diese Adressen mit „verschlüsselt mit DoT“ erscheinen.", values: dnsSettings.expectedServers },
  { name: "Neustart-Test vor Ort", text: "Klicken Sie im Online-Monitor auf „Neu verbinden“. Prüfen Sie danach unter System → Ereignisse, dass keine Meldung zu fehlenden verschlüsselten DNS-Servern erscheint." },
];

export const providers = [
  { name: "UncensoredDNS (Dänemark)", text: "Seit 2009, ausdrücklich unzensiert, DNS over TLS und DNS over HTTPS. Hinweis: im Kern von einer Person betrieben – deshalb die Ereignisse der FRITZ!Box im Blick behalten.", recommended: true },
  { name: "Mullvad DNS", text: "Der öffentliche verschlüsselte DNS-Dienst wurde laut Mullvad am 2. November 2026 eingestellt.", recommended: false },
  { name: "Quad9 (Schweiz, Stiftung)", text: "Datenschutzfreundlich, wird aber wiederholt per Gericht zu Sperren verpflichtet (zuletzt in Frankreich). Gut geeignet als Starthilfe (siehe Anleitung).", recommended: false },
  { name: "DNS4EU", text: "Von der EU gefördert – für das Ziel „ohne staatliche Beteiligung“ daher nicht erste Wahl.", recommended: false },
  { name: "DNS-Server des Internetanbieters", text: "Setzen die Sperren der CUII um.", recommended: false },
];

export const pitfalls = [
  "Smartphones mit „Privates DNS“ (Android) oder Browser mit „Sicheres DNS“ (DNS over HTTPS) umgehen die FRITZ!Box.",
  "Geräte mit fest eingetragenem DNS-Server (z. B. alter Pi-hole, Smart-TV).",
  "Ein Router als DNS-Server eines zweiten Standorts über VPN: Fällt das Gerät aus, fällt DNS aus.",
];

export const serviceOffer = {
  name: "DNS-Härtung für die FRITZ!Box",
  items: [
    "Bestandsaufnahme der DNS-Einstellungen und Portfreigaben",
    "Sicherung der Einstellungen",
    "FRITZ!OS-Update",
    "Umstellung auf verschlüsseltes, unzensiertes DNS",
    "Prüfung von Smartphones und Browsern",
    "Test und kurze Dokumentation",
  ],
  filterAddonFromPriceGross: 49,
  ownPrice: null,
  areaServed: ["Castrop-Rauxel und Umgebung", "Deutschland (per Fernwartung)"],
};

export const fritzboxFaq = [
  { question: "Ist es erlaubt, einen anderen DNS-Server zu verwenden?", answer: "Ja. Sie können in Ihrem Router frei wählen, welchen DNS-Server Sie nutzen." },
  { question: "Wird mein Internet langsamer?", answer: "In der Regel nicht spürbar. Die Verschlüsselung kostet nur wenige Millisekunden; die FRITZ!Box speichert Antworten zwischen." },
  { question: "Was passiert, wenn UncensoredDNS ausfällt?", answer: "Dann löst die FRITZ!Box keine Namen mehr auf. Rückweg: Haken bei „Verschlüsselte Namensauflösung“ entfernen; die Box nutzt dann die eingetragenen Quad9-Adressen." },
  { question: "Warum nicht einfach Google oder Cloudflare?", answer: "Beide sind große US-Konzerne. Wer Wert auf Unabhängigkeit und digitale Souveränität legt, wählt einen kleinen, unabhängigen Anbieter in Europa." },
  { question: "Warum nicht Mullvad DNS?", answer: "Mullvad hat seinen öffentlichen verschlüsselten DNS-Dienst am 2. November 2026 eingestellt." },
  { question: "Funktioniert das mit jeder FRITZ!Box?", answer: `Mit allen aktuellen Modellen mit FRITZ!OS ab Version ${dnsSettings.minFritzOs}. Bei Kabel-Boxen vom Anbieter können einzelne Menüs fehlen.` },
  { question: "Schützt mich das vor Werbung und Schadsoftware?", answer: "Nein, dafür ist der DNS-Filter der FRITZ!Box zuständig. Beides lässt sich kombinieren." },
];

export const sources = [
  { label: "AVM-Hilfe „DNS-Server“", url: "https://service.avm.de/help/en/FRITZ-Box-6690-Cable/019p2/hilfe_internet_dnsserver" },
  { label: "UncensoredDNS", url: "https://blog.uncensoreddns.org/about/" },
  { label: "Mullvad, Hinweis zur Einstellung des öffentlichen DNS", url: "https://mullvad.net/en/help/dns-over-https-and-dns-over-tls" },
  { label: "Empfehlungen von PrivacyGuides zu DNS", url: "https://www.privacyguides.org/de/dns/" },
  { label: "netzpolitik.org zu Quad9 und Sony", url: "https://netzpolitik.org/2023/erfolg-fuer-quad9-dns-anbieter-doch-nicht-fuer-urheberrechtsverletzungen-verantwortlich/" },
];
