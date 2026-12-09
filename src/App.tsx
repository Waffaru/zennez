import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesLedger } from './components/ServicesLedger';
import { StatutoryDiagnostics } from './components/StatutoryDiagnostics';
import { OperatingPrinciple } from './components/OperatingPrinciple';
import { ContactRfq } from './components/ContactRfq';
import { CredentialsStrip } from './components/CredentialsStrip';
import { Footer } from './components/Footer';
import { ProcedureDialog } from './components/ProcedureDialog';

export function App() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Muuntamohuolto',
  ]);
  const [procedureOpen, setProcedureOpen] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const jumpToContactWithService = (service?: string) => {
    if (service) {
      setSelectedServices((prev) =>
        prev.includes(service) ? prev : [...prev, service]
      );
    }
    const target = document.getElementById('yhteydenotto');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <a
        href="#sisalto"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Siirry pääsisältöön
      </a>

      <Header onRequestSurvey={() => jumpToContactWithService()} />

      <main id="sisalto" className="w-full">
        <Hero
          onRequestPlan={() => jumpToContactWithService('Muuntamohuolto')}
          onOpenProcedure={() => setProcedureOpen(true)}
        />
        <ServicesLedger
          onSelectService={(service) => jumpToContactWithService(service)}
        />
        <StatutoryDiagnostics
          onRequestStatutory={() => jumpToContactWithService('Sähkökäytönjohto')}
        />
        <OperatingPrinciple />
        <ContactRfq
          selectedServices={selectedServices}
          onToggleService={toggleService}
        />
        <CredentialsStrip />
      </main>

      <Footer />

      <ProcedureDialog
        open={procedureOpen}
        onClose={() => setProcedureOpen(false)}
        onRequestSurvey={() => jumpToContactWithService('Muuntamohuolto')}
      />
    </>
  );
}
