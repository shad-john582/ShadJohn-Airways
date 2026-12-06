import { HeroSection } from '../sections/HeroSection';
import { FeaturedDestinationsSection } from '../sections/FeaturedDestinationsSection';
import { WhyFlySection } from '../sections/WhyFlySection';
import { CabinExperienceSection } from '../sections/CabinExperienceSection';
import { ExclusiveOffersSection } from '../sections/ExclusiveOffersSection';
import { TravelExperienceSection } from '../sections/TravelExperienceSection';
import { NewsletterSection } from '../sections/NewsletterSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedDestinationsSection />
      <WhyFlySection />
      <CabinExperienceSection />
      <ExclusiveOffersSection />
      <TravelExperienceSection />
      <NewsletterSection />
    </main>
  );
}
