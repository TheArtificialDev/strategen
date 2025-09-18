import ScrollReveal from '@/components/ScrollReveal';

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h1 className="text-4xl md:text-5xl font-black text-black mb-6">
              Disclaimer
            </h1>
            <div className="text-sm text-gray-600 mb-8">
              <p><strong>Effective Date:</strong> September 16, 2025</p>
              <p><strong>Last Updated:</strong> September 16, 2025</p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">General Information</h2>
            <p className="text-gray-700 mb-4">
              The information contained in this website is for general information purposes only. The information is provided by StrateGen and while we endeavor to keep the information up to date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose.
            </p>
            <p className="text-gray-700 mb-4">
              Any reliance you place on such information is therefore strictly at your own risk.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Professional Services Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              StrateGen provides strategic business consulting services. However, we make the following disclaimers regarding our professional services:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
              <li><strong>No Guarantee of Results:</strong> While we strive to provide high-quality consulting services, we cannot guarantee specific business outcomes or results</li>
              <li><strong>Industry-Specific Knowledge:</strong> Our recommendations are based on general business principles and may require industry-specific expertise</li>
              <li><strong>Implementation Responsibility:</strong> The success of our recommendations depends largely on proper implementation by the client</li>
              <li><strong>Changing Market Conditions:</strong> Business environments change rapidly, and strategies may need adjustment over time</li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Website Content Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              Through this website, you are able to link to other websites which are not under the control of StrateGen. We have no control over the nature, content and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them.
            </p>
            <p className="text-gray-700 mb-4">
              Every effort is made to keep the website up and running smoothly. However, StrateGen takes no responsibility for, and will not be liable for, the website being temporarily unavailable due to technical issues beyond our control.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Financial and Investment Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              Any financial information, projections, or business valuations provided by StrateGen are for informational purposes only and should not be considered as financial, investment, or legal advice.
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
              <li>Past performance does not guarantee future results</li>
              <li>Financial projections are estimates based on available information and assumptions</li>
              <li>Market conditions and business environments are subject to change</li>
              <li>We recommend consulting with qualified financial advisors for investment decisions</li>
              <li>StrateGen is not liable for any financial losses resulting from our recommendations</li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.6}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Limitation of Liability</h2>
            <p className="text-gray-700 mb-4">
              In no event will StrateGen be liable for any loss or damage including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website or our consulting services.
            </p>
            <p className="text-gray-700 mb-4">
              This includes but is not limited to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
              <li>Business losses or lost profits</li>
              <li>Opportunity costs</li>
              <li>Data loss or corruption</li>
              <li>System downtime or disruption</li>
              <li>Third-party actions or decisions</li>
              <li>Market volatility or economic changes</li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.7}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Accuracy of Information</h2>
            <p className="text-gray-700 mb-4">
              We strive to ensure that all information on our website and in our services is accurate and up-to-date. However:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
              <li>Information may become outdated or inaccurate over time</li>
              <li>We cannot guarantee the accuracy of all third-party information</li>
              <li>Statistical data and market research may have inherent limitations</li>
              <li>Case studies and examples may not apply to all situations</li>
              <li>Industry trends and best practices evolve continuously</li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.8}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Third-Party Services and Products</h2>
            <p className="text-gray-700 mb-4">
              Our website may contain references to or recommendations for third-party products, services, or resources. Please note that:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
              <li>We do not endorse or guarantee third-party products or services</li>
              <li>We are not responsible for third-party content or policies</li>
              <li>Links to external websites are provided for convenience only</li>
              <li>Third-party terms and conditions apply to their services</li>
              <li>We may receive compensation for some third-party recommendations</li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.9}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Compliance and Legal Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              While we strive to provide accurate information regarding legal and regulatory matters:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
              <li>Our services do not constitute legal advice</li>
              <li>Laws and regulations vary by jurisdiction and change frequently</li>
              <li>Compliance requirements may differ based on business size and industry</li>
              <li>We recommend consulting with qualified legal professionals</li>
              <li>Clients are responsible for ensuring compliance with applicable laws</li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={1.0}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Changes to This Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              StrateGen reserves the right to modify this disclaimer at any time. Changes will be effective immediately upon posting on our website. Your continued use of our website and services following any changes constitutes acceptance of the updated disclaimer.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={1.1}>
          <div className="bg-blue-500 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8">
            <h2 className="text-2xl font-black text-white mb-4">Contact Information</h2>
            <p className="text-white mb-4">
              If you have any questions about this disclaimer or our services, please contact us:
            </p>
            <div className="text-white space-y-2">
              <p><strong>StrateGen</strong></p>
              <p>Email: abhishek@strategen.in</p>
              <p>Address: [Your Business Address]</p>
              <p>Phone: [Your Phone Number]</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}