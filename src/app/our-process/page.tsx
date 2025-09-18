'use client';

import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import Button from "@/components/Button";

export default function OurProcess() {
  const phases = [
    {
      number: "01",
      title: "COMPREHENSIVE BUSINESS ANALYSIS",
      subtitle: "Exploratory Data Analysis (EDA)",
      description: "An exhaustive examination of your organization is conducted, analyzing operational frameworks, market reputation, customer perception, and internal capabilities to establish a complete baseline understanding.",
      deliverables: [
        "Complete organizational assessment and operational audit",
        "Market positioning and brand reputation analysis",
        "Customer perception and satisfaction evaluation",
        "Internal capabilities and resource mapping",
        "SWOT analysis with strategic implications",
        "Performance benchmarking against industry standards"
      ]
    },
    {
      number: "02", 
      title: "COMPETITIVE INTELLIGENCE RESEARCH",
      subtitle: "Market Landscape & Competitor Analysis",
      description: "Comprehensive competitive intelligence is gathered through systematic analysis of market leaders, emerging players, and industry dynamics to identify strategic opportunities and threats.",
      deliverables: [
        "Complete competitor portfolio analysis",
        "Market share and positioning assessment", 
        "Pricing strategy and value proposition comparison",
        "Technology stack and innovation analysis",
        "Customer acquisition and retention strategies review",
        "Competitive advantage identification and gap analysis"
      ]
    },
    {
      number: "03",
      title: "INTERNAL SYSTEMS AUDIT", 
      subtitle: "Operational Excellence Review",
      description: "A thorough evaluation of internal processes, systems, and workflows is performed to identify inefficiencies, bottlenecks, and optimization opportunities across all business functions.",
      deliverables: [
        "Process mapping and workflow analysis",
        "Technology infrastructure assessment",
        "Team structure and capability evaluation",
        "Communication and collaboration audit",
        "Quality control and assurance review",
        "Resource allocation and utilization analysis"
      ]
    },
    {
      number: "04",
      title: "INFRASTRUCTURE ASSESSMENT",
      subtitle: "Technology & Systems Evaluation", 
      description: "Current technological infrastructure and systems architecture are analyzed to determine scalability, security, and performance capabilities while identifying modernization requirements.",
      deliverables: [
        "Technology stack evaluation and recommendations",
        "System integration and compatibility analysis",
        "Security assessment and compliance review",
        "Scalability and performance benchmarking",
        "Digital transformation readiness evaluation",
        "Infrastructure optimization roadmap"
      ]
    },
    {
      number: "05",
      title: "STRATEGIC IMPLEMENTATION",
      subtitle: "Solution Development & Deployment",
      description: "Customized solutions and strategic initiatives are developed and implemented based on comprehensive analysis findings, ensuring alignment with business objectives and measurable outcomes.",
      deliverables: [
        "Strategic implementation roadmap",
        "Custom solution development and deployment",
        "Process optimization and automation",
        "Team training and change management",
        "Performance monitoring framework",
        "Risk mitigation and contingency planning"
      ]
    },
    {
      number: "06",
      title: "CONTINUOUS MONITORING", 
      subtitle: "Performance Tracking & Optimization",
      description: "Ongoing monitoring and evaluation systems are established to track progress, measure impact, and continuously optimize strategies based on real-time data and market feedback.",
      deliverables: [
        "KPI dashboard and reporting system",
        "Regular performance reviews and assessments",
        "Market feedback and customer satisfaction tracking",
        "Continuous improvement recommendations",
        "Strategic adjustments and optimizations",
        "Long-term success planning and forecasting"
      ]
    }
  ];

  const stats = [
    { number: 6, label: "Strategic Phases", suffix: "" },
    { number: 36, label: "Key Deliverables", suffix: "+" },
    { number: 90, label: "Day Timeline", suffix: "" },
    { number: 100, label: "Success Rate", suffix: "%" }
  ];

  return (
    <div className="page-enter min-h-screen relative z-10">
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-20">
              <h1 className="text-6xl md:text-8xl font-black text-black mb-8 leading-tight text-glow">
                THE <span className="text-blue-600">METHODOLOGY</span>
              </h1>
              <p className="text-xl md:text-2xl font-bold text-black max-w-4xl mx-auto leading-relaxed mb-8">
                A comprehensive six-phase approach that combines deep analytical research, competitive intelligence, and strategic implementation to drive measurable business transformation
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white p-6 border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] hover:transform hover:-translate-x-2 hover:-translate-y-2 transition-all duration-300">
                    <div className="text-4xl md:text-5xl font-black text-black mb-2">
                      <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm md:text-base font-bold text-gray-600 uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Phases Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid gap-16">
            {phases.map((phase, index) => (
              <ScrollReveal key={index}>
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className={`order-2 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="bg-white p-8 border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] hover:transform hover:-translate-x-2 hover:-translate-y-2 transition-all duration-300">
                      <div className="flex items-center mb-6">
                        <div className="bg-blue-600 text-white font-black text-2xl w-16 h-16 border-4 border-black flex items-center justify-center mr-4 shadow-[4px_4px_0px_0px_#000]">
                          {phase.number}
                        </div>
                        <div>
                          <h3 className="text-2xl font-black text-black mb-1">{phase.title}</h3>
                          <p className="text-lg font-bold text-blue-600">
                            {phase.subtitle}
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-700 text-lg leading-relaxed mb-6">
                        {phase.description}
                      </p>
                      <div className="space-y-3">
                        <h4 className="font-black text-black text-lg mb-4">Key Deliverables:</h4>
                        {phase.deliverables.map((deliverable, idx) => (
                          <div key={idx} className="flex items-start">
                            <div className="bg-blue-600 w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <p className="text-gray-700 font-medium">{deliverable}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className={`order-1 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'} text-center`}>
                    <div className="inline-block bg-blue-600 text-white p-12 border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] hover:transform hover:-translate-x-2 hover:-translate-y-2 transition-all duration-300">
                      <div className="text-8xl md:text-9xl font-black mb-4">
                        {phase.number}
                      </div>
                      <div className="text-2xl md:text-3xl font-black uppercase tracking-wider">
                        Phase {phase.number}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="bg-blue-600 text-white p-12 text-center border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] hover:transform hover:-translate-x-2 hover:-translate-y-2 transition-all duration-300">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                The methodology is designed to deliver measurable results through systematic analysis and strategic implementation
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="lg" className="hover-lift">
                  START YOUR ANALYSIS
                </Button>
                <Button variant="outline" size="lg" className="hover-lift text-white border-white hover:bg-white hover:text-blue-600">
                  LEARN MORE
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}