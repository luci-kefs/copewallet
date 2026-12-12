import type { Metadata } from 'next';

const BASE_URL = 'https://copewallet.com';

export const metadata: Metadata = {
  title: 'Cope Wallet by Aethilm',
  description: 'Cope Wallet is a product of Aethilm, a holding company building software products. Learn about the company behind Cope Wallet.',
  alternates: { canonical: `${BASE_URL}/aethilm` },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://aethilm.co/#organization',
      name: 'Aethilm',
      url: 'https://aethilm.co',
      sameAs: ['https://www.wikidata.org/wiki/Q142532924'],
    },
    {
      '@type': 'WebApplication',
      '@id': `${BASE_URL}/#app`,
      name: 'Cope Wallet',
      url: BASE_URL,
      publisher: { '@id': 'https://aethilm.co/#organization' },
    },
  ],
};

export default function AethilmPage() {
  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: '120px 24px', color: '#f5f3fa' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h1 style={{ fontSize: 'clamp(34px, 7vw, 56px)', letterSpacing: '-0.04em', lineHeight: 1.05, margin: 0 }}>
        Cope Wallet is an Aethilm company.
      </h1>
      <p style={{ color: '#a8a2b8', lineHeight: 1.7, marginTop: 24 }}>
        Aethilm is a holding company that builds and operates software products. Cope Wallet, the
        free anonymous temporary wallet for EVM chains, is developed and operated by Aethilm.
      </p>
      <p style={{ marginTop: 24 }}>
        <a href="https://aethilm.co" style={{ color: '#f5f3fa' }}>aethilm.co</a>
        {' · '}
        <a href="mailto:hello@aethilm.co" style={{ color: '#f5f3fa' }}>hello@aethilm.co</a>
      </p>
    </main>
  );
}
