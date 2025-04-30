
import React from 'react';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'تصميم مواقع ويب مخصص',
      description: 'تصميم وتطوير مواقع ويب فريدة ومخصصة تعكس هوية علامتك التجارية وتلبي احتياجات عملك بشكل دقيق.',
      features: [
        'تصاميم متجاوبة تعمل على جميع الأجهزة',
        'واجهات مستخدم سهلة الاستخدام',
        'تحسين لمحركات البحث (SEO)',
        'سرعة تحميل عالية',
        'تكامل مع وسائل التواصل الاجتماعي'
      ]
    },
    {
      id: 2,
      title: 'تطوير مواقع ووردبريس',
      description: 'إنشاء مواقع ووردبريس متطورة وسهلة الإدارة مع تخصيص كامل حسب متطلبات مشروعك.',
      features: [
        'تثبيت وتكوين ووردبريس',
        'تخصيص القوالب والمظهر',
        'إعداد لوحة التحكم للإدارة السهلة',
        'إضافات ووردبريس مخصصة',
        'تكامل مع أنظمة الدفع الإلكتروني'
      ]
    },
    {
      id: 3,
      title: 'خدمات تحليل البيانات والتصور',
      description: 'تحويل البيانات المعقدة إلى معلومات قابلة للتنفيذ من خلال تحليل متعمق وتصورات بصرية سهلة الفهم.',
      features: [
        'تحليل البيانات الإحصائية',
        'إنشاء لوحات معلومات تفاعلية',
        'تقارير بيانات مخصصة',
        'استخلاص الرؤى والاتجاهات',
        'تصورات بيانية متقدمة'
      ]
    },
    {
      id: 4,
      title: 'تحسين محركات البحث (SEO)',
      description: 'تحسين ظهور موقعك في نتائج محركات البحث وزيادة الزيارات العضوية من خلال استراتيجيات SEO فعالة.',
      features: [
        'تحليل الكلمات المفتاحية',
        'تحسين محتوى الموقع',
        'تحسين العوامل التقنية',
        'بناء الروابط الخلفية',
        'تقارير أداء شهرية'
      ]
    },
    {
      id: 5,
      title: 'استشارات تقنية',
      description: 'تقديم استشارات احترافية في مجالات تطوير الويب وتحليل البيانات وتحسين الأداء التقني.',
      features: [
        'تقييم المواقع الحالية',
        'توصيات تقنية مخصصة',
        'استشارات تحسين الأداء',
        'حلول للتحديات التقنية',
        'خطط تطوير طويلة الأمد'
      ]
    },
    {
      id: 6,
      title: 'صيانة وتطوير المواقع',
      description: 'خدمات صيانة دورية وتطوير مستمر للمواقع القائمة لضمان استمرارية عملها بكفاءة وأمان.',
      features: [
        'تحديثات الأمان المنتظمة',
        'النسخ الاحتياطي والاستعادة',
        'إصلاح الأخطاء والمشكلات',
        'تحسينات الأداء',
        'إضافة ميزات وتحديثات جديدة'
      ]
    }
  ];

  return (
    <Layout>
      <section className="section-container">
        <h1 className="section-title">الخدمات</h1>
        
        <div className="mb-12">
          <p className="text-xl text-gray-300 max-w-3xl text-right">
            أقدم مجموعة شاملة من الخدمات في مجال تطوير الويب وتحليل البيانات، مصممة خصيصًا لتلبية احتياجات مشروعك وتحقيق أهدافك الفريدة.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service) => (
            <div key={service.id} className="bg-ansari-darkgray rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-right">{service.title}</h3>
                <p className="text-gray-300 mb-6 text-right">{service.description}</p>
                
                <h4 className="font-bold mb-3 text-ansari-green text-right">المميزات:</h4>
                <ul className="space-y-2 text-right">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex justify-end items-center">
                      <span className="text-gray-300">{feature}</span>
                      <div className="h-2 w-2 bg-ansari-green rounded-full ml-3"></div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        {/* Process Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold mb-10 text-right">كيف أعمل</h2>
          
          <div className="relative">
            {/* Process Timeline */}
            <div className="hidden md:block absolute right-[15px] top-0 bottom-0 w-1 bg-ansari-green"></div>
            
            <div className="space-y-12">
              <div className="relative md:pr-10">
                <div className="hidden md:block absolute right-0 top-0 -mt-1 h-8 w-8 rounded-full border-4 border-ansari-green bg-ansari-black"></div>
                <div className="md:mr-12 bg-ansari-darkgray p-6 rounded-lg">
                  <h3 className="text-2xl font-bold mb-3 text-right">1. فهم المتطلبات</h3>
                  <p className="text-gray-300 text-right">
                    نبدأ بجلسة تفصيلية لفهم أهدافك واحتياجاتك وتوقعاتك من المشروع، مما يتيح لي تقديم حلول مخصصة تمامًا لمتطلباتك.
                  </p>
                </div>
              </div>
              
              <div className="relative md:pr-10">
                <div className="hidden md:block absolute right-0 top-0 -mt-1 h-8 w-8 rounded-full border-4 border-ansari-green bg-ansari-black"></div>
                <div className="md:mr-12 bg-ansari-darkgray p-6 rounded-lg">
                  <h3 className="text-2xl font-bold mb-3 text-right">2. التخطيط والتصميم</h3>
                  <p className="text-gray-300 text-right">
                    أعمل على وضع استراتيجية شاملة وتصاميم أولية للمشروع، مع التركيز على تجربة المستخدم وجماليات التصميم التي تناسب هويتك.
                  </p>
                </div>
              </div>
              
              <div className="relative md:pr-10">
                <div className="hidden md:block absolute right-0 top-0 -mt-1 h-8 w-8 rounded-full border-4 border-ansari-green bg-ansari-black"></div>
                <div className="md:mr-12 bg-ansari-darkgray p-6 rounded-lg">
                  <h3 className="text-2xl font-bold mb-3 text-right">3. التطوير والتنفيذ</h3>
                  <p className="text-gray-300 text-right">
                    أقوم بتحويل التصاميم إلى واقع من خلال كتابة كود نظيف وقابل للتوسع، مع الالتزام بأفضل الممارسات في التطوير.
                  </p>
                </div>
              </div>
              
              <div className="relative md:pr-10">
                <div className="hidden md:block absolute right-0 top-0 -mt-1 h-8 w-8 rounded-full border-4 border-ansari-green bg-ansari-black"></div>
                <div className="md:mr-12 bg-ansari-darkgray p-6 rounded-lg">
                  <h3 className="text-2xl font-bold mb-3 text-right">4. الاختبار والتسليم</h3>
                  <p className="text-gray-300 text-right">
                    أضمن أن المشروع يعمل بشكل مثالي من خلال اختبارات شاملة، ثم أقوم بتسليم المشروع النهائي مع توفير الدعم اللازم للانتقال السلس.
                  </p>
                </div>
              </div>
              
              <div className="relative md:pr-10">
                <div className="hidden md:block absolute right-0 top-0 -mt-1 h-8 w-8 rounded-full border-4 border-ansari-green bg-ansari-black"></div>
                <div className="md:mr-12 bg-ansari-darkgray p-6 rounded-lg">
                  <h3 className="text-2xl font-bold mb-3 text-right">5. الدعم المستمر</h3>
                  <p className="text-gray-300 text-right">
                    أوفر خدمات دعم مستمرة لضمان أداء المشروع بكفاءة على المدى الطويل، مع إمكانية التطوير والتحسين المستمر.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* CTA */}
        <div className="mt-16 bg-gradient-to-r from-ansari-black to-ansari-darkgray p-8 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-6">مستعد لبدء مشروعك؟</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            تواصل معي اليوم لمناقشة كيف يمكنني مساعدتك في تحقيق رؤيتك وأهدافك.
          </p>
          <Link to="/contact" className="btn-primary">
            اتصل بي
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
