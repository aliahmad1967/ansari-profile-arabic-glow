
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { ArrowLeft } from 'lucide-react';

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-ansari-black">
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0 md:order-2">
              <div className="bg-ansari-darkgray rounded-full overflow-hidden w-64 h-64 mx-auto">
                {/* Placeholder for profile image */}
                <div className="w-full h-full bg-gradient-to-br from-ansari-darkgray to-ansari-lightgray flex items-center justify-center">
                  <span className="text-6xl font-bold text-ansari-white">A</span>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2 text-center md:text-right animate-fade-in md:order-1">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="block">مرحبا، أنا</span>
                <span className="text-ansari-green">الأنصاري</span>
              </h1>
              <p className="text-xl mb-8 text-gray-300 leading-relaxed">
                مطور ومصمم مواقع الويب متخصص في إنشاء تجارب رقمية مميزة وحلول تكنولوجية مبتكرة تلبي احتياجات العملاء.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <Link to="/contact" className="btn-primary flex items-center justify-center">
                  <span>تواصل معي</span>
                  <ArrowLeft className="mr-2" size={20} />
                </Link>
                <Link to="/portfolio" className="py-3 px-6 rounded-md border border-ansari-green text-ansari-green hover:bg-ansari-green hover:text-white transition-all duration-300">
                  عرض أعمالي
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 bg-ansari-darkgray">
        <div className="section-container">
          <h2 className="section-title">خدماتي</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-ansari-black p-6 rounded-lg transition-transform hover:translate-y-[-10px]">
              <h3 className="text-2xl font-bold mb-4 text-right">تصميم مواقع ويب مخصص</h3>
              <p className="text-gray-300 text-right">تصميم وتطوير مواقع ويب احترافية مخصصة حسب احتياجاتك بتقنيات حديثة ومتطورة.</p>
            </div>
            
            <div className="bg-ansari-black p-6 rounded-lg transition-transform hover:translate-y-[-10px]">
              <h3 className="text-2xl font-bold mb-4 text-right">تطوير مواقع ووردبريس</h3>
              <p className="text-gray-300 text-right">إنشاء وتخصيص مواقع ووردبريس سهلة الإدارة مع واجهات مستخدم سلسة وقابلة للتوسع.</p>
            </div>
            
            <div className="bg-ansari-black p-6 rounded-lg transition-transform hover:translate-y-[-10px]">
              <h3 className="text-2xl font-bold mb-4 text-right">خدمات تحليل البيانات والتصور</h3>
              <p className="text-gray-300 text-right">تحويل البيانات المعقدة إلى رسوم بيانية وتصورات سهلة الفهم لاتخاذ القرارات الصائبة.</p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary">
              جميع الخدمات
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-ansari-black to-ansari-darkgray">
        <div className="section-container">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">جاهز لبدء مشروعك القادم؟</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              دعنا نتعاون لتحويل أفكارك إلى واقع رقمي مميز يحقق أهدافك ويتجاوز توقعاتك.
            </p>
            <Link to="/contact" className="btn-primary">
              لنبدأ العمل
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
