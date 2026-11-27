import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { AlertTriangle, BookOpen, Calendar, Check, Copy, EyeOff, Info, Mail, Network, Router, ShieldCheck, Star, Unlock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/Header";
import BackToHomeButton from "@/components/BackToHomeButton";
import Footer from "@/components/Footer";
import { fritzboxDnsMeta as meta, shortAnswer, preparation, howToSteps, providers, pitfalls, serviceOffer, fritzboxFaq, sources } from "@/lib/fritzbox-dns";

const CopyValue = ({ value }: { value: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
      else {
        const area = document.createElement("textarea");
        area.value = value; document.body.appendChild(area); area.select();
        document.execCommand("copy"); area.remove();
      }
      setCopied(true);
    } catch { /* Kopieren nicht möglich – Wert bleibt sichtbar und markierbar */ }
  };
  return (
    <div className="flex items-stretch gap-2 my-2">
      <code className="flex-1 min-w-0 break-all bg-muted border border-border rounded-md px-3 py-2 font-mono text-sm md:text-base select-all">{value}</code>
      <Button type="button" variant={copied ? "default" : "outline"} onClick={copy} className="h-auto min-h-11 shrink-0" aria-label={`${value} kopieren`}>
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}<span className="ml-2 hidden sm:inline">{copied ? "Kopiert" : "Kopieren"}</span>
      </Button>
    </div>
  );
};

const area = serviceOffer.areaServed;

