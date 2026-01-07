import { motion } from 'framer-motion';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="flex flex-col items-center justify-center py-20 bg-gradient-to-r from-primary to-secondary text-center">
      <motion.h1
        className="text-4xl font-bold text-accent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Taylor Swift Tour Tickets
      </motion.h1>
      <p className="mt-4 text-lg text-accent">
        Experience the magic of Taylor Swift live in concert. Get your tickets now!
      </p>
      <Button className="mt-8">Buy Tickets</Button>
    </section>
  );
};
