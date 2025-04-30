
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { ArrowLeft, Sparkles, ChevronDown } from 'lucide-react';

const Index = () => {
  // Function to scroll to the next section
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Layout>
      {/* Hero Section with enhanced visuals */}
      <section className="relative py-24 bg-gradient-to-br from-ansari-black via-ansari-black to-ansari-darkgray overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-ansari-green opacity-10 rounded-full blur-3xl animate-pulse-light"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-ansari-purple opacity-5 rounded-full blur-3xl animate-pulse-light delay-1000"></div>
          <div className="dots-bg absolute inset-0 opacity-20"></div>
        </div>
        
        <div className="section-container relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0 md:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-ansari-green/30 to-ansari-blue/30 rounded-full blur-2xl opacity-30 animate-pulse-light"></div>
                <div className="bg-gradient-to-br from-ansari-darkgray to-ansari-lightgray rounded-full overflow-hidden w-64 h-64 mx-auto relative glow">
                  <div className="w-full h-full flex items-center justify-center">
                    <Sparkles className="text-ansari-green h-20 w-20 animate-float" />
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-full h-full bg-[url('/lovable-uploads/7b41069f-bc7e-451d-8c14-d82cb85687cf.png')] bg-contain bg-center bg-no-repeat opacity-80"></div>
              </div>
            </div>
            
            <div className="md:w-1/2 text-center md:text-right animate-fade-in md:order-1">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="block">مرحبا، أنا</span>
                <span className="gradient-text text-7xl">الأنصاري</span>
              </h1>
              <p className="text-xl mb-8 text-gray-300 leading-relaxed relative z-10">
                مطور ومصمم مواقع الويب متخصص في إنشاء 
                <span className="text-ansari-green font-bold mx-1">تجارب رقمية مميزة</span> 
                وحلول تكنولوجية مبتكرة تلبي احتياجات العملاء.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <Link to="/contact" className="btn-primary flex items-center justify-center group">
                  <span>تواصل معي</span>
                  <ArrowLeft className="mr-2 group-hover:translate-x-[-5px] transition-transform" size={20} />
                </Link>
                <Link to="/portfolio" className="py-3 px-6 rounded-md border border-ansari-green text-ansari-green hover:bg-ansari-green hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-ansari-green/30">
                  عرض أعمالي
                </Link>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 animate-bounce">
            <button onClick={scrollToServices} className="text-ansari-white/70 hover:text-ansari-green transition-colors">
              <ChevronDown size={30} />
            </button>
          </div>
        </div>
      </section>

      {/* Services Preview Section with enhanced cards */}
      <section id="services-section" className="py-20 bg-gradient-to-b from-ansari-darkgray to-ansari-black relative overflow-hidden">
        <div className="absolute inset-0 dots-bg opacity-10"></div>
        <div className="section-container relative z-10">
          <h2 className="section-title">خدماتي</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-lg transition-all duration-500 hover:transform hover:translate-y-[-10px] highlight-card">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-ansari-green to-ansari-green2 flex items-center justify-center mb-6 mx-auto md:mr-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-8 w-8 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-right gradient-text">تصميم مواقع ويب مخصص</h3>
              <p className="text-gray-300 text-right">تصميم وتطوير مواقع ويب احترافية مخصصة حسب احتياجاتك بتقنيات حديثة ومتطورة.</p>
            </div>
            
            <div className="glass-card p-8 rounded-lg transition-all duration-500 hover:transform hover:translate-y-[-10px] highlight-card">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-ansari-blue to-ansari-teal flex items-center justify-center mb-6 mx-auto md:mr-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-8 w-8 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-right gradient-text">تطوير مواقع ووردبريس</h3>
              <p className="text-gray-300 text-right">إنشاء وتخصيص مواقع ووردبريس سهلة الإدارة مع واجهات مستخدم سلسة وقابلة للتوسع.</p>
            </div>
            
            <div className="glass-card p-8 rounded-lg transition-all duration-500 hover:transform hover:translate-y-[-10px] highlight-card">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-ansari-orange to-ansari-gold flex items-center justify-center mb-6 mx-auto md:mr-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-8 w-8 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-right gradient-text">خدمات تحليل البيانات</h3>
              <p className="text-gray-300 text-right">تحويل البيانات المعقدة إلى رسوم بيانية وتصورات سهلة الفهم لاتخاذ القرارات الصائبة.</p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary inline-flex items-center group">
              جميع الخدمات
              <ArrowLeft className="mr-2 group-hover:translate-x-[-5px] transition-transform" size={18} />
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section with enhanced background */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ansari-black to-ansari-darkgray"></div>
        <div className="absolute inset-0 bg-[url('/lovable-uploads/7b41069f-bc7e-451d-8c14-d82cb85687cf.png')] bg-center opacity-5 animate-pulse-light"></div>
        
        <div className="section-container relative z-10">
          <div className="glass-card p-10 rounded-xl">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">جاهز لبدء مشروعك القادم؟</h2>
              <div className="divider"></div>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                دعنا نتعاون لتحويل أفكارك إلى 
                <span className="gradient-text font-bold mx-1">واقع رقمي مميز</span>
                يحقق أهدافك ويتجاوز توقعاتك.
              </p>
              <Link to="/contact" className="btn-primary inline-flex items-center group">
                لنبدأ العمل
                <ArrowLeft className="mr-2 group-hover:translate-x-[-5px] transition-transform" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
