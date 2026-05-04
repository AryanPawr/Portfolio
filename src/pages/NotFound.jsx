import { Home } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';

export default function NotFound() {
  return (
    <section className="mx-auto min-h-[70vh] w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeader
        eyebrow="404"
        title="This route is not in the system map."
        intro="The page you’re looking for does not exist, but the portfolio is still running."
      />
      <div className="mt-8">
        <Button to="/" icon={Home} variant="primary">
          Home
        </Button>
      </div>
    </section>
  );
}
