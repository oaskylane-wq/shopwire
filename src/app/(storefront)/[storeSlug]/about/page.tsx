'use client';

import { use } from 'react';
import { Store, Users, Heart, Zap } from 'lucide-react';

export default function AboutPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = use(params);

  return (
    <div className="space-y-16 animate-fade-in max-w-4xl mx-auto">
      {/* Hero */}
      <section className="text-center space-y-6 pt-8">
        <h1 className="text-4xl md:text-5xl font-bold text-zinc-100">
          About <span className="gradient-text">Our Store</span>
        </h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
          We are passionate about delivering high-quality products and exceptional
          shopping experiences to our customers.
        </p>
      </section>

      {/* Values */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Heart,
            title: 'Quality First',
            description: 'Every product in our store is carefully curated to meet the highest standards of quality.',
          },
          {
            icon: Zap,
            title: 'Fast Delivery',
            description: 'We partner with trusted carriers to ensure your orders arrive quickly and safely.',
          },
          {
            icon: Users,
            title: 'Customer Focus',
            description: 'Your satisfaction is our priority. Our support team is always here to help.',
          },
        ].map((value) => (
          <div key={value.title} className="glass-card p-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto bg-violet-500/10 rounded-full flex items-center justify-center">
              <value.icon className="h-7 w-7 text-violet-500" />
            </div>
            <h3 className="text-xl font-semibold text-zinc-100">{value.title}</h3>
            <p className="text-zinc-400 text-sm">{value.description}</p>
          </div>
        ))}
      </section>

      {/* Story */}
      <section className="glass-card p-8 md:p-12 space-y-6">
        <h2 className="text-3xl font-bold text-zinc-100">Our Story</h2>
        <div className="space-y-4 text-zinc-400 leading-relaxed">
          <p>
            Founded with a simple mission: to make quality products accessible to everyone.
            We believe that great products should not come with a hefty price tag.
          </p>
          <p>
            Our team works tirelessly to source the best products from trusted suppliers
            around the world. Every item in our catalog has been tested and verified to
            ensure it meets our strict quality standards.
          </p>
          <p>
            Thank you for choosing us as your go-to online store. We look forward to
            serving you!
          </p>
        </div>
      </section>
    </div>
  );
}
