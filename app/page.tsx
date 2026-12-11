import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import TransformationRoom from '@/components/sections/TransformationRoom';
import WhyJoin from '@/components/sections/WhyJoin';
import Curriculum from '@/components/sections/Curriculum';
import Outcomes from '@/components/sections/Outcomes';
import StellaStory from '@/components/sections/StellaStory';
import Testimonials from '@/components/sections/Testimonials';
import Pricing from '@/components/sections/Pricing';
import Host from '@/components/sections/Host';
import StellaProof from '@/components/sections/StellaProof';
import Bonuses from '@/components/sections/Bonuses';
import EventCountdown from '@/components/sections/EventCountdown';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <StellaStory />
      <TransformationRoom />
      <WhyJoin />
      <Curriculum />
      <Outcomes />
      <Testimonials />
      <Pricing />
      <Host />
      <StellaProof />
      <Bonuses />
      <EventCountdown />
      <Footer />
    </main>
  );
}
