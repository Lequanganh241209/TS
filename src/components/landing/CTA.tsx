import { Button } from '../ui/Button';

export const CTA: React.FC = () => {
  return (
    <section className="flex justify-center py-20 bg-primary">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-accent">Don't miss the experience</h2>
        <p className="mt-3 text-lg text-accent">Secure your seat and enjoy the event of the year!</p>
        <Button variant="secondary" className="mt-5">Get Tickets</Button>
      </div>
    </section>
  );
};
