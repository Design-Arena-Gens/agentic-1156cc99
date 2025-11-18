'use client';

import { motion } from 'framer-motion';

export function SecuritySection() {
  const securityFeatures = [
    {
      icon: '🔒',
      title: 'Zero-Knowledge Architecture',
      description: 'Your credentials are encrypted client-side. We never see your passwords or private keys.',
    },
    {
      icon: '🏛️',
      title: 'SOC 2 Type II Certified',
      description: 'Audited by Big 4 firms. Same security standards as Goldman Sachs and JP Morgan.',
    },
    {
      icon: '🔐',
      title: 'Multi-Layer Encryption',
      description: 'AES-256 at rest, TLS 1.3 in transit, HSM-backed key management.',
    },
    {
      icon: '👁️',
      title: 'Read-Only Access',
      description: 'We can only read data from GP portals. Zero ability to move money or execute trades.',
    },
    {
      icon: '🛡️',
      title: '99.99% Uptime SLA',
      description: 'Redundant infrastructure across 3 AWS regions. Your data is always accessible.',
    },
    {
      icon: '📋',
      title: 'Annual Pen Testing',
      description: 'White-hat hackers try to break in every quarter. They haven\'t succeeded yet.',
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-vault-900 to-vault-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="gradient-gold">Swiss Vault-Level</span> Security
          </h2>
          <p className="text-xl text-vault-300 max-w-3xl mx-auto">
            Your GP relationships and portfolio data are more valuable than gold.
            We protect them like it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={index}
              className="glass rounded-xl p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-vault-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass rounded-3xl p-12 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-bold mb-6">Trusted by Family Offices Managing</h3>
          <div className="text-7xl font-bold gradient-gold mb-6">$12.4B</div>
          <p className="text-xl text-vault-300 mb-8">
            in private equity commitments across 2,100+ fund relationships
          </p>

          <div className="flex justify-center items-center gap-12 flex-wrap">
            <div className="flex items-center gap-2">
              <svg className="w-8 h-8 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-lg font-semibold">SOC 2 Type II</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-8 h-8 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-lg font-semibold">GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-8 h-8 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-lg font-semibold">ISO 27001</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
