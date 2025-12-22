import Hero from '@/components/sections/Hero';
import WhyWeExist from '@/components/sections/WhyWeExist';
import HowItWorks from '@/components/sections/HowItWorks';
import Invitation from '@/components/sections/Invitation';
import { homeContent } from '@/lib/content';

export default function Home() {
  return (
    <>
      <Hero {...homeContent.hero} />
      <WhyWeExist {...homeContent.whyWeExist} />
      <HowItWorks {...homeContent.howItWorks} />
      <Invitation {...homeContent.invitation} />
    </>
  );
}
