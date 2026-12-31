import SEO from '../components/SEO';
import FiverrReviews from '../components/portfolio/FiverrReviews';
import ZoomImage from '../components/portfolio/Lightbox';

const clients = [
  'HBCU',
  'Affordable Smart Homes',
  'Streamline Bookkeeping',
  'Benjamin Franklin',
  'My Biz Answers',
  'Opulence Radio',
  'Black Box Advertisement',
];

export default function DesignPage() {
  return (
    <div className="bg-paper pt-20 text-graphite">
      <SEO
        title="Graphic & Brand Identity Design"
        description="Logo and brand identity work by Amitabh Chondro Roy for international clients."
        path="/design"
      />
      <section className="brand-section">
        <div className="brand-container">
          <h1 className="type-h1">Graphic design</h1>
          <p className="type-body-lg mt-4 max-w-2xl text-graphite-soft">
            Alongside architectural practice, I have delivered visual identity systems for over 70
            international clients with a 5.0-star rating.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {clients.map((client, i) => (
              <figure key={client}>
                <ZoomImage
                  src={`/brand-logo-design-${i + 1}.jpg`}
                  alt={`Brand identity design for ${client}`}
                  width={1080}
                  height={1080}
                  className="aspect-square w-full object-cover"
                  badge={false}
                />
                <figcaption className="mt-2 text-sm text-graphite-soft">{client}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <FiverrReviews />
    </div>
  );
}
