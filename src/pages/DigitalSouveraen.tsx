import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Calendar, Cloud, Download, FileText, ShieldCheck } from "lucide-react";
import BackToHomeButton from "@/components/BackToHomeButton";
import Footer from "@/components/Footer";
import SubpageHero from "@/components/SubpageHero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { canonicalUrl } from "@/lib/routes";

const title = "Digital souverän: Ihre Daten in Ihrer Hand | Neuhaus-IT";
const description = "Handout zum Vortrag von Neuhaus-IT bei der Roadshow zur digitalen Sicherheit im Kreis Recklinghausen: Risiken von US-Hyperscalern, Rechtslage und Wege zu mehr digitaler Souveränität für kleine und mittlere Unternehmen.";

const handoutUrl = "/downloads/Neuhaus-IT_Handout_Digital-souveraen.pdf";

const keyPoints = [
  { title: "Monopolisierung und Abhängigkeit", text: "technisch wie kommerziell" },
  { title: "Wertschöpfung fließt ab", text: "in die USA statt in die Region" },
  { title: "Kontrollverlust", text: "der US CLOUD Act erlaubt US-Behörden Zugriff auf Daten, auch wenn diese in Europa gespeichert sind" },
  { title: "Unsichere Rechtslage", text: "Safe Harbor (2015) und Privacy Shield (2020) wurden vom Europäischen Gerichtshof für nichtig erklärt; gegen das aktuelle EU-US Data Privacy Framework läuft ein Verfahren, ein weiteres ist angekündigt" },
];

const DigitalSouveraen = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl("/digital-souveraen")} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl("/digital-souveraen")} />
    </Helmet>

    <BackToHomeButton />
    <main>
      <SubpageHero
        eyebrow="Roadshow zur digitalen Sicherheit im Kreis Recklinghausen · Oer-Erkenschwick · 24.11.2026"
        title="Digital souverän: Ihre Daten in Ihrer Hand"
        description="Vielen Dank für Ihr Interesse an meinem Vortrag. Hier können Sie das Handout mit allen wichtigen Punkten als PDF herunterladen."
        icon={<FileText className="w-16 h-16 text-primary" />}
        showActionButton={false}
      >
        <Button asChild variant="action" size="lg" className="gap-2 w-full sm:w-auto">
          <a href={handoutUrl} download>
            <Download className="w-5 h-5" />
            Handout herunterladen (PDF, 1 Seite)
          </a>
        </Button>
      </SubpageHero>

      <section className="container mx-auto px-4 py-12 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Die Kernpunkte</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {keyPoints.map(point => (
            <li key={point.title}>
              <Card className="h-full"><CardContent className="p-5">
                <h3 className="font-semibold mb-1">{point.title}</h3>
                <p className="text-muted-foreground">{point.text}</p>
              </CardContent></Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="rounded-lg border-2 border-primary bg-primary/5 p-6 md:p-8 text-center">
          <p className="text-xl md:text-2xl font-semibold">So viel Souveränität wie möglich, so wenig Abhängigkeit wie nötig.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 max-w-4xl">
        <ul className="grid gap-6 md:grid-cols-2">
          <li>
            <Card className="h-full"><CardContent className="flex h-full flex-col p-6">
              <ShieldCheck className="w-10 h-10 text-primary mb-3" />
              <h2 className="text-xl font-bold mb-2">Souveränitäts-Check – kostenlos</h2>
              <p className="text-muted-foreground mb-6">Ich schaue gemeinsam mit Ihnen, wo Ihre Daten liegen und wo Abhängigkeiten bestehen.</p>
              <Button asChild variant="action" size="lg" className="mt-auto gap-2 w-full sm:w-auto">
                <Link to="/souveraenitaets-check"><Calendar className="w-5 h-5" />Check anfragen</Link>
              </Button>
            </CardContent></Card>
          </li>
          <li>
            <Card className="h-full"><CardContent className="flex h-full flex-col p-6">
              <Cloud className="w-10 h-10 text-primary mb-3" />
              <h2 className="text-xl font-bold mb-2">Nextcloud-Testpaket – 149 € zzgl. USt.</h2>
              <p className="text-muted-foreground mb-6">3 Monate, bis zu 5 Personen. Bei Wechsel zur betreuten Lösung voll auf die Einrichtung angerechnet.</p>
              <Button asChild variant="outline" size="lg" className="mt-auto w-full sm:w-auto">
                <Link to="/terminbuchungen">Termin buchen</Link>
              </Button>
            </CardContent></Card>
          </li>
        </ul>
        <p className="text-center text-sm text-muted-foreground mt-4">Für Unternehmen bis ca. 50 IT-Arbeitsplätze.</p>
      </section>

      <section className="container mx-auto px-4 py-8 max-w-3xl">
        <p className="text-sm text-muted-foreground">
          Größere Unternehmen finden Unterstützung bei der Open Source Business Alliance (OSBA) – Bundesverband für digitale Souveränität e. V.
          {" "}<a href="https://osb-alliance.de" target="_blank" rel="noopener" className="text-primary underline">https://osb-alliance.de</a>,
          die öffentliche Verwaltung beim Zentrum für Digitale Souveränität (ZenDiS,{" "}
          <a href="https://zendis.de" target="_blank" rel="noopener" className="text-primary underline">https://zendis.de</a>).
        </p>
      </section>

      <section className="container mx-auto px-4 pb-12 pt-4 max-w-3xl">
        <p className="text-xs text-muted-foreground">Stand: 24.11.2026. Allgemeine Informationen, keine Rechtsberatung.</p>
      </section>
    </main>
    <Footer />
  </div>
);

export default DigitalSouveraen;
