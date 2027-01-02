export const metadata = {
  title: "Repositories | Kishor Karthik",
  description: "Public GitHub repositories by Kishor Karthik.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ProjectsRedirectPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/repositories" />
      <main id="top">
        <header className="page-header">
          <h1>This page has moved</h1>
          <p className="page-description">
            Redirecting to the Repositories page.
          </p>
          <a className="section-link" href="/repositories">
            Continue to Repositories →
          </a>
        </header>
      </main>
    </>
  );
}
