import { LucideIcon } from 'lucide-react';
import { Card } from '../ui/Card';

const features = [
  { icon: 'music', title: 'Live Music', description: 'Enjoy the electrifying performance of Taylor Swift live on stage.' },
  { icon: 'calendar', title: 'Tour Dates', description: 'Never miss out on tour dates and concert locations near you.' },
  { icon: 'ticket', title: 'Secure Tickets', description: 'Purchase tickets securely with our trusted platform.' }
];

export const FeatureGrid: React.FC = () => {
  return (
    <section className="grid gap-8 px-5 py-20 lg:grid-cols-3">
      {features.map((feature, index) => (
        <Card key={index} className="text-center">
          <LucideIcon name={feature.icon} size={48} className="mx-auto mb-4" />
          <h3 className="text-xl font-semibold">{feature.title}</h3>
          <p className="mt-2 text-sm">{feature.description}</p>
        </Card>
      ))}
    </section>
  );
};
