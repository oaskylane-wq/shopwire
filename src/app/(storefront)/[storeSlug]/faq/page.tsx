'use client';

import { use, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How long does shipping take?',
    answer: 'Standard shipping typically takes 3-7 business days. Express shipping is available at checkout for 1-2 business day delivery.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy on all items. Products must be in their original condition with tags attached. Contact our support team to initiate a return.',
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Yes! We ship to most countries worldwide. International shipping times vary by destination, typically 7-14 business days.',
  },
  {
    question: 'How can I track my order?',
    answer: 'Once your order ships, you will receive a tracking number via email. You can also check your order status in your account dashboard.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and Apple Pay.',
  },
  {
    question: 'How do I contact customer support?',
    answer: 'You can reach our support team via the Contact page, by email at support@shopwire.com, or by phone during business hours.',
  },
];

export default function FAQPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = use(params);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-12 animate-fade-in max-w-3xl mx-auto">
      <section className="text-center space-y-4 pt-8">
        <h1 className="text-4xl font-bold text-zinc-100">Frequently Asked Questions</h1>
        <p className="text-lg text-zinc-400">
          Find answers to common questions about our store and services.
        </p>
      </section>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <div key={index} className="glass-card overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full p-6 text-left flex items-center justify-between hover:bg-zinc-700/20 transition-colors"
            >
              <span className="font-medium text-zinc-100 pr-4">{faq.question}</span>
              <ChevronDown
                className={`h-5 w-5 text-zinc-400 shrink-0 transition-transform ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openIndex === index && (
              <div className="px-6 pb-6 text-zinc-400 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
