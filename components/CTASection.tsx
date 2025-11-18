'use client';

import { motion } from 'framer-motion';

export function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-b from-vault-900 via-vault-800 to-black">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          className="glass rounded-3xl p-16 border-2 border-gold-500"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-6xl font-bold mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Never Miss a Capital Call.
            <br />
            <span className="gradient-gold">Ever Again.</span>
          </motion.h2>

          <motion.p
            className="text-2xl text-vault-200 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Join 847 ultra-high-net-worth investors who've eliminated cash drag
            and captured $500K+ in hidden yield.
          </motion.p>

          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button className="btn-primary text-2xl px-20 py-8">
              Secure Your Founding Membership
            </button>

            <div className="flex items-center gap-8 text-sm text-vault-400">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Setup in 15 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>30-day free pilot</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Cancel anytime</span>
              </div>
            </div>

            <p className="text-gold-400 font-semibold mt-4">
              ⚡ Only 12 founding member spots remaining
            </p>
          </motion.div>

          <motion.div
            className="mt-16 pt-12 border-t border-vault-700"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <p className="text-vault-400 text-sm mb-4">Still on the fence?</p>
            <a
              href="#"
              className="text-gold-400 hover:text-gold-300 underline font-semibold text-lg"
            >
              Watch a 3-minute product demo →
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-16 text-vault-500 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="flex justify-center items-center gap-8 mb-8">
            <a href="#" className="hover:text-vault-300 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-vault-300 transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-vault-300 transition-colors">Security</a>
            <span>•</span>
            <a href="#" className="hover:text-vault-300 transition-colors">Contact</a>
          </div>
          <p>© 2024 Accrue Flow, Inc. All rights reserved.</p>
          <p className="mt-2">Made with precision in San Francisco</p>
        </motion.div>
      </div>
    </section>
  );
}
