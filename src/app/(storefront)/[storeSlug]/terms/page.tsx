'use client';

import { use } from 'react';

export default function TermsPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = use(params);

  return (
    <div className="space-y-12 animate-fade-in max-w-3xl mx-auto">
      <section className="text-center space-y-4 pt-8">
        <h1 className="text-4xl font-bold text-zinc-100">Terms of Service</h1>
        <p className="text-sm text-zinc-500">Last updated: February 2026</p>
      </section>

      <div className="glass-card p-8 md:p-12 space-y-8">
        {[
          {
            title: '1. Acceptance of Terms',
            content: 'By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use our service.',
          },
          {
            title: '2. Products and Pricing',
            content: 'All prices listed on this website are in USD and are subject to change without notice. We reserve the right to modify or discontinue any product without notice. We shall not be liable to you or any third party for any modification, price change, or discontinuance of a product.',
          },
          {
            title: '3. Orders and Payment',
            content: 'By placing an order, you are offering to purchase a product subject to these terms. All orders are subject to availability and confirmation of the order price. We reserve the right to refuse any order placed through our store.',
          },
          {
            title: '4. Shipping and Delivery',
            content: 'Delivery times are estimates and are not guaranteed. We are not responsible for delays caused by shipping carriers, customs, or events outside our control. Risk of loss and title for items pass to you upon delivery to the carrier.',
          },
          {
            title: '5. Returns and Refunds',
            content: 'We offer a 30-day return policy for most items. Products must be returned in their original condition. Refunds will be processed to the original payment method within 5-10 business days of receiving the returned item.',
          },
          {
            title: '6. Privacy',
            content: 'Your privacy is important to us. We collect and use personal information only as needed to process your orders and improve our services. We do not sell or share your personal information with third parties for marketing purposes.',
          },
          {
            title: '7. Limitation of Liability',
            content: 'In no event shall we be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our website or products purchased through our store.',
          },
          {
            title: '8. Contact',
            content: 'If you have any questions about these Terms of Service, please contact us through our Contact page or email us at support@shopwire.com.',
          },
        ].map((section) => (
          <div key={section.title} className="space-y-3">
            <h2 className="text-xl font-semibold text-zinc-100">{section.title}</h2>
            <p className="text-zinc-400 leading-relaxed">{section.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
