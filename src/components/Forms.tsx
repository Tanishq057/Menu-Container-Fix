import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Image as ImageIcon,
  Video,
  Send,
  Plus,
  Cpu,
  DollarSign,
  Tag,
  Info,
  Globe,
  Sparkles,
  Hash,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { 
  AITool, 
  User, 
  ROUTE_PATHS 
} from '@/lib/index';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';

/**
 * PUBLISH AI TOOL FORM
 */
const publishSchema = z.object({
  name: z.string().min(3, 'Tool name must be at least 3 characters'),
  tagline: z.string().min(10, 'Tagline should be descriptive'),
  description: z.string().min(50, 'Please provide a detailed description (min 50 chars)'),
  technicalSpecs: z.string().optional(),
  useCases: z.string().optional(),
  requirements: z.string().optional(),
  documentation: z.string().optional(),
  demoUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  category: z.enum(['LLM', 'Computer Vision', 'Audio', 'NLP', 'Code', 'Automation', 'Data Analytics', 'Chatbots', 'Speech Recognition', 'Sentiment Analysis', 'Predictive Analytics', 'API', 'Research', 'Other']),
  customCategory: z.string().optional(),
  type: z.enum(['tool', 'model', 'api']),
  isFree: z.boolean().default(false),
  price: z.string().optional(),
  parameters: z.string().optional(),
  version: z.string().default('1.0.0'),
  tags: z.string().describe('Comma separated tags'),
  hashtags: z.string().optional(),
  modelSize: z.string().optional(),
  accuracy: z.string().optional(),
  performance: z.string().optional(),
  supportedLanguages: z.string().optional(),
  license: z.string().optional(),
  contactEmail: z.string().email().optional().or(z.literal('')),
  contactPhone: z.string().optional(),
  allowMessages: z.boolean().default(true),
});

