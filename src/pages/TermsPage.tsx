import SEO from '../components/SEO';

export default function TermsPage() {
  return (
    <div className="pt-20 bg-paper">
      <SEO
        title="Terms of Use"
        description="Terms of Use for amitabhroy.bd — who owns the work shown here, what you may share, and what needs permission."
        path="/terms"
      />
      <div className="brand-container brand-section">
        <div className="max-w-3xl">
          <p className="type-label mb-3">Last updated · 2 December 2026</p>
          <h1 className="type-h1 mb-4">Terms of Use</h1>
          <p className="type-body-lg text-graphite-soft mb-10 max-w-[62ch]">
            These terms cover the use of amitabhroy.bd, the personal website of Amitabh Chondro
            Roy. By using the site you agree to them.
          </p>

          <h2 className="type-h3 mb-3">Ownership</h2>
          <p className="type-body text-graphite-soft mb-8 max-w-[65ch]">
            Everything on this site — text, drawings, plans, renders and photographs — belongs to
            Amitabh Chondro Roy, unless a credit line says otherwise. The thesis renders are
            visualisations of his own 2021 Rangpur Hi-Tech Park scheme, some re-coloured to match
            the site&apos;s palette.
          </p>

          <h2 className="type-h3 mb-3">What you may do</h2>
          <p className="type-body text-graphite-soft mb-8 max-w-[65ch]">
            You may read the site, share links to its pages, and quote short excerpts with
            attribution for non-commercial purposes, such as study or reference.
          </p>

          <h2 className="type-h3 mb-3">What needs permission</h2>
          <p className="type-body text-graphite-soft mb-8 max-w-[65ch]">
            Do not reproduce, publish, sell or use the work commercially without written
            permission, and do not present the work as your own. For permissions, email
            arc.mit07@gmail.com.
          </p>

          <h2 className="type-h3 mb-3">Accuracy</h2>
          <p className="type-body text-graphite-soft mb-8 max-w-[65ch]">
            Research findings are presented as published, including the B.Arch thesis deposited
            with Zenodo (DOI 10.5281/zenodo.23915357). Content is provided as it stands; the site
            owner does not guarantee it is free of error.
          </p>

          <h2 className="type-h3 mb-3">External links</h2>
          <p className="type-body text-graphite-soft max-w-[65ch]">
            The site links to other websites — LinkedIn, GitHub, ORCID, Google Scholar,
            ResearchGate, Zenodo and others. Their content and policies are their own, and this
            site is not responsible for them.
          </p>
        </div>
      </div>
    </div>
  );
}
