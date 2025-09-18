import Card from "@/components/Card";
import Button from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export default function About() {
  return (
    <div className="page-enter relative z-10">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <ScrollReveal>
            <h1 className="text-6xl md:text-8xl font-black text-black mb-8 text-center">
              ABOUT <span className="text-blue-600">STRATEGEN</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <div className="max-w-4xl mx-auto text-center mb-16">
              <p className="text-xl md:text-2xl font-bold text-black mb-8">
                A data-driven digital strategy agency founded on research excellence and analytical precision
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Personal Story Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="max-w-6xl mx-auto">
              <Card className="p-12" variant="blue">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-8 text-center">
                  OUR <span className="text-black">FOUNDATION</span>
                </h2>
                <p className="text-lg md:text-xl font-medium text-blue-100 text-center max-w-4xl mx-auto">
                  StrateGen was founded to bridge the critical gap between data intelligence and digital implementation. 
                  After witnessing countless businesses make expensive digital mistakes without proper research, 
                  our agency was built on a simple principle: strategy without research is just expensive guesswork. 
                  Every project we undertake starts with understanding your market, competitors, and opportunities.
                </p>
              </Card>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-black text-black mb-16 text-center">
              OUR <span className="text-blue-600">APPROACH</span>
            </h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <ScrollReveal delay={200}>
              <Card className="p-8 text-center h-full">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">📊</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">RESEARCH FIRST</h3>
                <p className="text-gray-700 font-medium">
                  Never start a project without understanding the market
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={300}>
              <Card className="p-8 text-center h-full" variant="blue">
                <div className="w-16 h-16 bg-white border-4 border-black mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-blue-600">💬</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">TRANSPARENT COMMUNICATION</h3>
                <p className="text-blue-100 font-medium">
                  You&apos;ll always know what we&apos;re working on and why
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={400}>
              <Card className="p-8 text-center h-full">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">📈</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">RESULTS-FOCUSED</h3>
                <p className="text-gray-700 font-medium">
                  Every solution is designed to drive measurable growth
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={500}>
              <Card className="p-8 text-center h-full" variant="blue">
                <div className="w-16 h-16 bg-white border-4 border-black mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-blue-600">👤</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">PERSONAL ATTENTION</h3>
                <p className="text-blue-100 font-medium">
                  Direct access to our founder throughout your project
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={600}>
              <Card className="p-8 text-center h-full">
                <div className="w-16 h-16 bg-blue-600 border-4 border-black mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">🎓</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">CONTINUOUS LEARNING</h3>
                <p className="text-gray-700 font-medium">
                  Always staying updated with latest trends and technologies
                </p>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Founder Profile Section */}
      <section className="py-20 px-6 bg-black">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-16 text-center">
              MEET OUR <span className="text-blue-600">FOUNDER</span>
            </h2>
          </ScrollReveal>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <ScrollReveal delay={200}>
                <Card className="p-8" variant="blue">
                  <h3 className="text-3xl md:text-4xl font-black text-white mb-6">
                    ABHISHEK KUMAR
                  </h3>
                  <p className="text-xl font-bold text-blue-100 mb-6">
                    Founder & Lead Strategist
                  </p>
                  <p className="text-lg font-medium text-blue-100 mb-6">
                    Abhishek brings a unique combination of research expertise and analytical thinking 
                    to StrateGen&apos;s strategic approach. His methodology centers on creating detailed, 
                    data-driven strategies, continuously monitoring their performance, and making 
                    precise adjustments to ensure optimal results.
                  </p>
                  <p className="text-lg font-medium text-blue-100">
                    Under his leadership, StrateGen has developed a reputation for turning complex 
                    market data into actionable business strategies that deliver measurable growth 
                    for our clients.
                  </p>
                </Card>
              </ScrollReveal>
              
              <ScrollReveal delay={400}>
                <div className="space-y-6">
                  <Card className="p-6">
                    <h4 className="text-xl font-black text-black mb-3">Research-Driven Leadership</h4>
                    <p className="text-gray-700 font-medium">
                      Every strategic decision at StrateGen starts with comprehensive research and market analysis
                    </p>
                  </Card>
                  
                  <Card className="p-6" variant="blue">
                    <h4 className="text-xl font-black text-white mb-3">Analytical Precision</h4>
                    <p className="text-blue-100 font-medium">
                      Transforms complex data sets into clear, actionable insights for business growth
                    </p>
                  </Card>
                  
                  <Card className="p-6">
                    <h4 className="text-xl font-black text-black mb-3">Continuous Optimization</h4>
                    <p className="text-gray-700 font-medium">
                      Monitors strategy performance and implements real-time adjustments for maximum impact
                    </p>
                  </Card>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-black text-black mb-16 text-center">
              AGENCY <span className="text-blue-600">EXPERTISE</span>
            </h2>
          </ScrollReveal>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScrollReveal delay={200}>
                <Card className="p-6" variant="blue">
                  <h3 className="text-xl font-black text-white mb-3">Digital Strategy & Implementation</h3>
                  <p className="text-blue-100 font-medium">End-to-end digital transformation planning and execution</p>
                </Card>
              </ScrollReveal>
              
              <ScrollReveal delay={300}>
                <Card className="p-6">
                  <h3 className="text-xl font-black text-black mb-3">Market Research & Competitive Analysis</h3>
                  <p className="text-gray-700 font-medium">Deep market insights and competitor intelligence</p>
                </Card>
              </ScrollReveal>
              
              <ScrollReveal delay={400}>
                <Card className="p-6">
                  <h3 className="text-xl font-black text-black mb-3">Web Development & Automation</h3>
                  <p className="text-gray-700 font-medium">Technical implementation and process automation</p>
                </Card>
              </ScrollReveal>
              
              <ScrollReveal delay={500}>
                <Card className="p-6" variant="blue">
                  <h3 className="text-xl font-black text-white mb-3">Business Process Optimization</h3>
                  <p className="text-blue-100 font-medium">Streamlining operations for maximum efficiency</p>
                </Card>
              </ScrollReveal>
              
              <ScrollReveal delay={600}>
                <Card className="p-6 md:col-span-2" variant="blue">
                  <h3 className="text-xl font-black text-white mb-3 text-center">Data Analysis & Insights</h3>
                  <p className="text-blue-100 font-medium text-center">Converting raw data into actionable business intelligence</p>
                </Card>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-black text-black mb-16 text-center">
              OUR <span className="text-blue-600">VALUES</span>
            </h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20">
            <ScrollReveal delay={200}>
              <Card className="p-8" variant="blue">
                <h3 className="text-3xl font-black text-white mb-6">INTEGRITY</h3>
                <p className="text-lg font-medium text-blue-100">
                  Honest recommendations that serve client interests, even when it means less revenue for us
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={300}>
              <Card className="p-8">
                <h3 className="text-3xl font-black text-black mb-6">EXCELLENCE</h3>
                <p className="text-lg font-medium text-gray-700">
                  Delivering work that represents the highest standards of our agency
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={400}>
              <Card className="p-8">
                <h3 className="text-3xl font-black text-black mb-6">GROWTH</h3>
                <p className="text-lg font-medium text-gray-700">
                  Your success is our success - we measure our achievements by your results
                </p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={500}>
              <Card className="p-8" variant="blue">
                <h3 className="text-3xl font-black text-white mb-6">INNOVATION</h3>
                <p className="text-lg font-medium text-blue-100">
                  Constantly evolving our methodologies to find better solutions for complex challenges
                </p>
              </Card>
            </ScrollReveal>
          </div>
          
          {/* CTA Section */}
          <ScrollReveal delay={600}>
            <div className="text-center">
              <h2 className="text-4xl md:text-6xl font-black text-black mb-8">
                READY TO <span className="text-blue-600">PARTNER WITH US?</span>
              </h2>
              <Link href="/contact">
                <Button variant="primary" size="lg" className="hover-lift">
                  START YOUR PROJECT
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}