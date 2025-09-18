import Card from "@/components/Card";
import Button from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export default function OurWork() {
  return (
    <div className="page-enter relative z-10 min-h-screen flex items-center justify-center">
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <div className="mb-16">
              <h1 className="text-6xl md:text-8xl font-black text-black mb-8 text-glow">
                CASE <span className="text-blue-600">STUDIES</span>
              </h1>
              
              <div className="bg-blue-600 text-white p-8 md:p-12 border-4 border-black shadow-[8px_8px_0px_0px_#000] mb-8">
                <div className="text-4xl md:text-6xl font-black mb-6">
                  🎯
                </div>
                <h2 className="text-3xl md:text-4xl font-black mb-4">
                  SUCCESS STORIES
                </h2>
                <p className="text-lg md:text-xl font-bold text-blue-100">
                  Discover how we&apos;ve transformed businesses across education, consulting, and creative industries.
                </p>
              </div>

              <p className="text-xl md:text-2xl font-bold text-black mb-12">
                From Origin Path to Kidzee Kasavanahalli, The KP to Shilps Art - see how data-driven strategies delivered measurable growth for our clients.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <Card className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-600 border-4 border-black mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-black text-white">📈</span>
                  </div>
                  <h3 className="text-xl font-black text-black mb-2">GROWTH METRICS</h3>
                  <p className="text-gray-700 font-medium">Detailed performance improvements and ROI analysis</p>
                </Card>

                <Card className="p-6 text-center" variant="blue">
                  <div className="w-16 h-16 bg-white border-4 border-black mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-black text-blue-600">🎯</span>
                  </div>
                  <h3 className="text-xl font-black text-white mb-2">STRATEGIC WINS</h3>
                  <p className="text-blue-100 font-medium">Real transformation stories from our client partnerships</p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-600 border-4 border-black mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-black text-white">⭐</span>
                  </div>
                  <h3 className="text-xl font-black text-black mb-2">SUCCESS STORIES</h3>
                  <p className="text-gray-700 font-medium">In-depth case studies with lessons learned</p>
                </Card>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="lg" className="hover-lift">
                  GET NOTIFIED
                </Button>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="hover-lift">
                    EXPLORE SERVICES
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Client Showcase */}
          <ScrollReveal delay={200}>
            <div className="mb-12">
              <h3 className="text-2xl md:text-3xl font-black text-center text-black mb-8">
                TRUSTED BY LEADING BUSINESSES
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <Card className="p-6 text-center hover-lift">
                  <div className="text-3xl mb-3">🎯</div>
                  <h4 className="font-black text-blue-600">Origin Path</h4>
                  <p className="text-sm font-medium text-gray-600">Consulting</p>
                </Card>
                <Card className="p-6 text-center hover-lift">
                  <div className="text-3xl mb-3">🎓</div>
                  <h4 className="font-black text-blue-600">Kidzee Kasavanahalli</h4>
                  <p className="text-sm font-medium text-gray-600">Education</p>
                </Card>
                <Card className="p-6 text-center hover-lift">
                  <div className="text-3xl mb-3">💼</div>
                  <h4 className="font-black text-blue-600">The KP</h4>
                  <p className="text-sm font-medium text-gray-600">Business</p>
                </Card>
                <Card className="p-6 text-center hover-lift">
                  <div className="text-3xl mb-3">🎨</div>
                  <h4 className="font-black text-blue-600">Shilps Art</h4>
                  <p className="text-sm font-medium text-gray-600">Creative</p>
                </Card>
              </div>
            </div>
          </ScrollReveal>

          {/* Timeline indicator */}
          <ScrollReveal delay={400}>
            <div className="bg-white p-8 border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] hover:transform hover:-translate-x-2 hover:-translate-y-2 transition-all duration-300">
              <div className="flex items-center justify-center gap-4">
                <div className="w-4 h-4 bg-blue-600 border-2 border-black"></div>
                <span className="text-lg font-black text-black">DETAILED CASE STUDIES</span>
                <div className="w-4 h-4 bg-blue-600 border-2 border-black"></div>
              </div>
              <p className="text-gray-600 font-bold mt-4">
                In-depth analysis and results coming soon. Contact us to learn more about these success stories.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}