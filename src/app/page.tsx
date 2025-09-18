import Link from "next/link";
import Button from "@/components/Button";
import Card from "@/components/Card";
import TypingText from "@/components/TypingText";
import AnimatedCounter from "@/components/AnimatedCounter";
import ScrollReveal from "@/components/ScrollReveal";
import TestimonialCarousel from "@/components/TestimonialCarousel";

export default function Home() {
  return (
    <div className="page-enter relative z-10">
      {/* Enhanced Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden z-10">
        <div className="container mx-auto text-center relative z-10">
          <ScrollReveal delay={200}>
            <h1 className="text-6xl md:text-8xl font-black text-black mb-6 leading-tight">
              STRATEGIC
              <br />
              <TypingText 
                words={["EXCELLENCE", "INNOVATION", "TRANSFORMATION", "SUCCESS"]}
                className="text-blue-600 text-glow"
              />
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={400}>
            <p className="text-xl md:text-2xl font-bold text-black mb-8 max-w-3xl mx-auto">
              We transform businesses through innovative strategies, cutting-edge research, 
              and exceptional execution that drives <span className="text-blue-600">measurable results</span>.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={600}>
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <Link href="/contact">
                <Button variant="primary" size="lg" className="hover-lift">
                  GET STARTED
                </Button>
              </Link>
              <Link href="/our-work">
                <Button variant="outline" size="lg" className="hover-lift">
                  VIEW OUR WORK
                </Button>
              </Link>
            </div>
          </ScrollReveal>

          {/* Stats Section */}
          <ScrollReveal delay={800}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-blue-600 mb-2">
                  <AnimatedCounter end={25} suffix="+" />
                </div>
                <p className="text-lg font-bold text-black">Projects Completed</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-blue-600 mb-2">
                  <AnimatedCounter end={100} suffix="%" />
                </div>
                <p className="text-lg font-bold text-black">Client Satisfaction</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-blue-600 mb-2">
                  <AnimatedCounter end={150} suffix="%" />
                </div>
                <p className="text-lg font-bold text-black">Average Growth</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-600 border-4 border-black animate-pulse opacity-20"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 bg-black border-4 border-blue-600 animate-pulse opacity-20"></div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 px-6 bg-gray-50 relative">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-black text-center text-black mb-16 text-glow">
              WHAT WE DO FOR YOUR BUSINESS
            </h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ScrollReveal direction="left" delay={200}>
              <Card className="p-8 card-3d hover-lift h-full">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">🌐</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">COMPLETE WEBSITE DEVELOPMENT</h3>
                <p className="text-lg font-medium text-gray-700">
                  From concept to launch, mobile-responsive websites that convert visitors into customers.
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={400}>
              <Card className="p-8 card-3d hover-lift h-full">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">📊</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">COMPETITOR & INDUSTRY ANALYSIS</h3>
                <p className="text-lg font-medium text-gray-700">
                  Deep market research that reveals exactly what your competition is doing and how to beat them.
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal direction="right" delay={600}>
              <Card className="p-8 card-3d hover-lift h-full">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">⚡</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">FULL-STACK AUTOMATIONS</h3>
                <p className="text-lg font-medium text-gray-700">
                  Smart systems that handle repetitive tasks so you can focus on growing your business.
                </p>
              </Card>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={800}>
              <Card className="p-8 card-3d hover-lift h-full">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">🚀</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">DIGITAL FOUNDATION SETUP</h3>
                <p className="text-lg font-medium text-gray-700">
                  Everything you need to establish a strong online presence from day one.
                </p>
              </Card>
            </ScrollReveal>
          </div>
        </div>
        
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-24 h-24 border-4 border-blue-600 opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border-4 border-black opacity-10 animate-pulse"></div>
      </section>

      {/* Why Choose Strategen Section */}
      <section className="py-20 px-6 bg-white relative">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-black text-center text-black mb-16 text-glow">
              WHY SMART BUSINESSES CHOOSE <span className="text-blue-600">DATA-DRIVEN SOLUTIONS</span>
            </h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ScrollReveal direction="left" delay={200}>
              <Card className="p-8 card-3d hover-lift h-full text-center">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center mx-auto">
                  <span className="text-2xl font-black text-white">🔍</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">RESEARCH-FIRST APPROACH</h3>
                <p className="text-lg font-medium text-gray-700">
                  Every project starts with comprehensive market and competitor analysis.
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={400}>
              <Card className="p-8 card-3d hover-lift h-full text-center">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center mx-auto">
                  <span className="text-2xl font-black text-white">💰</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">TRANSPARENT INVESTMENT</h3>
                <p className="text-lg font-medium text-gray-700">
                  Clear pricing estimates upfront, no hidden surprises.
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal direction="right" delay={600}>
              <Card className="p-8 card-3d hover-lift h-full text-center">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center mx-auto">
                  <span className="text-2xl font-black text-white">👤</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">DEDICATED SUPPORT</h3>
                <p className="text-lg font-medium text-gray-700">
                  Direct access to our expert team throughout your project lifecycle.
                </p>
              </Card>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={800}>
              <Card className="p-8 card-3d hover-lift h-full text-center">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center mx-auto">
                  <span className="text-2xl font-black text-white">📈</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">RESULTS-FOCUSED</h3>
                <p className="text-lg font-medium text-gray-700">
                  Every solution is designed to drive measurable business growth.
                </p>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-black text-white relative">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-black text-center mb-16 text-glow">
              OUR PROCESS: FROM <span className="text-blue-400">ANALYSIS</span> TO RESULTS
            </h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ScrollReveal direction="left" delay={200}>
              <Card className="p-8 card-3d hover-lift h-full bg-gray-900 border-4 border-blue-600">
                <div className="w-16 h-16 bg-blue-600 border-4 border-white mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">01</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">DISCOVERY & ANALYSIS</h3>
                <p className="text-lg font-medium text-gray-300">
                  We dive deep into your industry, competitors, and target market.
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={400}>
              <Card className="p-8 card-3d hover-lift h-full bg-gray-900 border-4 border-blue-600">
                <div className="w-16 h-16 bg-blue-600 border-4 border-white mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">02</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">STRATEGIC PLANNING</h3>
                <p className="text-lg font-medium text-gray-300">
                  Create a custom roadmap based on data insights.
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal direction="right" delay={600}>
              <Card className="p-8 card-3d hover-lift h-full bg-gray-900 border-4 border-blue-600">
                <div className="w-16 h-16 bg-blue-600 border-4 border-white mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">03</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">IMPLEMENTATION</h3>
                <p className="text-lg font-medium text-gray-300">
                  Build, develop, and deploy your solutions.
                </p>
              </Card>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={800}>
              <Card className="p-8 card-3d hover-lift h-full bg-gray-900 border-4 border-blue-600">
                <div className="w-16 h-16 bg-blue-600 border-4 border-white mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">04</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">OPTIMIZATION</h3>
                <p className="text-lg font-medium text-gray-300">
                  Monitor performance and refine for maximum results.
                </p>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 px-6 bg-blue-600 text-white relative">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <h2 className="text-4xl md:text-6xl font-black mb-8 text-glow">
                ABOUT <span className="text-black">STRATEGEN</span>
              </h2>
              <p className="text-xl font-medium mb-8 leading-relaxed">
                StrateGen is a professional digital agency specializing in data-driven business solutions. We help 
                businesses make informed digital decisions through strategic web development, comprehensive market 
                analysis, and smart automation solutions that deliver measurable results.
              </p>
              <Link href="/about">
                <Button variant="secondary" className="hover-lift">
                  LEARN MORE ABOUT OUR APPROACH
                </Button>
              </Link>
            </ScrollReveal>
            
            <ScrollReveal direction="right" delay={300}>
              <Card className="p-8 card-3d bg-white text-black border-4 border-black">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-black text-blue-600 mb-2">
                      <AnimatedCounter end={25} suffix="+" />
                    </div>
                    <p className="font-bold">Successful Projects</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-blue-600 mb-2">
                      <AnimatedCounter end={3} suffix="+" />
                    </div>
                    <p className="font-bold">Years Experience</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-blue-600 mb-2">
                      <AnimatedCounter end={15} suffix="+" />
                    </div>
                    <p className="font-bold">Industries Served</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-blue-600 mb-2">
                      <AnimatedCounter end={4} suffix="" />
                    </div>
                    <p className="font-bold">Happy Clients</p>
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-black text-center text-black mb-16 text-glow">
              LATEST <span className="text-blue-600">INSIGHTS</span> & STRATEGIES
            </h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <ScrollReveal direction="left" delay={200}>
              <Card className="p-6 card-3d hover-lift">
                <div className="h-48 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center">
                  <span className="text-4xl font-black text-white">📈</span>
                </div>
                <h3 className="text-xl font-black text-black mb-3">Market Analysis Strategies for 2025</h3>
                <p className="text-gray-700 font-medium mb-4">
                  Discover the latest techniques for competitive analysis and market positioning.
                </p>
                <p className="text-sm font-bold text-blue-600">Coming Soon</p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={400}>
              <Card className="p-6 card-3d hover-lift">
                <div className="h-48 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center">
                  <span className="text-4xl font-black text-white">⚡</span>
                </div>
                <h3 className="text-xl font-black text-black mb-3">Automation ROI: Real Case Studies</h3>
                <p className="text-gray-700 font-medium mb-4">
                  How businesses saved 40+ hours per week with smart automation solutions.
                </p>
                <p className="text-sm font-bold text-blue-600">Coming Soon</p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal direction="right" delay={600}>
              <Card className="p-6 card-3d hover-lift">
                <div className="h-48 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center">
                  <span className="text-4xl font-black text-white">🎯</span>
                </div>
                <h3 className="text-xl font-black text-black mb-3">Digital Strategy Framework</h3>
                <p className="text-gray-700 font-medium mb-4">
                  The proven 4-step framework we use to transform businesses digitally.
                </p>
                <p className="text-sm font-bold text-blue-600">Coming Soon</p>
              </Card>
            </ScrollReveal>
          </div>
          
          <ScrollReveal delay={800}>
            <div className="text-center">
              <Link href="/research">
                <Button variant="outline" className="hover-lift">
                  READ ALL INSIGHTS
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6 bg-black text-white relative overflow-hidden">
        <div className="container mx-auto text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-black mb-8">
              READY TO DOMINATE
              <br />
              YOUR <span className="text-blue-400">MARKET?</span>
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <p className="text-xl font-bold mb-12 max-w-2xl mx-auto">
              Let's discuss how data-driven digital solutions can transform your business.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={400}>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact">
                <Button variant="primary" size="lg" className="hover-lift">
                  BOOK FREE STRATEGY SESSION
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary" size="lg" className="hover-lift">
                  GET CUSTOM QUOTE
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-blue-600 opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-blue-400 opacity-10 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-128 h-128 border border-blue-800 opacity-5 animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
      </section>
    </div>
  );
}
