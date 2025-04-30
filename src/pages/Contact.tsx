
import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useToast } from '../hooks/use-toast';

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
      <section className="section-container">
        <h1 className="section-title">اتصل بي</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-right">دعنا نتحدث</h2>
            <p className="text-gray-300 mb-8 text-right">
              أنا دائمًا متاح للتواصل حول المشاريع الجديدة، الأفكار، أو الاستفسارات. استخدم النموذج أو وسائل الاتصال المباشر أدناه للتواصل معي.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center justify-end">
                <div>
                  <h3 className="font-bold text-right">البريد الإلكتروني</h3>
                  <p className="text-ansari-green text-right">info@alansari.com</p>
                </div>
                <div className="ml-4 h-12 w-12 rounded-full bg-ansari-darkgray flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6 text-ansari-green">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              
              <div className="flex items-center justify-end">
                <div>
                  <h3 className="font-bold text-right">الموقع</h3>
                  <p className="text-ansari-green text-right">الرياض، المملكة العربية السعودية</p>
                </div>
                <div className="ml-4 h-12 w-12 rounded-full bg-ansari-darkgray flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6 text-ansari-green">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              
              <div className="flex items-center justify-end">
                <div>
                  <h3 className="font-bold text-right">تابعني</h3>
                  <div className="flex space-x-4 space-x-reverse">
                    <a href="#" className="text-ansari-green hover:text-ansari-white transition-colors">لينكد إن</a>
                    <a href="#" className="text-ansari-green hover:text-ansari-white transition-colors">تويتر</a>
                    <a href="#" className="text-ansari-green hover:text-ansari-white transition-colors">جيت هب</a>
                  </div>
                </div>
                <div className="ml-4 h-12 w-12 rounded-full bg-ansari-darkgray flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6 text-ansari-green">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-ansari-darkgray p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-right">أرسل رسالة</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-right">الاسم</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-ansari-black text-ansari-white rounded-md p-3 border border-ansari-lightgray focus:border-ansari-green focus:outline-none text-right"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="block text-right">البريد الإلكتروني</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-ansari-black text-ansari-white rounded-md p-3 border border-ansari-lightgray focus:border-ansari-green focus:outline-none text-right"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="block text-right">الموضوع</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-ansari-black text-ansari-white rounded-md p-3 border border-ansari-lightgray focus:border-ansari-green focus:outline-none text-right"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="block text-right">الرسالة</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-ansari-black text-ansari-white rounded-md p-3 border border-ansari-lightgray focus:border-ansari-green focus:outline-none text-right"
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full"
              >
                {isSubmitting ? 'جارِ الإرسال...' : 'إرسال الرسالة'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
