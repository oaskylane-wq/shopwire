'use client';

import { use, useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = use(params);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-12 animate-fade-in max-w-4xl mx-auto">
      <section className="text-center space-y-4 pt-8">
        <h1 className="text-4xl font-bold text-zinc-100">Contact Us</h1>
        <p className="text-lg text-zinc-400">
          Have a question or need help? We&apos;d love to hear from you.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Mail, label: 'Email', value: 'support@shopwire.com' },
          { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
          { icon: MapPin, label: 'Address', value: '123 Commerce St, Suite 100' },
        ].map((item) => (
          <div key={item.label} className="glass-card p-6 text-center space-y-3">
            <div className="w-12 h-12 mx-auto bg-violet-500/10 rounded-full flex items-center justify-center">
              <item.icon className="h-6 w-6 text-violet-500" />
            </div>
            <h3 className="font-semibold text-zinc-100">{item.label}</h3>
            <p className="text-sm text-zinc-400">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-8">
        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 mx-auto bg-green-500/10 rounded-full flex items-center justify-center">
              <Mail className="h-8 w-8 text-green-500" />
            </div>
            <h3 className="text-xl font-semibold text-zinc-100">Message Sent!</h3>
            <p className="text-zinc-400">We&apos;ll get back to you as soon as possible.</p>
            <Button variant="outline" onClick={() => setSubmitted(false)}>
              Send Another
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Your name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="your@email.com" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" placeholder="How can we help?" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="Tell us more..." rows={5} required />
            </div>
            <Button type="submit" className="w-full md:w-auto">Send Message</Button>
          </form>
        )}
      </div>
    </div>
  );
}
