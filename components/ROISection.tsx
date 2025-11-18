'use client';

import { motion } from 'framer-motion';

export function ROISection() {
  return (
    <section className="section-padding bg-vault-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            Your <span className="gradient-gold">ROI in 90 Seconds</span>
          </h2>
          <p className="text-xl text-vault-300">
            Here's what you get for $15,000/year (less than what you spend on coffee)
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="text-3xl">💰</div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Yield Optimization</h3>
                  <p className="text-vault-300 mb-2">
                    Park only what you need. Sweep the rest into overnight repos at 5.3%.
                  </p>
                  <p className="text-gold-400 font-bold text-xl">+$265K/year on $5M avg balance</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="text-3xl">⚠️</div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Avoid Default Penalties</h3>
                  <p className="text-vault-300 mb-2">
                    Miss one $2M call? That's 8% penalty ($160K) plus dilution risk.
                  </p>
                  <p className="text-gold-400 font-bold text-xl">$160K saved (per avoided default)</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="text-3xl">⏱️</div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Time Reclaimed</h3>
                  <p className="text-vault-300 mb-2">
                    Stop manually tracking 20 portals. Get 8 hours/month back.
                  </p>
                  <p className="text-gold-400 font-bold text-xl">$48K/year (at $500/hr value)</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="text-3xl">📊</div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Better Deployment Strategy</h3>
                  <p className="text-vault-300 mb-2">
                    90-day forecast means smarter allocation decisions.
                  </p>
                  <p className="text-gold-400 font-bold text-xl">+$50K/year (conservative estimate)</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass rounded-3xl p-12"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold mb-8 text-center">Annual Value Breakdown</h3>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center pb-3 border-b border-vault-700">
                <span className="text-vault-300">Yield optimization</span>
                <span className="text-xl font-bold text-gold-400">$265,000</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-vault-700">
                <span className="text-vault-300">Default penalty avoided</span>
                <span className="text-xl font-bold text-gold-400">$160,000</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-vault-700">
                <span className="text-vault-300">Time value reclaimed</span>
                <span className="text-xl font-bold text-gold-400">$48,000</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-vault-700">
                <span className="text-vault-300">Better deployment</span>
                <span className="text-xl font-bold text-gold-400">$50,000</span>
              </div>
              <div className="flex justify-between items-center pt-4">
                <span className="text-2xl font-bold">Total Annual Value</span>
                <span className="text-3xl font-bold gradient-gold">$523,000</span>
              </div>
            </div>

            <div className="border-t-2 border-gold-500 pt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xl text-vault-300">Accrue Flow Cost</span>
                <span className="text-xl">-$15,000</span>
              </div>
              <div className="flex justify-between items-center text-3xl font-bold">
                <span>Net Benefit</span>
                <span className="gradient-gold">$508,000</span>
              </div>
            </div>

            <div className="mt-8 text-center">
              <div className="text-6xl font-bold gradient-gold mb-2">35x</div>
              <div className="text-xl text-vault-300">Return on Investment</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
