import Card from "@/components/Card";
import Button from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export default function Research() {
  return (
    <div className="page-enter relative z-10">
      <section className="py-20 px-6 min-h-[80vh] flex items-center justify-center">
        <div className="container mx-auto">
          <ScrollReveal>
            <h1 className="text-6xl md:text-8xl font-black text-black mb-8 text-center">
              RESEARCH & <span className="text-blue-600">INSIGHTS</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <div className="max-w-4xl mx-auto text-center mb-16">
              <Card className="p-12" variant="blue">
                <div className="mb-8">
                  <div className="w-24 h-24 bg-white border-4 border-black mx-auto mb-6 flex items-center justify-center">
                    <span className="text-4xl font-black text-blue-600">🚧</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
                    COMING <span className="text-black">SOON</span>
                  </h2>
                  <p className="text-xl font-bold text-blue-100 mb-8">
                    We&apos;re preparing comprehensive research reports and market insights 
                    that will help shape your strategic decisions.
                  </p>
                </div>
                
                <div className="space-y-4 text-lg font-medium text-blue-100 mb-8">
                  <p>📊 Market Research & Analysis</p>
                  <p>📈 Industry Trend Reports</p>
                  <p>🎯 Competitive Intelligence</p>
                  <p>💡 Strategic Insights & Recommendations</p>
                </div>
                
                <p className="text-lg font-medium text-blue-100 mb-8">
                  Want to be notified when our insights are available?
                </p>
                
                <Link href="/contact">
                  <Button variant="secondary" size="lg" className="hover-lift">
                    GET NOTIFIED
                  </Button>
                </Link>
              </Card>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}