
import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useToast } from '../hooks/use-toast';
import { Mail, MapPin, MessageSquare, Send } from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "تم استلام رسالتك",
        description: "شكراً للتواصل، سيتم الرد عليك في أقرب وقت ممكن.",
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <Layout>
      <div className="relative">
        {/* Background decorations */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-ansari-green opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-ansari-blue opacity-5 rounded-full blur-3xl"></div>
        <div className="dots-bg absolute inset-0 opacity-10"></div>
        
        <section className="section-container relative z-10">
          <h1 className="section-title">اتصل بي</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="glass-card p-8 rounded-xl">
              <h2 className="text-3xl font-bold mb-6 text-right gradient-text">دعنا نتحدث</h2>
              <p className="text-gray-300 mb-8 text-right">
                أنا دائمًا متاح للتواصل حول المشاريع الجديدة، الأفكار، أو الاستفسارات. استخدم النموذج أو وسائل الاتصال المباشر أدناه للتواصل معي.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center justify-end">
                  <div className="text-right">
                    <h3 className="font-bold text-lg">البريد الإلكتروني</h3>
                    <p className="text-ansari-green">info@alansari.com</p>
                  </div>
                  <div className="ml-4 h-14 w-14 rounded-full bg-gradient-to-br from-ansari-green/20 to-ansari-green/10 flex items-center justify-center glow">
                    <Mail className="h-6 w-6 text-ansari-green" />
                  </div>
                </div>
                
                <div className="flex items-center justify-end">
                  <div className="text-right">
                    <h3 className="font-bold text-lg">الموقع</h3>
                    <p className="text-ansari-green">الرياض، المملكة العربية السعودية</p>
                  </div>
                  <div className="ml-4 h-14 w-14 rounded-full bg-gradient-to-br from-ansari-blue/20 to-ansari-blue/10 flex items-center justify-center glow">
                    <MapPin className="h-6 w-6 text-ansari-blue" />
                  </div>
                </div>
                
                <div className="flex items-center justify-end">
                  <div className="text-right">
                    <h3 className="font-bold text-lg">تابعني</h3>
                    <div className="flex space-x-4 space-x-reverse mt-2">
                      <a href="#" className="h-10 w-10 rounded-full bg-ansari-darkgray flex items-center justify-center hover:bg-ansari-green transition-all duration-300 hover:scale-110">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                          <rect x="2" y="9" width="4" height="12"></rect>
                          <circle cx="4" cy="4" r="2"></circle>
                        </svg>
                      </a>
                      <a href="#" className="h-10 w-10 rounded-full bg-ansari-darkgray flex items-center justify-center hover:bg-ansari-blue transition-all duration-300 hover:scale-110">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                        </svg>
                      </a>
                      <a href="#" className="h-10 w-10 rounded-full bg-ansari-darkgray flex items-center justify-center hover:bg-ansari-orange transition-all duration-300 hover:scale-110">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="ml-4 h-14 w-14 rounded-full bg-gradient-to-br from-ansari-orange/20 to-ansari-orange/10 flex items-center justify-center glow">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6 text-ansari-orange">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 relative overflow-hidden rounded-lg h-48">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d232559.16233855928!2d46.80716199999999!3d24.7135518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xba974d1c98e79fd5!2sRiyadh!5e0!3m2!1sen!2ssa!4v1709879127397!5m2!1sen!2ssa"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                  className="filter grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                ></iframe>
              </div>
            </div>
            
            <div className="glass-card p-8 rounded-xl relative overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-ansari-green opacity-10 rounded-full blur-3xl animate-pulse-light"></div>
              
              <div className="flex items-center mb-6">
                <h2 className="text-3xl font-bold text-right flex-grow gradient-text">أرسل رسالة</h2>
                <div className="h-12 w-12 rounded-full bg-ansari-green/20 flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-ansari-green" />
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6 relative">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-right text-ansari-white/90">الاسم</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-ansari-black text-ansari-white rounded-md p-3 border border-ansari-lightgray focus:border-ansari-green focus:outline-none text-right transition-all duration-300 focus:shadow-md focus:shadow-ansari-green/30"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-right text-ansari-white/90">البريد الإلكتروني</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-ansari-black text-ansari-white rounded-md p-3 border border-ansari-lightgray focus:border-ansari-green focus:outline-none text-right transition-all duration-300 focus:shadow-md focus:shadow-ansari-green/30"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-right text-ansari-white/90">الموضوع</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-ansari-black text-ansari-white rounded-md p-3 border border-ansari-lightgray focus:border-ansari-green focus:outline-none text-right transition-all duration-300 focus:shadow-md focus:shadow-ansari-green/30"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-right text-ansari-white/90">الرسالة</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-ansari-black text-ansari-white rounded-md p-3 border border-ansari-lightgray focus:border-ansari-green focus:outline-none text-right transition-all duration-300 focus:shadow-md focus:shadow-ansari-green/30"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center group"
                >
                  {isSubmitting ? (
                    <div className="inline-flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>جارِ الإرسال...</span>
                    </div>
                  ) : (
                    <>
                      <span>إرسال الرسالة</span>
                      <Send className="mr-2 group-hover:translate-x-[-5px] transition-transform" size={18} />
                    </>
                  )}
                </button>
              </form>
              
              <div className="mt-8 bg-ansari-darkgray p-4 rounded-md">
                <p className="text-ansari-white/70 text-sm text-center">
                  سيتم الرد على رسائلكم في غضون 24 ساعة عمل
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;
