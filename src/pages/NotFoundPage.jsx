import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/Button';
import { SectionLabel } from '../components/SectionLabel';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found (404)',
    description: 'The page you are looking for could not be found on Nudji Daily.',
  });

  return (
    <section className="hero-botanical-bg min-h-[75vh] flex items-center pt-32 pb-24 text-cream">
      <div className="container-nudji text-center max-w-2xl mx-auto">
        <SectionLabel tone="apricot">ERROR 404</SectionLabel>
        <h1 className="heading-hero mt-5 text-white">THIS PAGE WENT FOR A SHAKE.</h1>
        <p className="mt-5 text-base text-cream/80 leading-relaxed">
          We couldn’t find the route you requested. Jump back into our oatmeal flavors, quick preparation steps, or home page below.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button to="/" variant="apricot" size="lg">
            Back to Home
          </Button>
          <Button to="/products" variant="outline-white" size="lg" arrow={false}>
            Browse Products
          </Button>
        </div>

        <div className="mt-10 pt-8 border-t border-cream/15 flex flex-wrap justify-center gap-6 text-xs font-bold uppercase tracking-widest text-cream/70">
          <Link to="/how-to-use" className="hover:text-apricot transition-colors">
            How It Works
          </Link>
          <Link to="/resources" className="hover:text-apricot transition-colors">
            Resources
          </Link>
          <Link to="/contact" className="hover:text-apricot transition-colors">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
