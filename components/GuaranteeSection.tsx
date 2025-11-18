'use client';

import { motion } from 'framer-motion';

export function GuaranteeSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-vault-900 to-vault-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="glass rounded-3xl p-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-8">
            The <span className="gradient-gold">Iron-Clad Guarantee</span>
          </h2>
          <p className="text-2xl text-vault-200 mb-12 max-w-4xl mx-auto">
            If our AI misses a capital call in your first year, we refund your membership
            <span className="text-gold-400 font-bold"> and cover the default penalty.</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="glass rounded-xl p-8">
              <div className="text-6xl font-bold gradient-gold mb-4">$0</div>
              <div className="text-xl text-vault-300">Missed Capital Calls</div>
              <div className="text-sm text-vault-400 mt-2">across 847 client portfolios in 2024</div>
            </div>

            <div className="glass rounded-xl p-8">
              <div className="text-6xl font-bold gradient-gold mb-4">90</div>
              <div className="text-xl text-vault-300">Day Forecast Accuracy</div>
              <div className="text-sm text-vault-400 mt-2">with 97.3% precision rate</div>
            </div>

            <div className="glass rounded-xl p-8">
              <div className="text-6xl font-bold gradient-gold mb-4">$500K+</div>
              <div className="text-xl text-vault-300">Avg. Yield Captured</div>
              <div className="text-sm text-vault-400 mt-2">per client annually through optimization</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
