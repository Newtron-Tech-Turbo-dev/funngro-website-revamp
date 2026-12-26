import { Navbar } from '../components/layout/Navbar.jsx';
import { Footer } from '../components/layout/Footer.jsx';
import { WorkMarquee } from '../components/ui/WorkMarquee.jsx';
import { TeenHero } from '../components/teen/TeenHero.jsx';
import { TeenWhy } from '../components/teen/TeenWhy.jsx';
import { TeenHowItWorks } from '../components/teen/TeenHowItWorks.jsx';
import { TeenOpportunities } from '../components/teen/TeenOpportunities.jsx';
import { TeenBenefits } from '../components/teen/TeenBenefits.jsx';
import { TeenPath } from '../components/teen/TeenPath.jsx';
import { TeenGettingStarted } from '../components/teen/TeenGettingStarted.jsx';
import { TeenFaq } from '../components/teen/TeenFaq.jsx';
import { TeenFinalCta } from '../components/teen/TeenFinalCta.jsx';
import { TEEN_NAV, TEEN_TICKER } from '../data/teen.js';

export default function TeenPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar nav={TEEN_NAV} variant="teen" />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <TeenHero />
        <WorkMarquee
          items={TEEN_TICKER}
          label="Projects teens explore on Funngro"
          ariaLabel="Kinds of projects teens can explore on Funngro"
        />
        <TeenWhy />
        <TeenHowItWorks />
        <TeenOpportunities />
        <TeenBenefits />
        <TeenPath />
        <TeenGettingStarted />
        <TeenFaq />
        <TeenFinalCta />
      </main>
      <Footer variant="teen" />
    </div>
  );
}
