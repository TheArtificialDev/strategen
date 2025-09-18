'use client';

import React, { useState } from 'react';
import Button from "@/components/Button";
import Card from "@/components/Card";
import ScrollReveal from "@/components/ScrollReveal";

interface FormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  serviceInterest: string;
  budget: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    serviceInterest: '',
    budget: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Here you would integrate with your backend API or email service
      // For now, we'll simulate a form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Form submitted:', formData);
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          serviceInterest: '',
          budget: '',
          message: ''
        });
        setSubmitStatus('idle');
      }, 5000);
      
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-enter relative z-10 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-blue-600 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <h1 className="text-5xl md:text-7xl font-black mb-6 text-glow">
              GET YOUR FREE
              <br />
              <span className="text-black">STRATEGY SESSION</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <p className="text-xl md:text-2xl font-bold mb-8 max-w-3xl mx-auto">
              Ready to transform your business with data-driven digital solutions? 
              Let&apos;s discuss how StrateGen can help you dominate your market.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={400}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 bg-white text-black border-4 border-black">
                <div className="text-3xl font-black text-blue-600 mb-2">24h</div>
                <p className="font-bold">Response Guarantee</p>
              </Card>
              <Card className="p-6 bg-white text-black border-4 border-black">
                <div className="text-3xl font-black text-blue-600 mb-2">FREE</div>
                <p className="font-bold">Strategy Consultation</p>
              </Card>
              <Card className="p-6 bg-white text-black border-4 border-black">
                <div className="text-3xl font-black text-blue-600 mb-2">100%</div>
                <p className="font-bold">Confidential</p>
              </Card>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000]">
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              
              {submitStatus === 'success' && (
                <ScrollReveal>
                  <div className="bg-green-100 border-4 border-green-600 p-6 mb-8">
                    <div className="text-center">
                      <div className="text-4xl mb-4">🎉</div>
                      <h3 className="text-2xl font-black text-green-800 mb-2">SUCCESS!</h3>
                      <p className="font-bold text-green-700">
                        Your inquiry has been submitted successfully. Our team will get back to you within 24 hours with a detailed response.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              )}

              {submitStatus === 'error' && (
                <ScrollReveal>
                  <div className="bg-red-100 border-4 border-red-600 p-6 mb-8">
                    <div className="text-center">
                      <div className="text-4xl mb-4">❌</div>
                      <h3 className="text-2xl font-black text-red-800 mb-2">ERROR!</h3>
                      <p className="font-bold text-red-700">
                        Please try again or contact us directly at <span className="text-blue-600">abhishek@strategen.in</span>
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              )}

              <ScrollReveal>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-black text-black mb-4">
                    LET&apos;S START YOUR <span className="text-blue-600">TRANSFORMATION</span>
                  </h2>
                  <p className="text-lg font-medium text-gray-700">
                    Fill out the form below and our team will get back to you with a custom strategy proposal.
                  </p>
                </div>
              </ScrollReveal>

              {/* Row 1: Name and Email */}
              <ScrollReveal delay={200}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-black font-bold mb-3 text-lg">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border-4 border-black font-medium text-black focus:border-blue-600 focus:outline-none transition-colors text-lg"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-black font-bold mb-3 text-lg">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border-4 border-black font-medium text-black focus:border-blue-600 focus:outline-none transition-colors text-lg"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
              </ScrollReveal>

              {/* Row 2: Company and Phone */}
              <ScrollReveal delay={300}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-black font-bold mb-3 text-lg">
                      COMPANY NAME
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full p-4 border-4 border-black font-medium text-black focus:border-blue-600 focus:outline-none transition-colors text-lg"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-black font-bold mb-3 text-lg">
                      PHONE NUMBER
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-4 border-4 border-black font-medium text-black focus:border-blue-600 focus:outline-none transition-colors text-lg"
                      placeholder="+91 6362616467"
                    />
                  </div>
                </div>
              </ScrollReveal>

              {/* Row 3: Service Interest and Budget */}
              <ScrollReveal delay={400}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="serviceInterest" className="block text-black font-bold mb-3 text-lg">
                      SERVICE INTEREST *
                    </label>
                    <select
                      id="serviceInterest"
                      name="serviceInterest"
                      value={formData.serviceInterest}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border-4 border-black font-medium text-black focus:border-blue-600 focus:outline-none transition-colors bg-white text-lg"
                    >
                      <option value="">Select a service</option>
                      <option value="website-development">Complete Website Development</option>
                      <option value="competitor-analysis">Competitor & Industry Analysis</option>
                      <option value="automations">Full-Stack Automations</option>
                      <option value="digital-foundation">Digital Foundation Setup</option>
                      <option value="multiple-services">Multiple Services</option>
                      <option value="consultation">Strategy Consultation Only</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-black font-bold mb-3 text-lg">
                      PROJECT BUDGET
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full p-4 border-4 border-black font-medium text-black focus:border-blue-600 focus:outline-none transition-colors bg-white text-lg"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-25k">Under ₹25,000</option>
                      <option value="25k-50k">₹25,000 - ₹50,000</option>
                      <option value="50k-100k">₹50,000 - ₹1,00,000</option>
                      <option value="100k-250k">₹1,00,000 - ₹2,50,000</option>
                      <option value="250k-plus">₹2,50,000+</option>
                      <option value="discuss">Prefer to discuss</option>
                    </select>
                  </div>
                </div>
              </ScrollReveal>

              {/* Message */}
              <ScrollReveal delay={500}>
                <div>
                  <label htmlFor="message" className="block text-black font-bold mb-3 text-lg">
                    PROJECT DETAILS *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full p-4 border-4 border-black font-medium text-black focus:border-blue-600 focus:outline-none transition-colors resize-none text-lg"
                    placeholder="Tell us about your project goals, current challenges, timeline expectations, and what you're looking to achieve. The more details you provide, the better we can tailor our response to your specific needs."
                  />
                </div>
              </ScrollReveal>

              {/* Submit Button */}
              <ScrollReveal delay={600}>
                <div className="text-center pt-6 border-t-4 border-gray-200">
                  <Button 
                    variant="primary" 
                    size="lg"
                    type="submit"
                    disabled={isSubmitting}
                    className={`${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''} px-12`}
                  >
                    {isSubmitting ? 'SUBMITTING YOUR REQUEST...' : 'SUBMIT MY REQUEST'}
                  </Button>
                </div>
              </ScrollReveal>

              {/* Footer Note */}
              <ScrollReveal delay={700}>
                <div className="text-center pt-6 border-t-4 border-gray-200">
                  <div className="bg-blue-50 border-4 border-blue-600 p-6">
                    <div className="text-4xl mb-4">🔒</div>
                    <p className="text-lg font-bold text-blue-800 mb-2">
                      YOUR INFORMATION IS COMPLETELY SECURE
                    </p>
                    <p className="text-sm font-medium text-blue-600">
                      All data is encrypted and will only be used to contact you about your inquiry.
                      <br />
                      <span className="text-lg font-black">✅ Response within 24 hours guaranteed!</span>
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </form>
          </Card>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-20 px-6 bg-black text-white">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-black text-center mb-12">
              OTHER WAYS TO <span className="text-blue-400">REACH OUT</span>
            </h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal direction="left">
              <Card className="p-8 bg-white text-black border-4 border-white">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-xl font-black mb-2">EMAIL DIRECTLY</h3>
                <p className="font-medium mb-4">For quick questions or detailed project briefs</p>
                <p className="text-blue-600 font-bold">abhishek@strategen.in</p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal delay={100}>
              <Card className="p-8 bg-white text-black border-4 border-white">
                <div className="text-4xl mb-4">�</div>
                <h3 className="text-xl font-black mb-2">CALL DIRECTLY</h3>
                <p className="font-medium mb-4">For urgent projects or immediate discussions</p>
                <p className="text-blue-600 font-bold">+91 6362616467</p>
              </Card>
            </ScrollReveal>
            
            <ScrollReveal direction="right" delay={200}>
              <Card className="p-8 bg-white text-black border-4 border-white">
                <div className="text-4xl mb-4">🌐</div>
                <h3 className="text-xl font-black mb-2">VISIT WEBSITE</h3>
                <p className="font-medium mb-4">Explore our full portfolio and services</p>
                <p className="text-blue-600 font-bold">strategen.in</p>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}