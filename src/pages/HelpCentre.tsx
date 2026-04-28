import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  MessageSquare,
  Mail,
  Phone,
  Clock,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  Book,
  Shield,
  CreditCard,
  Settings,
  Users,
  Zap,
  AlertCircle,
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface HelpCategory {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  description: string;
  articles: number;
}

const helpCategories: HelpCategory[] = [
  {
    id: 'getting-started',
    name: 'Getting Started',
    icon: Book,
    description: 'Learn the basics of JD Chase',
    articles: 12
  },
  {
    id: 'account-settings',
    name: 'Account & Settings',
    icon: Settings,
    description: 'Manage your account and privacy',
    articles: 8
  },
  {
    id: 'ai-tools',
    name: 'AI Tools & Network',
    icon: Zap,
    description: 'Publishing and using AI tools',
    articles: 15
  },
  {
    id: 'social-features',
    name: 'Social Features',
    icon: Users,
    description: 'Posts, clubs, and interactions',
    articles: 10
  },
  {
    id: 'premium',
    name: 'Premium & Billing',
    icon: CreditCard,
    description: 'Subscription and payment help',
    articles: 6
  },
  {
    id: 'safety',
    name: 'Safety & Security',
    icon: Shield,
    description: 'Keep your account secure',
    articles: 9
  }
];

const faqItems: FAQItem[] = [
  {
    id: '1',
    question: 'How do I create my first post?',
    answer: 'To create a post, click the "Publish" button in the navigation menu, then select "Post". You can add text, images, videos, and even set who can reply to your post.',
    category: 'getting-started'
  },
  {
    id: '2',
    question: 'How do I publish an AI tool?',
    answer: 'Go to the Publish section and select "AI Tool / Model". Fill in your tool details, upload documentation, set pricing (if applicable), and submit for review.',
    category: 'ai-tools'
  },
  {
    id: '3',
    question: 'What are JD Chase Clubs?',
    answer: 'Clubs are communities where users with shared interests can connect, share content, and collaborate. You can join existing clubs or create your own.',
    category: 'social-features'
  },
  {
    id: '4',
    question: 'How do I upgrade to Premium?',
    answer: 'Visit the Premium section in your navigation menu to see available plans and upgrade. Premium includes advanced analytics, priority support, and exclusive features.',
    category: 'premium'
  },
  {
    id: '5',
    question: 'How do I change my privacy settings?',
    answer: 'Go to Settings & Privacy in your navigation menu. You can control who can see your posts, send you messages, and access your profile information.',
    category: 'account-settings'
  },
  {
    id: '6',
    question: 'How do I report inappropriate content?',
    answer: 'Click the three dots menu on any post or profile, then select "Report". Choose the appropriate reason and provide additional details if needed.',
    category: 'safety'
  }
];

export default function HelpCentre() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredFAQs = faqItems.filter(item =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (selectedCategory && item.category === selectedCategory)
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 border-b">
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HelpCircle className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h1 className="text-4xl font-bold mb-4">Help Centre</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Find answers to your questions and get the help you need
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for help articles, FAQs, and guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 text-lg rounded-full border-2 focus:border-primary"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Help Categories */}
            {!searchQuery && !selectedCategory && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {helpCategories.map((category) => (
                    <Card 
                      key={category.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <category.icon className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-2">{category.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              {category.description}
                            </p>
                            <Badge variant="secondary" className="text-xs">
                              {category.articles} articles
                            </Badge>
                          </div>
                          <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* FAQ Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">
                  {selectedCategory ? 'Category FAQs' : 'Frequently Asked Questions'}
                </h2>
                {selectedCategory && (
                  <Button 
                    variant="outline" 
                    onClick={() => setSelectedCategory(null)}
                  >
                    View All
                  </Button>
                )}
              </div>
              
              <div className="space-y-4">
                {filteredFAQs.map((faq) => (
                  <Card key={faq.id} className="overflow-hidden">
                    <CardHeader 
                      className="cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                    >
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-medium">
                          {faq.question}
                        </CardTitle>
                        {expandedFAQ === faq.id ? (
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                    </CardHeader>
                    {expandedFAQ === faq.id && (
                      <CardContent className="pt-0">
                        <p className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
              
              {filteredFAQs.length === 0 && (
                <div className="text-center py-12">
                  <AlertCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">No results found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search terms or browse our categories above.
                  </p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Contact Support */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Contact Support
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Can't find what you're looking for? Our support team is here to help.
                </p>
                
                <div className="space-y-3">
                  <Button className="w-full justify-start gap-3" variant="outline">
                    <Mail className="w-4 h-4" />
                    Email Support
                  </Button>
                  
                  <Button className="w-full justify-start gap-3" variant="outline">
                    <MessageSquare className="w-4 h-4" />
                    Live Chat
                  </Button>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Response time: 2-4 hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">All Systems</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Operational
                    </Badge>
                  </div>
                  
                  <Button variant="outline" size="sm" className="w-full">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Status Page
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    'Community Guidelines',
                    'Privacy Policy',
                    'Terms of Service',
                    'API Documentation',
                    'Developer Resources'
                  ].map((link) => (
                    <Button 
                      key={link}
                      variant="ghost" 
                      className="w-full justify-start text-sm"
                    >
                      {link}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}