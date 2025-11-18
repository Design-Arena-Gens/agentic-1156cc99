'use client';

import { motion } from 'framer-motion';

export function ProblemSection() {
  const problems = [
    {
      icon: '📧',
      title: 'Capital Call Chaos',
      description: 'GPs send calls via email, PDFs, portals. You miss one? Default penalties, dilution, and reputation damage.',
    },
    {
      icon: '💸',
      title: 'Dead Money Problem',
      description: 'You park $5M in cash "just in case." That\'s $200K/year in lost yield sitting idle.',
    },
    {
      icon: '⏰',
      title: 'No Forward Visibility',
      description: 'Your 20 PE funds could call capital tomorrow or next quarter. You\'re flying blind.',
    },
    {
      icon: '🔒',
      title: 'GP Portal Hell',
      description: 'Log into 20 different portals. Each with different passwords. Hope you didn\'t miss anything.',
    },
  ];

  return (
    <section className="section-padding bg-vault-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            The <span className="text-red-400">$2M Problem</span> You Didn't Know You Had
          </h2>
          <p className="text-xl text-vault-300 max-w-3xl mx-auto">
            With $50M across 20 PE funds, you're hemorrhaging money through missed opportunities
            and operational inefficiency.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              className="glass rounded-xl p-8 hover:bg-vault-700/50 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-5xl mb-4">{problem.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-gold-400">{problem.title}</h3>
              <p className="text-vault-300 text-lg">{problem.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="glass rounded-2xl p-12 inline-block">
            <p className="text-2xl text-vault-200 mb-4">
              <span className="text-red-400 font-bold text-4xl">Reality check:</span>
            </p>
            <p className="text-xl text-vault-300">
              Most UHNW investors lose 3-8% annually to cash drag and inefficiency.
              <br />
              <span className="text-gold-400 font-semibold">That's $1.5M-$4M on a $50M portfolio.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
