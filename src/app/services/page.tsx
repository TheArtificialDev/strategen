import Card from "@/components/Card";
import Button from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";
import TestimonialCarousel from "@/components/TestimonialCarousel";

export default function Services() {
  return (
    <div className="page-enter min-h-screen relative z-10">
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <ScrollReveal>
            <h1 className="text-6xl md:text-8xl font-black text-black mb-8 text-center text-glow">
              OUR <span className="text-blue-600">SERVICES</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <p className="text-xl font-bold text-center text-black mb-16 max-w-4xl mx-auto">
              Complete Business Intelligence Package with end-to-end implementation and ongoing optimization.
            </p>
          </ScrollReveal>
          
          {/* Main Service Card */}
          <div className="max-w-6xl mx-auto mb-20">
            <ScrollReveal delay={300}>
              <Card className="p-12 card-3d hover-lift" variant="blue">
                <div className="text-center mb-8">
                  <div className="w-24 h-24 bg-white border-4 border-black mx-auto mb-6 flex items-center justify-center">
                    <span className="text-4xl font-black text-blue-600">🧠</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                    COMPLETE BUSINESS INTELLIGENCE PACKAGE
                  </h2>
                  <p className="text-xl font-bold text-blue-100 mb-8">
                    We perform detailed analysis on competitors, industry, customer base, and market dynamics to reveal actionable insights that transform your business approach.
                  </p>
                </div>

                {/* Three Main Pillars */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                  {/* Intelligence Analysis */}
                  <div className="bg-white p-8 border-4 border-black shadow-[6px_6px_0px_0px_#000]">
                    <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-4 flex items-center justify-center">
                      <span className="text-2xl font-black text-white">�</span>
                    </div>
                    <h3 className="text-2xl font-black text-black mb-4">INTELLIGENCE ANALYSIS</h3>
                    <p className="text-lg font-medium text-gray-700 mb-4">
                      Deep competitor analysis, industry research, and customer base insights to create a comprehensive understanding of your operating environment.
                    </p>
                    <ul className="text-gray-700 font-medium space-y-2">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Competitor strategy analysis
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Market positioning research
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Customer behavior insights
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Industry trend analysis
                      </li>
                    </ul>
                  </div>

                  {/* Implementation Team */}
                  <div className="bg-white p-8 border-4 border-black shadow-[6px_6px_0px_0px_#000]">
                    <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-4 flex items-center justify-center">
                      <span className="text-2xl font-black text-white">👥</span>
                    </div>
                    <h3 className="text-2xl font-black text-black mb-4">IN-HOUSE EXPERT TEAM</h3>
                    <p className="text-lg font-medium text-gray-700 mb-4">
                      Our specialized team identifies opportunities and implements solutions in a single, integrated package.
                    </p>
                    <ul className="text-gray-700 font-medium space-y-2">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Business Analysts
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        UI/UX Designers
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Web Developers
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Copywriters
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Automation Experts
                      </li>
                    </ul>
                  </div>

                  {/* Monitoring & Optimization */}
                  <div className="bg-white p-8 border-4 border-black shadow-[6px_6px_0px_0px_#000]">
                    <div className="w-16 h-16 bg-blue-600 border-4 border-black mb-4 flex items-center justify-center">
                      <span className="text-2xl font-black text-white">�</span>
                    </div>
                    <h3 className="text-2xl font-black text-black mb-4">MONITORING & OPTIMIZATION</h3>
                    <p className="text-lg font-medium text-gray-700 mb-4">
                      Contract-based monitoring system with continuous testing and optimization to maximize results.
                    </p>
                    <ul className="text-gray-700 font-medium space-y-2">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        A/B testing implementation
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        User engagement tracking
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Performance optimization
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Continuous improvements
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="text-center">
                  <Button variant="secondary" size="lg" className="hover-lift">
                    START YOUR TRANSFORMATION
                  </Button>
                </div>
              </Card>
            </ScrollReveal>
          </div>

          {/* Additional Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal direction="left" delay={400}>
              <Card className="p-8 card-3d hover-lift">
                <div className="w-20 h-20 bg-blue-600 border-4 border-black mb-6 flex items-center justify-center">
                  <span className="text-3xl font-black text-white">🌐</span>
                </div>
                <h3 className="text-2xl font-black text-black mb-4">DIGITAL INFRASTRUCTURE</h3>
                <p className="text-lg font-medium text-gray-700 mb-6">
                  We create industry-leading digital infrastructure, from public-facing websites to internal management systems that transform operations into digital-first workflows.
                </p>
                <ul className="text-gray-700 font-medium space-y-2 mb-6">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Custom web applications
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Internal management tools
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Digital-first operations
                  </li>
                </ul>
                <Button variant="outline" size="sm" className="w-full">
                  LEARN MORE
                </Button>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal direction="right" delay={500}>
              <Card className="p-8 card-3d hover-lift" variant="blue">
                <div className="w-20 h-20 bg-white border-4 border-black mb-6 flex items-center justify-center">
                  <span className="text-3xl font-black text-blue-600">🤖</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">AUTOMATION & AI SOLUTIONS</h3>
                <p className="text-lg font-medium text-blue-100 mb-6">
                  Advanced automation systems including AI agents, chatbots, and intelligent document management to streamline your entire operation.
                </p>
                <ul className="text-blue-100 font-medium space-y-2 mb-6">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    AI-powered chatbots
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Workflow automation
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Document management systems
                  </li>
                </ul>
                <Button variant="secondary" size="sm" className="w-full">
                  LEARN MORE
                </Button>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-black text-center text-black mb-16 text-glow">
              CLIENT <span className="text-blue-600">SUCCESS STORIES</span>
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={300}>
            <TestimonialCarousel />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}