'use client';

import { motion } from 'framer-motion';

export function SolutionSection() {
  const features = [
    {
      icon: '🤖',
      title: 'AI Capital Call Monitor',
      description: 'Scans all GP portals, emails, and PDFs 24/7. Extracts call amounts, dates, wire instructions. Zero manual work.',
      stat: '100% automated',
    },
    {
      icon: '📊',
      title: '90-Day Cash Forecast',
      description: 'ML models predict upcoming calls based on fund vintage, deployment pace, and market conditions.',
      stat: '97.3% accurate',
    },
    {
      icon: '⚡',
      title: 'Intelligent Cash Optimization',
      description: 'Automatically sweep excess cash into overnight repos and T-bills. Deploy only what you need, when you need it.',
      stat: '+4.8% yield',
    },
    {
      icon: '🔔',
      title: 'Instant Alert System',
      description: 'Text + email + dashboard notifications the moment a capital call hits. Pre-filled wire instructions ready to go.',
      stat: '<60 sec notification',
    },
    {
      icon: '📈',
      title: 'Portfolio Intelligence Dashboard',
      description: 'Live view of all funds, unfunded commitments, cash positions, and forecasted needs in one place.',
      stat: 'Real-time sync',
    },
    {
      icon: '🛡️',
      title: 'Bank-Grade Security',
      description: 'Read-only API connections. SOC 2 Type II. Zero-knowledge encryption. Your data never leaves our secure vault.',
      stat: 'Military-grade',
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-vault-800 to-vault-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            The <span className="gradient-gold">Accrue Flow Solution</span>
          </h2>
          <p className="text-xl text-vault-300 max-w-3xl mx-auto">
            Military-grade automation meets Swiss bank precision.
            Your entire PE cash flow operation, running on autopilot.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="glass rounded-xl p-8 hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-vault-300 mb-4">{feature.description}</p>
              <div className="inline-block bg-gold-500/20 text-gold-400 px-4 py-2 rounded-lg text-sm font-semibold">
                {feature.stat}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button className="btn-primary">
            See Your Personalized Demo
          </button>
          <p className="text-vault-400 mt-4 text-sm">Setup takes 15 minutes. Results start Day 1.</p>
        </motion.div>
      </div>
    </section>
  );
}
