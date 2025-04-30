
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { ArrowLeft, Sparkles, ChevronDown, Code, Database, Layout as LayoutIcon, Play } from 'lucide-react';

// Random position for particle animation
const getRandomPosition = () => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 20 + 10
});

const Index = () => {
  // State for particles
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number }>>([]);
  
  // Generate particles on component mount
  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      ...getRandomPosition()
    }));
    setParticles(newParticles);
  }, []);

  // Function to scroll to the next section
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Typing effect for the subtitle
  const [displayText, setDisplayText] = useState('');
  const fullText = "مطور ومصمم مواقع الويب متخصص في إنشاء تجارب رقمية مميزة";
  
  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <Layout>
      {/* Hero Section with enhanced visuals */}
      <section className="relative py-24 bg-gradient-to-br from-ansari-black via-ansari-black to-ansari-darkgray overflow-hidden">
        {/* Animated particles */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          {particles.map(particle => (
            <div 
              key={particle.id}
              className="absolute rounded-full bg-ansari-green opacity-20"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animation: `float ${particle.duration}s infinite ease-in-out`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
          <div className="absolute top-20 left-10 w-72 h-72 bg-ansari-green opacity-10 rounded-full blur-3xl animate-pulse-light"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-ansari-purple opacity-5 rounded-full blur-3xl animate-pulse-light delay-1000"></div>
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-ansari-blue opacity-5 rounded-full blur-3xl animate-pulse-light delay-700"></div>
          <div className="dots-bg absolute inset-0 opacity-20"></div>
        </div>
        
        <div className="section-container relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0 md:order-2">
              <div className="relative flip-card w-64 h-64 mx-auto">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="absolute inset-0 bg-gradient-to-br from-ansari-green/30 to-ansari-blue/30 rounded-full blur-2xl opacity-30 animate-pulse-light"></div>
                    <div className="bg-gradient-to-br from-ansari-darkgray to-ansari-lightgray rounded-full overflow-hidden w-64 h-64 mx-auto relative glow shadow-[0_0_25px_rgba(76,175,80,0.4)]">
                      <div className="w-full h-full flex items-center justify-center">
                        <Sparkles className="text-ansari-green h-20 w-20 animate-float" />
                      </div>
                    </div>
                  </div>
                  <div className="flip-card-back">
                    <div className="bg-gradient-to-br from-ansari-purple/80 to-ansari-blue/80 rounded-full overflow-hidden w-64 h-64 flex items-center justify-center p-5 text-center">
                      <div>
                        <h3 className="text-xl font-bold mb-2 text-ansari-white">الأنصاري</h3>
                        <p className="text-sm text-ansari-white/80">خبرة أكثر من ٥ سنوات في تطوير وتصميم المواقع الإلكترونية</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-full h-full bg-[url('/lovable-uploads/7b41069f-bc7e-451d-8c14-d82cb85687cf.png')] bg-contain bg-center bg-no-repeat opacity-80"></div>
            </div>
            
            <div className="md:w-1/2 text-center md:text-right animate-fade-in md:order-1">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="block">مرحبا، أنا</span>
                <span className="text-7xl neon-text animate-color-change">الأنصاري</span>
              </h1>
              <p className="text-xl mb-8 text-gray-300 leading-relaxed relative z-10">
                {displayText}
                <span className="inline-block w-1 h-6 bg-ansari-green animate-pulse-light ml-1"></span>
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <Link to="/contact" className="btn-primary flex items-center justify-center group rainbow-border">
                  <span>تواصل معي</span>
                  <ArrowLeft className="mr-2 group-hover:translate-x-[-5px] transition-transform" size={20} />
                </Link>
                <Link to="/portfolio" className="py-3 px-6 rounded-md border border-ansari-green text-ansari-green hover:bg-ansari-green hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-ansari-green/30">
                  عرض أعمالي
                </Link>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 animate-bounce-subtle">
            <button onClick={scrollToServices} className="text-ansari-white/70 hover:text-ansari-green transition-colors">
              <ChevronDown size={30} />
            </button>
          </div>
        </div>
      </section>

      {/* Services Preview Section with enhanced cards */}
      <section id="services-section" className="py-20 bg-gradient-to-b from-ansari-darkgray to-ansari-black relative overflow-hidden">
        <div className="absolute inset-0 dots-bg opacity-10"></div>
        
        {/* Animated blobs */}
        <div className="blob w-64 h-64 top-20 right-10"></div>
        <div className="blob w-80 h-80 bottom-40 left-20"></div>
        <div className="blob w-72 h-72 top-1/2 left-1/2"></div>
        
        <div className="section-container relative z-10">
          <h2 className="section-title glitch-text" data-text="خدماتي">خدماتي</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-lg transition-all duration-500 hover:transform hover:translate-y-[-10px] highlight-card hover-glow">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-ansari-green to-ansari-green2 flex items-center justify-center mb-6 mx-auto md:mr-0 animate-pulse-light">
                <Code size={32} className="text-white animate-float" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-right gradient-text">تصميم مواقع ويب مخصص</h3>
              <p className="text-gray-300 text-right">تصميم وتطوير مواقع ويب احترافية مخصصة حسب احتياجاتك بتقنيات حديثة ومتطورة.</p>
              <div className="mt-6 h-1 w-1/2 rounded-full bg-gradient-to-r from-ansari-green to-transparent"></div>
            </div>
            
            <div className="glass-card p-8 rounded-lg transition-all duration-500 hover:transform hover:translate-y-[-10px] highlight-card hover-glow">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-ansari-blue to-ansari-teal flex items-center justify-center mb-6 mx-auto md:mr-0 animate-pulse-light">
                <LayoutIcon size={32} className="text-white animate-float" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-right gradient-text">تطوير مواقع ووردبريس</h3>
              <p className="text-gray-300 text-right">إنشاء وتخصيص مواقع ووردبريس سهلة الإدارة مع واجهات مستخدم سلسة وقابلة للتوسع.</p>
              <div className="mt-6 h-1 w-1/2 rounded-full bg-gradient-to-r from-ansari-blue to-transparent"></div>
            </div>
            
            <div className="glass-card p-8 rounded-lg transition-all duration-500 hover:transform hover:translate-y-[-10px] highlight-card hover-glow">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-ansari-orange to-ansari-gold flex items-center justify-center mb-6 mx-auto md:mr-0 animate-pulse-light">
                <Database size={32} className="text-white animate-float" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-right gradient-text">خدمات تحليل البيانات</h3>
              <p className="text-gray-300 text-right">تحويل البيانات المعقدة إلى رسوم بيانية وتصورات سهلة الفهم لاتخاذ القرارات الصائبة.</p>
              <div className="mt-6 h-1 w-1/2 rounded-full bg-gradient-to-r from-ansari-orange to-transparent"></div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary inline-flex items-center group animated-gradient-bg bg-[length:200%_100%] border-none shadow-[0_0_15px_rgba(76,175,80,0.5)]">
              جميع الخدمات
              <ArrowLeft className="mr-2 group-hover:translate-x-[-5px] transition-transform" size={18} />
            </Link>
          </div>
        </div>
      </section>
      
      {/* Featured Work Section - New addition */}
      <section className="py-20 relative overflow-hidden pattern-grid">
        <div className="absolute inset-0 bg-gradient-to-br from-ansari-black/90 to-ansari-darkgray/90"></div>
        
        <div className="section-container relative z-10">
          <h2 className="section-title">
            <span className="text-shadow-glow">أبرز أعمالي</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="hover-card group">
              <div className="relative overflow-hidden rounded-lg h-64 mb-4">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ansari-black/90 z-10"></div>
                <div className="bg-ansari-darkgray h-full w-full flex items-center justify-center">
                  <div className="absolute inset-0 bg-mesh-gradient opacity-20"></div>
                  <Code size={64} className="text-ansari-green opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <h3 className="text-xl font-bold mb-2">تطبيق ويب تفاعلي</h3>
                  <div className="flex space-x-2 space-x-reverse">
                    <span className="text-xs bg-ansari-green/20 text-ansari-green px-2 py-1 rounded-full">React</span>
                    <span className="text-xs bg-ansari-blue/20 text-ansari-blue px-2 py-1 rounded-full">Tailwind</span>
                    <span className="text-xs bg-ansari-purple/20 text-ansari-purple px-2 py-1 rounded-full">GraphQL</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Project 2 */}
            <div className="hover-card group">
              <div className="relative overflow-hidden rounded-lg h-64 mb-4">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ansari-black/90 z-10"></div>
                <div className="bg-ansari-darkgray h-full w-full flex items-center justify-center">
                  <div className="absolute inset-0 bg-mesh-gradient opacity-20"></div>
                  <Database size={64} className="text-ansari-blue opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <h3 className="text-xl font-bold mb-2">نظام إدارة البيانات</h3>
                  <div className="flex space-x-2 space-x-reverse">
                    <span className="text-xs bg-ansari-blue/20 text-ansari-blue px-2 py-1 rounded-full">Node.js</span>
                    <span className="text-xs bg-ansari-orange/20 text-ansari-orange px-2 py-1 rounded-full">MongoDB</span>
                    <span className="text-xs bg-ansari-green/20 text-ansari-green px-2 py-1 rounded-full">Express</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Project 3 */}
            <div className="hover-card group">
              <div className="relative overflow-hidden rounded-lg h-64 mb-4">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ansari-black/90 z-10"></div>
                <div className="bg-ansari-darkgray h-full w-full flex items-center justify-center">
                  <div className="absolute inset-0 bg-mesh-gradient opacity-20"></div>
                  <Play size={64} className="text-ansari-orange opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <h3 className="text-xl font-bold mb-2">منصة فيديو تعليمية</h3>
                  <div className="flex space-x-2 space-x-reverse">
                    <span className="text-xs bg-ansari-purple/20 text-ansari-purple px-2 py-1 rounded-full">Next.js</span>
                    <span className="text-xs bg-ansari-green/20 text-ansari-green px-2 py-1 rounded-full">Prisma</span>
                    <span className="text-xs bg-ansari-pink/20 text-ansari-pink px-2 py-1 rounded-full">AWS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-10">
            <Link to="/portfolio" className="border-b-2 border-ansari-green text-xl font-semibold text-ansari-white/80 hover:text-ansari-green pb-1 transition-colors animate-border-pulse">
              عرض جميع المشاريع
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section with enhanced background */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ansari-black to-ansari-darkgray"></div>
        <div className="absolute inset-0 bg-[url('/lovable-uploads/7b41069f-bc7e-451d-8c14-d82cb85687cf.png')] bg-center opacity-5 animate-pulse-light"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 right-10 w-32 h-32 rounded-full border border-ansari-green/20 animate-spin-3d"></div>
          <div className="absolute bottom-20 left-20 w-40 h-40 rounded-full border border-ansari-blue/20 animate-spin-3d" style={{ animationDuration: '12s' }}></div>
        </div>
        
        <div className="section-container relative z-10">
          <div className="glass-card p-10 rounded-xl border border-white/10 hover:border-white/20 transition-colors">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-color-change">جاهز لبدء مشروعك القادم؟</h2>
              <div className="divider"></div>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                دعنا نتعاون لتحويل أفكارك إلى 
                <span className="gradient-text font-bold mx-1 animate-pulse-light">واقع رقمي مميز</span>
                يحقق أهدافك ويتجاوز توقعاتك.
              </p>
              <Link to="/contact" className="btn-primary inline-flex items-center group bg-gradient-to-r from-ansari-green to-ansari-green2 hover:from-ansari-green2 hover:to-ansari-green animate-border-pulse">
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