export function PublishToolForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('LLM');
  
  const form = useForm<z.infer<typeof publishSchema>>({
    resolver: zodResolver(publishSchema),
    defaultValues: {
      name: '',
      tagline: '',
      description: '',
      technicalSpecs: '',
      useCases: '',
      requirements: '',
      documentation: '',
      demoUrl: '',
      githubUrl: '',
      category: 'LLM',
      customCategory: '',
      type: 'tool',
      isFree: false,
      price: '0',
      parameters: '',
      version: '1.0.0',
      tags: '',
      hashtags: '',
      modelSize: '',
      accuracy: '',
      performance: '',
      supportedLanguages: '',
      license: '',
      contactEmail: '',
      contactPhone: '',
      allowMessages: true,
    },
  });

  const isFree = form.watch('isFree');
  const toolType = form.watch('type');

  const handleFormSubmit = (values: z.infer<typeof publishSchema>) => {
    const formattedData = {
      ...values,
      price: values.isFree ? 'free' : parseFloat(values.price || '0'),
      tags: values.tags.split(',').map(t => t.trim()),
      sellerId: user?.id || 'anonymous',
      publishedAt: new Date().toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5?q=80&w=800',
    };
    onSubmit(formattedData);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tool Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. GhostCoder Pro" {...field} className="bg-card" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={(value) => {
                  field.onChange(value);
                  setSelectedCategory(value);
                }} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-card">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="LLM">Large Language Models</SelectItem>
                    <SelectItem value="Computer Vision">Computer Vision</SelectItem>
                    <SelectItem value="Audio">Audio & Speech</SelectItem>
                    <SelectItem value="NLP">Natural Language Processing</SelectItem>
                    <SelectItem value="Code">Code Generation</SelectItem>
                    <SelectItem value="Automation">Automation & RPA</SelectItem>
                    <SelectItem value="Data Analytics">Data Analytics</SelectItem>
                    <SelectItem value="Chatbots">Chatbots & Virtual Assistants</SelectItem>
                    <SelectItem value="Speech Recognition">Speech Recognition</SelectItem>
                    <SelectItem value="Sentiment Analysis">Sentiment Analysis</SelectItem>
                    <SelectItem value="Predictive Analytics">Predictive Analytics</SelectItem>
                    <SelectItem value="API">APIs & Services</SelectItem>
                    <SelectItem value="Research">Research Tools</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {selectedCategory === 'Other' && (
          <FormField
            control={form.control}
            name="customCategory"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Custom Category Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your custom category (e.g., Quantum Computing, Blockchain AI)" {...field} className="bg-card" />
                </FormControl>
                <FormDescription>Specify your unique category for this AI tool.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="tagline"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tagline</FormLabel>
              <FormControl>
                <Input placeholder="Short, catchy description for search results" {...field} className="bg-card" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Detailed Description</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Explain how your AI works, use cases, and technical requirements..." 
                  className="min-h-[150px] bg-card resize-none"
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Technical Information Section */}
        <div className="space-y-6 p-6 border border-border rounded-xl bg-accent/20">
          <h3 className="text-lg font-semibold">Technical Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="technicalSpecs"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Technical Specifications</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Hardware requirements, API limits, supported formats, etc." 
                      className="min-h-[100px] bg-card resize-none"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="useCases"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Use Cases</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Primary applications and use cases (comma separated)" 
                      className="min-h-[100px] bg-card resize-none"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="requirements"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>System Requirements</FormLabel>
                  <FormControl>
                    <Input placeholder="Python 3.9+, 8GB RAM, CUDA 11.8+" {...field} className="bg-card" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="license"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>License Type</FormLabel>
                  <FormControl>
                    <Input placeholder="MIT, Apache 2.0, Commercial, etc." {...field} className="bg-card" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="documentation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Documentation URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://docs.yourproject.com" {...field} className="bg-card" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="demoUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Demo/Try It URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://demo.yourproject.com" {...field} className="bg-card" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="space-y-6 p-6 border border-border rounded-xl bg-accent/20">
          <h3 className="text-lg font-semibold">Contact Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="contactEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contact Email (Optional)</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="contact@yourcompany.com" {...field} className="bg-card" />
                  </FormControl>
                  <FormDescription>Buyers can contact you directly</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contactPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contact Phone (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="+1 (555) 123-4567" {...field} className="bg-card" />
                  </FormControl>
                  <FormDescription>For enterprise inquiries</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="allowMessages"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between space-y-0">
                <div className="space-y-0.5">
                  <FormLabel className="text-base">Allow Direct Messages</FormLabel>
                  <FormDescription>
                    Users can message you directly through JD Chase platform
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Asset Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-card">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="tool">SaaS Tool</SelectItem>
                    <SelectItem value="model">Raw Model / Weights</SelectItem>
                    <SelectItem value="api">API / Service</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {toolType === 'model' && (
            <FormField
              control={form.control}
              name="parameters"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Model Size</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 70B, 8x7B" {...field} className="bg-card" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={form.control}
            name="version"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Version</FormLabel>
                <FormControl>
                  <Input placeholder="1.0.0" {...field} className="bg-card" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-8 p-6 border border-border rounded-xl bg-accent/30">
          <FormField
            control={form.control}
            name="isFree"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between gap-4 space-y-0">
                <div className="space-y-0.5">
                  <FormLabel className="text-base font-semibold">Free of Charge</FormLabel>
                  <FormDescription>
                    Make this tool available for free to all users.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {!isFree && (
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Price (USD)</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input type="number" placeholder="49.99" {...field} className="pl-9 bg-card" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>

        <FormField
          control={form.control}
          name="tags"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Keywords / Tags</FormLabel>
              <FormControl>
                <Input placeholder="coding, rust, productivity (comma separated)" {...field} className="bg-card" />
              </FormControl>
              <FormDescription>Help users find your tool through search.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="hashtags"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Hashtags</FormLabel>
              <FormControl>
                <Input placeholder="#AI, #MachineLearning, #OpenSource (comma separated)" {...field} className="bg-card" />
              </FormControl>
              <FormDescription>Social media style hashtags for better discoverability.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full py-6 text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg transition-all">
          Publish to JD Chase
        </Button>
      </form>
    </Form>
  );
}

/**
 * SOCIAL POST FORM
 */
const postSchema = z.object({
  content: z.string().min(1, 'Content cannot be empty').max(280, 'Post too long'),
});

export function PostForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const { user } = useAuth();
  const [media, setMedia] = useState<string | null>(null);
  const form = useForm<z.infer<typeof postSchema>>({
    resolver: zodResolver(postSchema),
    defaultValues: { content: '' },
  });

  const handlePostSubmit = (values: z.infer<typeof postSchema>) => {
    const newPost = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user?.id || 'u1',
      content: values.content,
      media: media || undefined,
      likes: 0,
      comments: 0,
      shares: 0,
      timestamp: new Date().toISOString(),
    };
    onSubmit(newPost);
    form.reset();
    setMedia(null);
  };

  return (
    <Card className="border-none shadow-md overflow-hidden bg-card/50 backdrop-blur-sm">
      <CardContent className="p-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handlePostSubmit)} className="space-y-4">
            <div className="flex gap-3">
              <Avatar className="h-10 w-10 border border-border">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="What's the latest in AI?"
                          className="min-h-[100px] border-none bg-transparent focus-visible:ring-0 text-lg resize-none p-0 placeholder:text-muted-foreground/60"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <AnimatePresence>
                  {media && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="relative rounded-xl overflow-hidden border border-border"
                    >
                      <img src={media} alt="Preview" className="w-full h-48 object-cover" />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-8 w-8 rounded-full"
                        onClick={() => setMedia(null)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between pt-2 border-t border-border/50">
                  <div className="flex items-center gap-1">
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="icon" 
                      className="text-primary hover:bg-primary/10"
                      onClick={() => setMedia('https://images.unsplash.com/photo-1749006590324-d6b2e90ab1c0?q=80&w=800')}
                    >
                      <ImageIcon className="h-5 w-5" />
                    </Button>
                    <Button type="button" variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
                      <Video className="h-5 w-5" />
                    </Button>
                    <Button type="button" variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
                      <Hash className="h-5 w-5" />
                    </Button>
                    <Button type="button" variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
                      <Sparkles className="h-5 w-5" />
                    </Button>
                  </div>
                  
                  <Button 
                    type="submit" 
                    disabled={!form.watch('content').trim()}
                    className="rounded-full px-6 font-semibold bg-primary hover:bg-primary/90"
                  >
                    Post
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

/**
 * DIRECT MESSAGE FORM
 */
const messageSchema = z.object({
  content: z.string().min(1),
});

export function MessageForm({ recipientId, onSubmit }: { recipientId: string, onSubmit: (data: any) => void }) {
  const { user } = useAuth();
  const form = useForm<z.infer<typeof messageSchema>>({
    resolver: zodResolver(messageSchema),
    defaultValues: { content: '' },
  });

  const handleMessageSubmit = (values: z.infer<typeof messageSchema>) => {
    const newMessage = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: user?.id || 'u1',
      receiverId: recipientId,
      content: values.content,
      timestamp: new Date().toISOString(),
      status: 'sent' as const,
    };
    onSubmit(newMessage);
    form.reset();
  };

  return (
    <div className="p-4 bg-background/80 backdrop-blur-md border-t border-border">
      <Form {...form}>
        <form 
          onSubmit={form.handleSubmit(handleMessageSubmit)} 
          className="flex items-end gap-2 max-w-4xl mx-auto"
        >
          <div className="flex-1 bg-accent/50 rounded-2xl px-4 py-2 flex items-center gap-2 border border-transparent focus-within:border-primary/30 transition-all">
            <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground shrink-0">
              <Plus className="h-5 w-5" />
            </Button>
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input
                      placeholder="Write a message..."
                      className="border-none bg-transparent focus-visible:ring-0 shadow-none px-0"
                      autoComplete="off"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          <Button 
            type="submit" 
            size="icon" 
            className="h-10 w-10 rounded-full bg-primary hover:bg-primary/90 shrink-0"
            disabled={!form.watch('content').trim()}
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </Form>
    </div>
  );
}
