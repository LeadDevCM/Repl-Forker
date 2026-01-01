import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { insertPartnerContactSchema, type InsertPartnerContact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Wrench, DollarSign, Rocket, Heart, Mail, Menu, X } from "lucide-react";
import { Link } from "wouter";

export default function Partner() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<InsertPartnerContact>({
    resolver: zodResolver(insertPartnerContactSchema),
    defaultValues: {
      contactName: "",
      email: "",
      companyName: "",
      phone: "",
      website: "",
      message: ""
    }
  });

  const partnerContactMutation = useMutation({
    mutationFn: (data: InsertPartnerContact) => 
      apiRequest("POST", "/api/partner-contact", data),
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Thank you for your interest! We'll be in touch soon."
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit contact form. Please try again.",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: InsertPartnerContact) => {
    partnerContactMutation.mutate(data);
  };
  
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <nav className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3" data-testid="link-home-logo">
              <div className="font-rajdhani font-bold text-2xl text-white">SxS World</div>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-6 text-sm font-medium">
              <Link href="/" className="text-white/80 hover:text-adventure-orange transition-colors" data-testid="link-home">
                Home
              </Link>
              <Link href="/partner" className="text-adventure-orange" data-testid="link-partner-active">
                Partner
              </Link>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu-partner"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          
          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-600">
              <div className="flex flex-col space-y-4 pt-4">
                <Link 
                  href="/" 
                  className="text-white/80 hover:text-adventure-orange transition-colors text-center py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="link-home-mobile"
                >
                  Home
                </Link>
                <Link 
                  href="/partner" 
                  className="text-adventure-orange text-center py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="link-partner-mobile"
                >
                  Partner
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
          style={{
            backgroundImage: "url('/sxs-hero-background.jpg')"
          }}
        />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-rajdhani font-bold text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight text-white" data-testid="text-partner-hero-title">
              Partner with <span className="text-adventure-orange">SxS World</span>
            </h1>
            
            <h2 className="font-rajdhani text-2xl md:text-3xl font-medium text-white/90 mb-8 tracking-wide" data-testid="text-partner-hero-subtitle">
              Join the Largest SxS/UTV Affiliate Platform in the World
            </h2>
            
            <p className="text-xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed" data-testid="text-partner-hero-description">
              We're building something big—and we want you in.
            </p>
          </div>
        </div>
      </section>
      {/* Mission Section */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              SxS World is creating the world's largest affiliate marketing platform focused exclusively on the SxS and UTV industry. Our mission is simple:
            </p>
            
            <div className="bg-gradient-to-r from-adventure-orange/20 to-action-yellow/20 border border-adventure-orange/30 rounded-2xl p-8 mb-12">
              <div className="text-4xl mb-4">👉</div>
              <h3 className="font-rajdhani font-bold text-2xl md:text-3xl mb-4 text-white">
                Help you generate more revenue with lower costs.
              </h3>
              <p className="text-lg text-white/90 leading-relaxed">
                No more outdated advertising models. No more wasted spend.
              </p>
            </div>
            
            <p className="text-lg text-white/80 leading-relaxed">
              By leveraging our rapidly growing network of off-road enthusiasts, riding clubs, and content creators, you can connect directly with customers who are ready to upgrade—and already in love with the lifestyle.
            </p>
          </div>
        </div>
      </section>
      {/* Why Partner Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-rajdhani font-bold text-4xl md:text-5xl mb-12 text-white text-center" data-testid="text-why-partner-title">
              Why Partner with <span className="text-adventure-orange">SxS World?</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {/* Niche Market Card */}
              <Card className="bg-gray-700/50 border-gray-600 hover:border-adventure-orange/50 transition-all duration-300">
                <CardContent className="p-8">
                  <Wrench className="w-12 h-12 mb-4 text-adventure-orange" />
                  <h3 className="font-rajdhani font-bold text-xl mb-4 text-white">High-Converting Niche Market</h3>
                  <p className="text-gray-300 leading-relaxed">
                    🔧 Tap into a high-converting, niche market of passionate SxS/UTV owners.
                  </p>
                </CardContent>
              </Card>
              
              {/* Cost Reduction Card */}
              <Card className="bg-gray-700/50 border-gray-600 hover:border-adventure-orange/50 transition-all duration-300">
                <CardContent className="p-8">
                  <DollarSign className="w-12 h-12 mb-4 text-adventure-orange" />
                  <h3 className="font-rajdhani font-bold text-xl mb-4 text-white">Cut Marketing Costs</h3>
                  <p className="text-gray-300 leading-relaxed">
                    💸 Cut your marketing costs by turning your satisfied customers into loyal brand ambassadors.
                  </p>
                </CardContent>
              </Card>
              
              {/* Growth Card */}
              <Card className="bg-gray-700/50 border-gray-600 hover:border-adventure-orange/50 transition-all duration-300">
                <CardContent className="p-8">
                  <Rocket className="w-12 h-12 mb-4 text-adventure-orange" />
                  <h3 className="font-rajdhani font-bold text-xl mb-4 text-white">Grow With Us</h3>
                  <p className="text-gray-300 leading-relaxed">
                    🚀 Grow with us as we expand the most targeted affiliate network in the industry.
                  </p>
                </CardContent>
              </Card>
              
              {/* Community Support Card */}
              <Card className="bg-gray-700/50 border-gray-600 hover:border-adventure-orange/50 transition-all duration-300">
                <CardContent className="p-8">
                  <Heart className="w-12 h-12 mb-4 text-adventure-orange" />
                  <h3 className="font-rajdhani font-bold text-xl mb-4 text-white">Support the Community</h3>
                  <p className="text-gray-300 leading-relaxed">
                    🤝 Support the community—a portion of every sale goes back to riding clubs and charitable causes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      {/* Value Proposition Section */}
      <section className="py-20 bg-gray-800 relative">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{
            backgroundImage: "url('/sxs-community-background.jpg')"
          }}
        />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-rajdhani font-bold text-4xl md:text-5xl mb-8 text-white" data-testid="text-heavy-lifting-title">
              Let us do the <span className="text-adventure-orange">heavy lifting.</span>
            </h2>
            
            <p className="text-xl text-white/90 mb-12 leading-relaxed max-w-3xl mx-auto">
              You focus on building great products—we'll connect them to the riders who want them most.
            </p>
            
            {/* Contact Form */}
            <Card className="bg-gradient-to-r from-adventure-orange/20 to-action-yellow/20 border-adventure-orange/30">
              <CardContent className="p-8 md:p-12 text-[#0d0b0a] bg-[#000000cf]">
                <Mail className="w-16 h-16 mx-auto mb-6 text-adventure-orange" />
                <h3 className="font-rajdhani font-bold text-3xl md:text-4xl mb-6 text-white" data-testid="text-ready-to-partner">
                  Ready to Partner?
                </h3>
                <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                  📩 Contact us now to learn more and secure your spot in the next evolution of SxS marketing.
                </p>
                
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto" data-testid="form-partner-contact">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="contactName" className="text-white font-medium">Contact Name *</Label>
                      <Input
                        id="contactName"
                        {...form.register("contactName")}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                        placeholder="Your full name"
                        data-testid="input-contact-name"
                      />
                      {form.formState.errors.contactName && (
                        <p className="text-red-400 text-sm">{form.formState.errors.contactName.message}</p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white font-medium">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        {...form.register("email")}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                        placeholder="your@company.com"
                        data-testid="input-partner-email"
                      />
                      {form.formState.errors.email && (
                        <p className="text-red-400 text-sm">{form.formState.errors.email.message}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="companyName" className="text-white font-medium">Company Name *</Label>
                      <Input
                        id="companyName"
                        {...form.register("companyName")}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                        placeholder="Your company"
                        data-testid="input-company-name"
                      />
                      {form.formState.errors.companyName && (
                        <p className="text-red-400 text-sm">{form.formState.errors.companyName.message}</p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-white font-medium">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        {...form.register("phone")}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                        placeholder="(555) 123-4567"
                        data-testid="input-phone"
                      />
                      {form.formState.errors.phone && (
                        <p className="text-red-400 text-sm">{form.formState.errors.phone.message}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="website" className="text-white font-medium">Website</Label>
                    <Input
                      id="website"
                      type="url"
                      {...form.register("website")}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                      placeholder="https://yourcompany.com"
                      data-testid="input-website"
                    />
                    {form.formState.errors.website && (
                      <p className="text-red-400 text-sm">{form.formState.errors.website.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-white font-medium">Message *</Label>
                    <Textarea
                      id="message"
                      {...form.register("message")}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50 min-h-[120px]"
                      placeholder="Tell us about your products, target audience, and partnership goals..."
                      data-testid="input-message"
                    />
                    {form.formState.errors.message && (
                      <p className="text-red-400 text-sm">{form.formState.errors.message.message}</p>
                    )}
                  </div>
                  
                  <Button 
                    type="submit"
                    disabled={partnerContactMutation.isPending}
                    className="w-full bg-adventure-orange hover:bg-orange-600 text-white font-rajdhani font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                    data-testid="button-submit-partner"
                  >
                    {partnerContactMutation.isPending ? "Sending..." : "Send Partnership Inquiry"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="py-12 bg-gray-900 border-t border-gray-700">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="font-rajdhani font-bold text-2xl text-white mb-2">SxS World</div>
              <p className="text-gray-400">The future of off-road is coming.</p>
            </div>
            
            <div className="flex space-x-4">
              <Link href="/" className="text-gray-400 hover:text-adventure-orange transition-colors" data-testid="link-footer-home">
                Home
              </Link>
              <Link href="/partner" className="text-gray-400 hover:text-adventure-orange transition-colors" data-testid="link-footer-partner">
                Partner
              </Link>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 SxS World. All rights reserved. Built for adventure.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
