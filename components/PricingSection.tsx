'use client';

import { motion } from 'framer-motion';

export function PricingSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-vault-800 to-vault-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="gradient-gold">Founding Member</span> Pricing
          </h2>
          <p className="text-xl text-vault-300">
            Lock in your rate before we raise prices in 2025
          </p>
        </motion.div>

        <motion.div
          className="glass rounded-3xl p-12 border-2 border-gold-500 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute top-0 right-0 bg-gold-500 text-vault-900 px-8 py-2 text-sm font-bold">
            LIMITED SPOTS
          </div>

          <div className="text-center mb-12 mt-8">
            <div className="text-vault-400 text-xl line-through mb-2">$25,000/year</div>
            <div className="text-7xl font-bold gradient-gold mb-4">$15,000</div>
            <div className="text-xl text-vault-300">per year • Founding Member Rate</div>
            <div className="text-gold-400 font-semibold mt-2">Price guaranteed for life</div>
          </div>

          <div className="space-y-4 mb-12">
            {[
              'AI-powered capital call monitoring across all GP portals',
              '90-day cash flow forecasting with 97.3% accuracy',
              'Intelligent cash optimization & sweep automation',
              'Instant alerts (SMS + Email + Dashboard)',
              'Portfolio intelligence dashboard with real-time sync',
              'Bank-grade security & SOC 2 Type II compliance',
              'Dedicated onboarding specialist (white-glove setup)',
              'Priority support via Slack/WhatsApp',
              '100% money-back guarantee if we miss a capital call',
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <svg className="w-6 h-6 text-gold-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-vault-200 text-lg">{feature}</span>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <button className="btn-primary text-xl px-16 py-6 mb-6">
              Claim Your Founding Membership
            </button>
            <p className="text-vault-400 text-sm">
              Only 50 founding memberships available • 12 spots remaining
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-vault-700 text-center">
            <p className="text-vault-300 mb-4">
              <span className="text-gold-400 font-bold">Need enterprise?</span> Managing $200M+ across 50+ funds?
            </p>
            <a href="#" className="text-gold-400 hover:text-gold-300 underline font-semibold">
              Contact us for custom enterprise pricing →
            </a>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 text-center text-vault-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="mb-2">🔒 Secure payment processing via Stripe</p>
          <p>Cancel anytime. No questions asked.</p>
        </motion.div>
      </div>
    </section>
  );
}
