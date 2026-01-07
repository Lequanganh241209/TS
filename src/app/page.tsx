import { Hero } from '../components/landing/Hero';
import { FeatureGrid } from '../components/landing/FeatureGrid';
import { CTA } from '../components/landing/CTA';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <FeatureGrid />
      <CTA />
    </main>
  );
}
