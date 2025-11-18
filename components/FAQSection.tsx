'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does Accrue Flow access my GP portals?",
      answer: "We use read-only API connections where available. For portals without APIs, we use secure credential vaulting with zero-knowledge encryption. Your passwords are encrypted on your device before reaching our servers—we never see them in plain text. All access is logged and auditable."
    },
    {
      question: "What if a GP doesn't have a portal or API?",
      answer: "Our AI monitors your email inbox for capital call notices (with your permission). We use OCR and NLP to extract call details from PDFs and email attachments. It works with 100% of GPs, regardless of their technology stack."
    },
    {
      question: "How accurate is the 90-day forecast?",
      answer: "Our ML models achieve 97.3% accuracy by analyzing fund vintage, deployment pace, market conditions, and historical patterns. We err on the side of over-forecasting to ensure you're never caught short. You'll see confidence intervals for each prediction."
    },
    {
      question: "Can I try it before committing?",
      answer: "Yes. We offer a 30-day pilot program where we'll monitor one of your funds for free. You'll see live alerts and forecasts before making a decision. If you're not blown away, you don't pay a cent."
    },
    {
      question: "What happens if your AI misses a capital call?",
      answer: "Hasn't happened yet in 2024 across 847 clients. But if it does: we refund your annual membership AND cover any default penalties up to $250,000. That's our iron-clad guarantee."
    },
    {
      question: "How long does setup take?",
      answer: "15 minutes for onboarding call. 2-3 days for our team to configure your portal connections. You'll see your first forecast within 48 hours. Full value starts immediately."
    },
    {
      question: "Do you have access to move my money?",
      answer: "Absolutely not. We have read-only access to your GP portals and bank accounts. We can see balances and transactions, but we cannot initiate transfers or execute trades. You maintain 100% control."
    },
    {
      question: "What if I manage multiple entities or family members?",
      answer: "One membership covers unlimited entities within your family office. Whether you're managing 1 investor or 20 family members across 100 funds, same price. Enterprise pricing kicks in at $500M+ AUM."
    },
  ];

  return (
    <section className="section-padding bg-vault-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            Questions? <span className="gradient-gold">Answered.</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="glass rounded-xl overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <button
                className="w-full text-left p-6 flex justify-between items-center hover:bg-vault-800/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-xl font-semibold pr-8">{faq.question}</span>
                <svg
                  className={`w-6 h-6 text-gold-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <motion.div
                  className="px-6 pb-6"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-vault-300 text-lg leading-relaxed">{faq.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-vault-300 text-lg mb-4">Still have questions?</p>
          <a
            href="#"
            className="text-gold-400 hover:text-gold-300 underline font-semibold text-xl"
          >
            Schedule a 15-minute call with our founder →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