const FritzboxDns = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={meta.url} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={meta.url} />
      <meta property="og:type" content="article" />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Article", "@id": `${meta.url}#article`, headline: meta.headline, description: meta.description, datePublished: meta.datePublished, dateModified: meta.dateModified, inLanguage: "de", mainEntityOfPage: meta.url, author: { "@type": "Person", name: meta.author, url: "https://neuhaus-it.de/" }, publisher: { "@id": "https://neuhaus-it.de/#business" } },
          { "@type": "HowTo", "@id": `${meta.url}#anleitung`, name: "FRITZ!Box auf DNS over TLS mit UncensoredDNS umstellen", step: howToSteps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.values ? `${s.text} ${s.values.join(", ")}` : s.text, url: `${meta.url}#schritt-${i + 1}` })) },
          { "@type": "FAQPage", "@id": `${meta.url}#faq`, mainEntity: fritzboxFaq.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
          { "@type": "Service", "@id": `${meta.url}#service`, name: serviceOffer.name, serviceType: "DNS-Härtung", url: meta.url, provider: { "@type": "LocalBusiness", "@id": "https://neuhaus-it.de/#business", name: "Neuhaus-IT (Inh. Till Neuhaus)", url: "https://neuhaus-it.de", address: { "@type": "PostalAddress", streetAddress: "Erinstraße 7", postalCode: "44575", addressLocality: "Castrop-Rauxel", addressCountry: "DE" } }, areaServed: [{ "@type": "Place", name: area[0] }, { "@type": "Country", name: "Deutschland" }] },
        ],
      })}</script>
    </Helmet>
    <BackToHomeButton />
    <Header />
    <main>
      <section className="px-4 py-12 md:py-16" aria-labelledby="dns-title">
        <div className="max-w-4xl mx-auto text-center">
          <Router className="h-12 w-12 text-accent mx-auto mb-5" aria-hidden="true" />
          <p className="text-base font-semibold mb-4">Anleitung · Neuhaus-IT · Castrop-Rauxel</p>
          <h1 id="dns-title" className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent drop-shadow-sm">{meta.headline}</h1>
          <p className="text-lg md:text-xl leading-relaxed mb-6">Wie Sie Ihre FRITZ!Box mit DNS over TLS auf einen unabhängigen, unzensierten DNS-Server umstellen – Schritt für Schritt oder von mir eingerichtet.</p>
          <p className="text-sm mb-8">Stand: <time dateTime={meta.dateModified}>{meta.displayDate}</time> · Autor: {meta.author}, Neuhaus-IT</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" asChild className="h-auto min-h-12 py-3 whitespace-normal text-base"><a href="#anleitung"><BookOpen className="h-5 w-5 mr-2 shrink-0" />Anleitung lesen</a></Button>
            <Button size="lg" variant="outline" asChild className="h-auto min-h-12 py-3 whitespace-normal text-base"><Link to="/terminbuchungen"><Calendar className="h-5 w-5 mr-2 shrink-0" />Einrichtung anfragen</Link></Button>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12" aria-labelledby="short-title">
        <div className="max-w-4xl mx-auto border-l-4 border-accent bg-secondary p-6">
          <h2 id="short-title" className="text-xl font-bold mb-3">Kurz gesagt</h2>
          <p className="text-lg leading-relaxed">{shortAnswer}</p>
        </div>
      </section>

      <section className="px-4 py-12" aria-labelledby="what-title">
        <div className="max-w-6xl mx-auto">
          <h2 id="what-title" className="text-3xl font-bold text-center mb-4">Was ist DNS – und warum ist es wichtig?</h2>
          <p className="text-lg text-center mb-10 max-w-3xl mx-auto">DNS (Domain Name System) ist das Telefonbuch des Internets: Es übersetzt Namen wie heise.de in die Adressen, die Ihre Geräte zum Verbinden brauchen. „DNS over TLS“ (DoT) verschlüsselt diese Abfragen.</p>
          <div className="grid md:grid-cols-3 gap-6">{[
            { icon: EyeOff, title: "Privatsphäre", text: "Ohne Verschlüsselung kann jede Stelle auf dem Weg mitlesen, welche Seiten aufgerufen werden. DNS over TLS verschlüsselt diese Anfragen." },
            { icon: Unlock, title: "Keine Sperrlisten", text: "Die DNS-Server der Internetanbieter in Deutschland setzen Sperren der „Clearingstelle Urheberrecht im Internet“ (CUII) um. Ein unabhängiger Resolver – also ein DNS-Server, der Namen auflöst – beantwortet Anfragen ohne solche Listen." },
            { icon: Network, title: "Zuverlässigkeit", text: "Ein falsch eingetragener oder abgeschalteter DNS-Server (z. B. ein alter Raspberry Pi mit Pi-hole) bremst jede Verbindung aus oder legt das Internet lahm." },
          ].map(({ icon: Icon, title, text }) => <article key={title} className="bg-card border border-border rounded-lg p-6"><Icon className="h-8 w-8 text-accent mb-4" aria-hidden="true" /><h3 className="text-xl font-semibold mb-3">{title}</h3><p className="text-base leading-relaxed">{text}</p></article>)}</div>
        </div>
      </section>

      <section className="px-4 py-12 bg-secondary" aria-labelledby="provider-title">
        <div className="max-w-4xl mx-auto">
          <h2 id="provider-title" className="text-3xl font-bold mb-2">Welcher DNS-Anbieter? Meine Auswahl</h2>
          <p className="text-base mb-8">Stand November 2026</p>
          <div className="space-y-4">{providers.map(p => (
            <article key={p.name} className={`bg-card border rounded-lg p-5 ${p.recommended ? "border-accent border-2" : "border-border"}`}>
              <h3 className="text-lg font-semibold flex flex-wrap items-center gap-2">{p.name}{p.recommended && <span className="inline-flex items-center gap-1 text-sm bg-accent text-accent-foreground rounded px-2 py-0.5"><Star className="h-3.5 w-3.5" aria-hidden="true" />Empfehlung</span>}</h3>
              <p className="text-base leading-relaxed mt-2">{p.text}</p>
            </article>
          ))}</div>
        </div>
      </section>

      <section id="anleitung" className="scroll-mt-24 px-4 py-12" aria-labelledby="guide-title">
        <div className="max-w-4xl mx-auto">
          <h2 id="guide-title" className="text-3xl font-bold mb-6">Anleitung: DNS over TLS in der FRITZ!Box einrichten</h2>
          <div className="bg-secondary rounded-lg p-5 mb-8"><p className="text-base"><strong>Vorher:</strong> {preparation}</p></div>
          <ol className="space-y-6">{howToSteps.map((s, i) => (
            <li key={s.name} id={`schritt-${i + 1}`} className="scroll-mt-24 flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">{i + 1}</span>
              <div className="min-w-0 flex-1"><h3 className="text-xl font-semibold mb-2">{s.name}</h3><p className="text-base leading-relaxed">{s.text}</p>{s.values?.map(v => <CopyValue key={v} value={v} />)}</div>
            </li>
          ))}</ol>
          <div role="alert" className="mt-10 border-2 border-destructive bg-destructive/10 rounded-lg p-5 flex gap-3"><AlertTriangle className="h-6 w-6 text-destructive shrink-0 mt-0.5" aria-hidden="true" /><p className="text-base leading-relaxed"><strong>Wichtig:</strong> Ohne Rückfall auf unverschlüsselte Server gibt es kein Internet, wenn die verschlüsselten Server nicht erreichbar sind. Ändern Sie die Einstellungen nicht aus der Ferne über eine VPN-Verbindung, die über dieselbe FRITZ!Box läuft – Sie könnten sich aussperren. Rückweg: Haken bei „Verschlüsselte Namensauflösung“ entfernen und übernehmen.</p></div>
          <div className="mt-4 border border-border bg-secondary rounded-lg p-5 flex gap-3"><Info className="h-6 w-6 text-primary shrink-0 mt-0.5" aria-hidden="true" /><p className="text-base leading-relaxed">Der DNS-Filter der FRITZ!Box (Werbe- und Schadsoftware-Filter) arbeitet unabhängig davon weiter.</p></div>
        </div>
      </section>

      <section className="px-4 py-12 bg-secondary" aria-labelledby="pitfalls-title">
        <div className="max-w-4xl mx-auto"><h2 id="pitfalls-title" className="text-3xl font-bold mb-6">Häufige Stolpersteine</h2><ul className="space-y-4">{pitfalls.map(p => <li key={p} className="flex gap-3 text-base leading-relaxed"><AlertTriangle className="h-5 w-5 mt-1 shrink-0 text-accent" aria-hidden="true" /><span>{p}</span></li>)}</ul></div>
      </section>

      <section className="px-4 py-12" aria-labelledby="offer-title">
        <div className="max-w-4xl mx-auto bg-card border-2 border-accent rounded-lg p-6 md:p-8">
          <ShieldCheck className="h-8 w-8 text-accent mb-4" aria-hidden="true" />
          <h2 id="offer-title" className="text-3xl font-bold mb-2">Lieber einrichten lassen?</h2>
          <p className="text-xl font-semibold mb-6">{serviceOffer.name}</p>
          <ul className="space-y-3 mb-6">{serviceOffer.items.map(item => <li key={item} className="flex gap-3 text-base"><Check className="h-5 w-5 mt-0.5 shrink-0 text-accent" aria-hidden="true" />{item}</li>)}</ul>
          <div className="space-y-3 text-base leading-relaxed mb-6">
            <p>Per <Link to="/fernwartung" className="underline underline-offset-4">Fernwartung</Link> oder vor Ort in Castrop-Rauxel und Umgebung.</p>
            <p>Kombinierbar mit dem Werbe- und Schadsoftware-Filter der FRITZ!Box (ab {serviceOffer.filterAddonFromPriceGross} € inkl. USt.).</p>
            <p>Für Unternehmen mit mehreren Standorten richte ich alle FRITZ!Boxen einheitlich ein und dokumentiere die Einstellungen.</p>
            <p className="font-semibold">Preis nach Aufwand, siehe <Link to="/preise" className="underline underline-offset-4">Preise</Link>.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button size="lg" asChild className="h-auto min-h-12 py-3 text-base"><Link to="/terminbuchungen"><Calendar className="h-5 w-5 mr-2" />Termin buchen</Link></Button>
            <Button size="lg" variant="outline" asChild className="h-auto min-h-12 py-3 text-base"><Link to="/kontakt-und-impressum"><Mail className="h-5 w-5 mr-2" />Kontakt</Link></Button>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 border-t border-border" aria-labelledby="faq-title">
        <div className="max-w-4xl mx-auto"><h2 id="faq-title" className="text-3xl font-bold mb-8">Häufige Fragen zu DNS over TLS</h2><Accordion type="single" collapsible>{fritzboxFaq.map((f, i) => <AccordionItem key={f.question} value={`faq-${i}`}><AccordionTrigger className="text-base md:text-lg text-left gap-4">{f.question}</AccordionTrigger><AccordionContent className="text-base leading-relaxed">{f.answer}</AccordionContent></AccordionItem>)}</Accordion></div>
      </section>

      <section className="px-4 py-12 bg-secondary" aria-labelledby="sources-title">
        <div className="max-w-4xl mx-auto">
          <h2 id="sources-title" className="text-2xl font-bold mb-4">Quellen</h2>
          <ul className="list-disc pl-6 space-y-2 text-base">{sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-4 break-words">{s.label}</a></li>)}</ul>
          <p className="text-base mt-8">Mehr zum Thema Unabhängigkeit: <Link to="/digital-souveraen" className="underline underline-offset-4">Digital souverän: Ihre Daten in Ihrer Hand</Link></p>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default FritzboxDns;
