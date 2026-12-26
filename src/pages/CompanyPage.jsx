import { Navbar } from '../components/layout/Navbar.jsx';
import { Footer } from '../components/layout/Footer.jsx';
import { WorkMarquee } from '../components/ui/WorkMarquee.jsx';
import { CompanyHero } from '../components/company/CompanyHero.jsx';
import { CompanyIntro } from '../components/company/CompanyIntro.jsx';
import { WhatIsFunngro } from '../components/company/WhatIsFunngro.jsx';
import { HowItWorks } from '../components/company/HowItWorks.jsx';
import { FeaturesBento } from '../components/company/FeaturesBento.jsx';
import { CollaborationSection } from '../components/company/CollaborationSection.jsx';
import { SharkTankSection } from '../components/company/SharkTankSection.jsx';
import { CompanyFaq } from '../components/company/CompanyFaq.jsx';
import { CompanyFinalCta } from '../components/company/CompanyFinalCta.jsx';
import { COMPANY_NAV, COMPANY_WORK_TYPES } from '../data/company.js';

export default function CompanyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar nav={COMPANY_NAV} variant="company" />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <CompanyHero />
        <WorkMarquee items={COMPANY_WORK_TYPES} />
        <CompanyIntro />
        <WhatIsFunngro />
        <HowItWorks />
        <FeaturesBento />
        <CollaborationSection />
        <SharkTankSection />
        <CompanyFaq />
        <CompanyFinalCta />
      </main>
      <Footer variant="company" />
    </div>
  );
}
