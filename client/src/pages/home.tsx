import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertEmailSignupSchema } from "@shared/schema";
import { z } from "zod";
import { 
  ChevronDown, 
  Check, 
  Loader2, 
  Facebook, 
  Instagram, 
  Youtube, 
  Twitter,
  ArrowRight,
  Mountain,
  Wrench,
  Users,
  Menu,
  X
} from "lucide-react";


type EmailSignupData = z.infer<typeof insertEmailSignupSchema>;

export default function Home() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<EmailSignupData>({
    resolver: zodResolver(insertEmailSignupSchema),
    defaultValues: {
      email: "",
    },
  });

  const emailSignupMutation = useMutation({
    mutationFn: async (data: EmailSignupData) => {
      const response = await apiRequest("POST", "/api/email-signup", data);
      return response.json();
    },
    onSuccess: (data) => {
      setIsSuccess(true);
      toast({
        title: "Welcome to SxS World!",
        description: "You'll be the first to know when we launch.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Signup Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: EmailSignupData) => {
    emailSignupMutation.mutate(data);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 bg-black/20 backdrop-blur-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src="/sxs-world-logo.png" 
              alt="SxS World Logo" 
              className="h-12 w-auto"
              data-testid="img-logo"
            />
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 text-sm font-medium">
            <Link href="/partner" className="text-white/80 hover:text-adventure-orange transition-colors" data-testid="link-partner">
              Partner
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/20">
            <div className="flex flex-col space-y-4 pt-4">
              <Link 
                href="/partner" 
                className="text-white/80 hover:text-adventure-orange transition-colors text-center py-2"
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid="link-partner-mobile"
              >
                Partner
              </Link>
              <button 
                onClick={() => {
                  scrollToSection('signup');
                  setIsMobileMenuOpen(false);
                }}
                className="text-white/80 hover:text-adventure-orange transition-colors text-center py-2"
                data-testid="button-signup-mobile"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </nav>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
          style={{
            backgroundImage: "url('/sxs-hero-background.jpg')"
          }}
        />
        
        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            
            
            
            
            <motion.h1 
              className="font-rajdhani font-bold text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              data-testid="text-hero-title"
            >
              <span className="text-white">SxS World</span><br />
              <span className="text-adventure-orange">is Coming Soon!</span>
            </motion.h1>
            
            <motion.p 
              className="font-rajdhani text-xl md:text-3xl font-medium text-white/90 mb-8 tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              data-testid="text-hero-subtitle"
            >
              The Ultimate Hub for SxS & UTV Enthusiasts Worldwide
            </motion.p>
            
            <motion.p 
              className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              data-testid="text-hero-description"
            >
              Get ready to experience the future of off-road.
            </motion.p>
            
            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button 
                onClick={() => scrollToSection('signup')}
                className="bg-adventure-orange hover:bg-orange-600 text-white font-rajdhani font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl"
                data-testid="button-join-movement"
              >
                <span>Join the Movement</span>
                <ArrowRight className="ml-3 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>
      {/* Value Proposition Section */}
      <section id="about" className="py-20 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-rajdhani font-bold text-4xl md:text-5xl mb-12 text-white" data-testid="text-about-title">
              Building the <span className="text-adventure-orange">Largest Global Community</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {/* Community Card */}
              <Card className="bg-gray-700/50 border-gray-600 hover:border-adventure-orange/50 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">🏁</div>
                  <h3 className="font-rajdhani font-bold text-xl mb-4 text-white">Connect with Enthusiasts</h3>
                  <p className="text-gray-300 leading-relaxed">
                    SxS World is building the largest global community of SxS and UTV lovers—connecting passionate riders with the top brands and manufacturers in the industry.
                  </p>
                </CardContent>
              </Card>
              
              {/* Gear Card */}
              <Card className="bg-gray-700/50 border-gray-600 hover:border-adventure-orange/50 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">⚙️</div>
                  <h3 className="font-rajdhani font-bold text-xl mb-4 text-white">Best Gear & Upgrades</h3>
                  <p className="text-gray-300 leading-relaxed">
                    But we're doing more than just offering the best gear and upgrades...
                  </p>
                </CardContent>
              </Card>
            </div>
            
            {/* Giving Back Highlight */}
            <Card className="bg-gradient-to-r from-adventure-orange/20 to-action-yellow/20 border-adventure-orange/30">
              <CardContent className="p-8 md:p-12 bg-[#000000f5]">
                <h3 className="font-rajdhani font-bold text-3xl md:text-4xl mb-6 text-white">
                  We're giving back. ❤️
                </h3>
                <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
                  Every purchase made through SxS World helps support the clubs, riding groups, and charities you care about—with a portion of every sale donated directly back to your chosen organization.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Community Section */}
      <section id="community" className="py-20 bg-gray-900 relative">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{
            backgroundImage: "url('/sxs-community-background.jpg')"
          }}
        />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-rajdhani font-bold text-4xl md:text-5xl mb-12 text-white" data-testid="text-community-title">
              Your New <span className="text-adventure-orange">Home Base</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="text-center">
                <Mountain className="w-12 h-12 mx-auto mb-4 text-adventure-orange" />
                <h3 className="font-rajdhani font-bold text-xl mb-4 text-white">Blazing Trails</h3>
                <p className="text-gray-300">Discover new adventures and share your favorite routes with the community.</p>
              </div>
              
              <div className="text-center">
                <Wrench className="w-12 h-12 mx-auto mb-4 text-adventure-orange" />
                <h3 className="font-rajdhani font-bold text-xl mb-4 text-white">Building Rigs</h3>
                <p className="text-gray-300">Get expert advice and showcase your custom builds with fellow enthusiasts.</p>
              </div>
              
              <div className="text-center">
                <Users className="w-12 h-12 mx-auto mb-4 text-adventure-orange" />
                <h3 className="font-rajdhani font-bold text-xl mb-4 text-white">Off-Road Family</h3>
                <p className="text-gray-300">Support your riding community and connect with like-minded adventurers.</p>
              </div>
            </div>
            
            <p className="text-xl text-white/90 font-medium">
              Whether you're blazing trails, building rigs, or supporting your off-road family—SxS World is your new home base.
            </p>
          </div>
        </div>
      </section>
      {/* Email Signup Section */}
      <section id="signup" className="py-20 bg-gradient-to-br from-adventure-orange to-action-yellow">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-5xl mb-6">👉</div>
            <h2 className="font-rajdhani font-bold text-4xl md:text-5xl mb-8 text-white" data-testid="text-signup-title">
              Join the movement.
            </h2>
            
            <p className="text-lg md:text-xl text-white/90 mb-12 leading-relaxed">
              Sign up below to be the first to know when we launch and gain early access to exclusive offers, giveaways, and more.
            </p>
            
            {/* Email Form */}
            {!isSuccess ? (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-md mx-auto" data-testid="form-email-signup">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input 
                                {...field}
                                type="email"
                                placeholder="Enter your email address"
                                className="w-full px-6 py-4 text-gray-900 placeholder-gray-500 bg-white rounded-full border-0 focus:ring-4 focus:ring-white/30 focus:outline-none font-medium text-lg"
                                data-testid="input-email"
                              />
                            </FormControl>
                            <FormMessage className="text-white/90 text-sm mt-2" />
                          </FormItem>
                        )}
                      />
                    </div>
                    <Button 
                      type="submit"
                      disabled={emailSignupMutation.isPending}
                      className="bg-deep-blue hover:bg-blue-800 text-white font-rajdhani font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap"
                      data-testid="button-submit-email"
                    >
                      {emailSignupMutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Joining...
                        </>
                      ) : (
                        "Get Early Access"
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            ) : (
              /* Success Message */
              (<Card className="bg-white/20 border-white/30" data-testid="card-signup-success">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">🎉</div>
                  <h3 className="font-rajdhani font-bold text-2xl mb-2 text-white">Welcome to the SxS World Family!</h3>
                  <p className="text-white/90">You'll be the first to know when we launch. Get ready for an incredible ride!</p>
                </CardContent>
              </Card>)
            )}
            
            <p className="text-white/80 text-sm mt-8">
              No spam, ever. We respect your inbox as much as we respect the trails.
            </p>
          </div>
        </div>
      </section>
      {/* Social Proof Section */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="font-rajdhani font-bold text-3xl mb-6 text-white" data-testid="text-trust-title">
                  Trusted by Off-Road Communities
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-adventure-orange mr-3" />
                    <span>Partnering with leading SxS manufacturers</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-adventure-orange mr-3" />
                    <span>Supporting local riding clubs nationwide</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-adventure-orange mr-3" />
                    <span>Built by enthusiasts, for enthusiasts</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <img 
                  src="/sxs-community-background.jpg" 
                  alt="Off-road community gathering with SxS vehicles at night" 
                  className="rounded-2xl shadow-2xl w-full h-auto"
                  data-testid="img-community"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-adventure-orange/20 to-transparent rounded-2xl" />
              </div>
            </div>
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
            
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-adventure-orange transition-colors" data-testid="link-facebook">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-adventure-orange transition-colors" data-testid="link-instagram">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-adventure-orange transition-colors" data-testid="link-youtube">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-adventure-orange transition-colors" data-testid="link-twitter">
                <Twitter className="w-6 h-6" />
              </a>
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
