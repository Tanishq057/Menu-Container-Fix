import React from 'react';
import { Crown, Check, Zap, Star, Shield, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Premium() {
  const features = [
    {
      icon: Zap,
      title: 'Priority AI Tool Discovery',
      description: 'Get early access to new AI tools and models before they go public'
    },
    {
      icon: Star,
      title: 'Advanced Analytics',
      description: 'Detailed insights on your published tools and post performance'
    },
    {
      icon: Shield,
      title: 'Verified Badge',
      description: 'Get a verified badge to show your credibility in the AI community'
    },
    {
      icon: Rocket,
      title: 'Enhanced Publishing',
      description: 'Promote your AI tools with featured listings and priority placement'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="p-4">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Crown className="w-6 h-6 text-yellow-500" />
            JD Chase Premium
          </h1>
          <p className="text-muted-foreground">Unlock the full potential of the AI community</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-8">
        
        {/* Hero Section */}
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Elevate Your AI Journey</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of AI professionals who trust JD Chase Premium for advanced tools,
            insights, and exclusive access to the latest innovations.
          </p>
        </div>

        {/* Pricing */}
        <div className="max-w-md mx-auto">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl border-2 border-primary/20 p-8 text-center">
            <div className="mb-6">
              <div className="text-4xl font-bold">$9.99</div>
              <div className="text-muted-foreground">per month</div>
            </div>
            <Button className="w-full h-12 text-lg font-semibold mb-4">
              Upgrade to Premium
            </Button>
            <p className="text-sm text-muted-foreground">
              Cancel anytime. 30-day money-back guarantee.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">Premium Features</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-card rounded-2xl border border-border p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">What Premium Users Say</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Sarah Chen',
                role: 'AI Researcher',
                quote: 'Premium analytics helped me understand which AI tools resonate most with the community.'
              },
              {
                name: 'Marcus Rodriguez',
                role: 'ML Engineer',
                quote: 'Early access to new tools gives me a competitive edge in my projects.'
              },
              {
                name: 'Dr. Emily Watson',
                role: 'Data Scientist',
                quote: 'The verified badge increased trust and engagement with my published models.'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-card rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}