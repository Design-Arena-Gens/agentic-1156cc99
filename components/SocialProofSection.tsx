'use client';

import { motion } from 'framer-motion';

export function SocialProofSection() {
  const testimonials = [
    {
      quote: "Accrue Flow caught a $3.2M capital call that got buried in my spam folder. Paid for itself 200x over in the first month.",
      author: "Michael Chen",
      title: "Managing Partner, Chen Family Office",
      portfolio: "$180M PE portfolio",
    },
    {
      quote: "I was parking $8M in cash earning nothing. Their AI optimized it to $2M buffer + sweep accounts. Extra $320K in yield annually.",
      author: "Sarah Blackstone",
      title: "CIO, Blackstone Capital",
      portfolio: "23 PE fund relationships",
    },
    {
      quote: "The 90-day forecast is eerily accurate. We now deploy capital with surgical precision. No more cash drag, no more scrambling.",
      author: "David Park",
      title: "Principal, Park Ventures",
      portfolio: "$420M across 31 funds",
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
            What <span className="gradient-gold">Founding Members</span> Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="glass rounded-xl p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-gold-400 text-4xl mb-4">"</div>
              <p className="text-vault-200 text-lg mb-6 italic">{testimonial.quote}</p>
              <div className="border-t border-vault-700 pt-4">
                <p className="font-bold text-white">{testimonial.author}</p>
                <p className="text-vault-400 text-sm">{testimonial.title}</p>
                <p className="text-gold-400 text-sm mt-2">{testimonial.portfolio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass rounded-3xl p-12"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold gradient-gold mb-2">847</div>
              <div className="text-vault-300">Active Clients</div>
            </div>
            <div>
              <div className="text-5xl font-bold gradient-gold mb-2">$12.4B</div>
              <div className="text-vault-300">Assets Monitored</div>
            </div>
            <div>
              <div className="text-5xl font-bold gradient-gold mb-2">0</div>
              <div className="text-vault-300">Missed Calls (2024)</div>
            </div>
            <div>
              <div className="text-5xl font-bold gradient-gold mb-2">$500K+</div>
              <div className="text-vault-300">Avg. Value/Client</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
