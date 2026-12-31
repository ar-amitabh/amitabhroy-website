import SEO from '../components/SEO';

export default function PrivacyPage() {
  return (
    <div className="pt-20 bg-paper">
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for amitabhroy.bd — what the contact form collects, what the site does not track, and how to ask for your message to be deleted."
        path="/privacy"
      />
      <div className="brand-container brand-section">
        <div className="max-w-3xl">
          <p className="type-label mb-3">Last updated · 2 December 2026</p>
          <h1 className="type-h1 mb-4">Privacy Policy</h1>
          <p className="type-body-lg text-graphite-soft mb-10 max-w-[62ch]">
            This is the personal website of Amitabh Chondro Roy, an architectural designer and urban-planning
            researcher based in Bogra, Bangladesh. This page explains what information this site
            collects, and what it does not.
          </p>

          <h2 className="type-h3 mb-3">Contact form</h2>
          <p className="type-body text-graphite-soft mb-8 max-w-[65ch]">
            If you write through the contact form, you share your name, email address, the purpose
            of your message and the message itself. It is sent through Web3Forms to the site
            owner&apos;s email and is used only to reply to your enquiry. It is never shared with
            third parties, never sold, and never used for marketing.
          </p>

          <h2 className="type-h3 mb-3">No tracking, no cookies</h2>
          <p className="type-body text-graphite-soft mb-8 max-w-[65ch]">
            This site runs no analytics, no advertising trackers and no cookies of its own. Your
            visit is not recorded, profiled or followed across the web. If analytics is added in
            the future, this page will be updated to say what it collects before it starts.
          </p>

          <h2 className="type-h3 mb-3">Third-party services</h2>
          <p className="type-body text-graphite-soft mb-8 max-w-[65ch]">
            The site is hosted by Hostinger, which keeps ordinary server logs as part of running
            any website. The contact form is delivered by Web3Forms. Pages link out to LinkedIn,
            GitHub, ORCID, Google Scholar, ResearchGate and Zenodo — those sites have their own
            privacy policies, and this site is not responsible for them.
          </p>

          <h2 className="type-h3 mb-3">Your rights</h2>
          <p className="type-body text-graphite-soft mb-8 max-w-[65ch]">
            If you sent a message through the contact form and would like a copy of it, or would
            like it deleted, email arc.mit07@gmail.com and it will be done.
          </p>

          <h2 className="type-h3 mb-3">Changes</h2>
          <p className="type-body text-graphite-soft max-w-[65ch]">
            If how this site handles information changes, this page will be updated and the date
            above will change with it.
          </p>
        </div>
      </div>
    </div>
  );
}
