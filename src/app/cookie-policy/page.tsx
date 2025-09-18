import ScrollReveal from '@/components/ScrollReveal';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h1 className="text-4xl md:text-5xl font-black text-black mb-6">
              Cookie Policy
            </h1>
            <div className="text-sm text-gray-600 mb-8">
              <p><strong>Effective Date:</strong> September 16, 2025</p>
              <p><strong>Last Updated:</strong> September 16, 2025</p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">What Are Cookies?</h2>
            <p className="text-gray-700 mb-4">
              Cookies are small text files that are stored on your computer or mobile device when you visit a website. They allow the website to recognize your device and store some information about your preferences or past actions.
            </p>
            <p className="text-gray-700 mb-4">
              This Cookie Policy explains how StrateGen ("we", "us", or "our") uses cookies and similar technologies when you visit our website.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Types of Cookies We Use</h2>
            
            <div className="mb-6">
              <h3 className="text-xl font-bold text-black mb-3">Essential Cookies</h3>
              <p className="text-gray-700 mb-4">
                These cookies are strictly necessary for the operation of our website. They enable core functionality such as security, network management, and accessibility.
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
                <li>Session management cookies</li>
                <li>Security cookies</li>
                <li>Cookie consent preferences</li>
                <li>Load balancing cookies</li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-black mb-3">Performance and Analytics Cookies</h3>
              <p className="text-gray-700 mb-4">
                These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
                <li>Google Analytics cookies</li>
                <li>Page visit counters</li>
                <li>User behavior tracking</li>
                <li>Performance monitoring</li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-black mb-3">Functionality Cookies</h3>
              <p className="text-gray-700 mb-4">
                These cookies allow our website to remember choices you make and provide enhanced features and personal content.
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
                <li>Language preferences</li>
                <li>Font size and display settings</li>
                <li>Form data retention</li>
                <li>User interface customizations</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-3">Marketing and Advertising Cookies</h3>
              <p className="text-gray-700 mb-4">
                These cookies are used to deliver advertisements more relevant to you and your interests.
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
                <li>Interest-based advertising</li>
                <li>Social media integration</li>
                <li>Conversion tracking</li>
                <li>Retargeting pixels</li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Third-Party Cookies</h2>
            <p className="text-gray-700 mb-4">
              We may also use various third-party services that set cookies on our website:
            </p>
            
            <div className="mb-4">
              <h3 className="text-lg font-bold text-black mb-2">Google Analytics</h3>
              <p className="text-gray-700 mb-2">
                We use Google Analytics to analyze website traffic and user behavior.
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
                <li>Purpose: Website analytics and performance measurement</li>
                <li>Data collected: Page views, session duration, bounce rate</li>
                <li>Retention period: 26 months</li>
                <li>Opt-out: <a href="https://tools.google.com/dlpage/gaoptout" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a></li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-bold text-black mb-2">Social Media Platforms</h3>
              <p className="text-gray-700 mb-2">
                Social media plugins may set cookies when you interact with them.
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
                <li>LinkedIn: Professional networking and content sharing</li>
                <li>Twitter: Social media integration and sharing</li>
                <li>Facebook: Social login and content sharing</li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">How to Control Cookies</h2>
            
            <div className="mb-6">
              <h3 className="text-xl font-bold text-black mb-3">Browser Settings</h3>
              <p className="text-gray-700 mb-4">
                Most web browsers allow you to control cookies through their settings:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
                <li><strong>Chrome:</strong> Settings → Privacy and Security → Cookies and other site data</li>
                <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data</li>
                <li><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</li>
                <li><strong>Edge:</strong> Settings → Site permissions → Cookies and site data</li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-black mb-3">Cookie Consent Banner</h3>
              <p className="text-gray-700 mb-4">
                When you first visit our website, you'll see a cookie consent banner where you can:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
                <li>Accept all cookies</li>
                <li>Reject non-essential cookies</li>
                <li>Customize your cookie preferences</li>
                <li>Learn more about each cookie category</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-3">Opt-Out Links</h3>
              <p className="text-gray-700 mb-4">
                You can opt out of certain types of cookies using these resources:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
                <li><a href="http://optout.aboutads.info/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Digital Advertising Alliance Opt-Out</a></li>
                <li><a href="http://optout.networkadvertising.org/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Network Advertising Initiative Opt-Out</a></li>
                <li><a href="http://youronlinechoices.eu/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Your Online Choices (EU)</a></li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.6}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Impact of Disabling Cookies</h2>
            <p className="text-gray-700 mb-4">
              While you can disable cookies, please note that this may affect your experience on our website:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
              <li>Some features may not function properly</li>
              <li>Your preferences may not be saved</li>
              <li>You may need to re-enter information repeatedly</li>
              <li>Personalized content may not be available</li>
              <li>Analytics and improvements may be limited</li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.7}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Cookie Retention Periods</h2>
            <p className="text-gray-700 mb-4">
              Different cookies have different retention periods:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-1">
              <li><strong>Session Cookies:</strong> Deleted when you close your browser</li>
              <li><strong>Persistent Cookies:</strong> Remain until they expire or you delete them</li>
              <li><strong>Analytics Cookies:</strong> Typically retained for 1-2 years</li>
              <li><strong>Marketing Cookies:</strong> Usually retained for 30 days to 1 year</li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.8}>
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-8">
            <h2 className="text-2xl font-black text-black mb-4">Updates to This Cookie Policy</h2>
            <p className="text-gray-700 mb-4">
              We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any significant changes by posting the updated policy on our website.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.9}>
          <div className="bg-blue-500 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8">
            <h2 className="text-2xl font-black text-white mb-4">Contact Us</h2>
            <p className="text-white mb-4">
              If you have any questions about our use of cookies or this Cookie Policy, please contact us:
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