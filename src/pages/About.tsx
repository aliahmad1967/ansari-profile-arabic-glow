
import React from 'react';
import Layout from '../components/Layout';
import { Award, BookOpen, Briefcase } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'HTML/CSS', level: 95 },
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'WordPress', level: 80 },
    { name: 'UI/UX Design', level: 75 },
    { name: 'Data Analysis', level: 85 },
  ];

  return (
    <Layout>
      <div className="relative">
        {/* Background decorations */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-ansari-green opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-ansari-blue opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/4 w-4 h-4 bg-ansari-green rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-ansari-green rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-5 h-5 bg-ansari-green rounded-full animate-pulse"></div>
        <div className="dots-bg absolute inset-0 opacity-10"></div>
        
        <section className="section-container relative z-10">
          <h1 className="section-title">عنّي</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="animate-fade-in glass-card p-8 rounded-xl">
              <h2 className="text-3xl font-bold mb-6 text-right gradient-text">مسيرتي المهنية</h2>
              <p className="text-gray-300 mb-6 leading-relaxed text-right">
                بدأت مسيرتي المهنية كمهندس ميكانيكي، حيث اكتسبت مهارات قيمة في التفكير التحليلي وحل المشكلات المعقدة. مع تطور اهتمامي بعالم التكنولوجيا، قررت الانتقال إلى مجال تطوير البرمجيات وتصميم الويب.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed text-right">
                خلال السنوات الماضية، قمت بتطوير مهاراتي في تصميم وبناء مواقع الويب المتميزة التي تجمع بين 
                <span className="gradient-text font-bold mx-1">الوظائف المتقدمة</span> 
                وتجربة المستخدم السلسة. أتخصص في إنشاء حلول مخصصة تلبي الاحتياجات الفريدة لكل عميل.
              </p>
              <p className="text-gray-300 leading-relaxed text-right">
                أؤمن بأن التصميم الجيد يجب أن يكون جميلاً ووظيفياً في آن واحد. لذلك، أحرص على إنشاء مواقع ويب سهلة الاستخدام وجذابة بصرياً وتحقق أهداف العملاء التجارية.
              </p>
              
              <div className="mt-10">
                <h3 className="text-2xl font-bold mb-6 text-right">خبراتي العملية</h3>
                <div className="space-y-6">
                  <div className="relative pr-8 pb-6 border-r-2 border-ansari-green/30">
                    <div className="absolute right-[-9px] top-0 w-4 h-4 rounded-full bg-ansari-green"></div>
                    <h4 className="text-xl font-bold mb-1 text-right">مطور واجهات أمامية</h4>
                    <p className="text-ansari-green mb-1 text-right">شركة التقنية المتقدمة | 2020 - الحالي</p>
                    <p className="text-gray-300 text-right">تطوير واجهات مستخدم تفاعلية باستخدام React وNext.js والعمل مع فريق متعدد التخصصات.</p>
                  </div>
                  
                  <div className="relative pr-8 pb-6 border-r-2 border-ansari-green/30">
                    <div className="absolute right-[-9px] top-0 w-4 h-4 rounded-full bg-ansari-green"></div>
                    <h4 className="text-xl font-bold mb-1 text-right">مصمم ومطور مواقع</h4>
                    <p className="text-ansari-green mb-1 text-right">استوديو الإبداع الرقمي | 2017 - 2020</p>
                    <p className="text-gray-300 text-right">تصميم وتطوير مواقع ويب مخصصة للعملاء، وإنشاء هويات بصرية متكاملة للمشاريع.</p>
                  </div>
                  
                  <div className="relative pr-8">
                    <div className="absolute right-[-9px] top-0 w-4 h-4 rounded-full bg-ansari-green"></div>
                    <h4 className="text-xl font-bold mb-1 text-right">مهندس ميكانيكي</h4>
                    <p className="text-ansari-green mb-1 text-right">شركة الهندسة المتكاملة | 2015 - 2017</p>
                    <p className="text-gray-300 text-right">تصميم وتحليل أنظمة ميكانيكية والعمل على مشاريع هندسية متنوعة.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8 animate-fade-in">
              <div className="glass-card p-8 rounded-xl">
                <div className="flex items-center mb-6">
                  <h2 className="text-3xl font-bold text-right flex-grow gradient-text">مهاراتي</h2>
                  <div className="h-12 w-12 rounded-full bg-ansari-green/20 flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-ansari-green" />
                  </div>
                </div>
                
                <div className="space-y-6">
                  {skills.map((skill) => (
                    <div key={skill.name} className="mb-4">
                      <div className="flex justify-between mb-1">
                        <span className="text-ansari-green">{skill.level}%</span>
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <div className="h-2 bg-ansari-lightgray rounded-full overflow-hidden">
                        <div 
                          className="h-2 bg-gradient-to-l from-ansari-green to-ansari-blue rounded-full relative"
                          style={{ width: `${skill.level}%` }}
                        >
                          <div className="absolute top-0 right-0 bottom-0 left-0 shimmer"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="glass-card p-8 rounded-xl">
                <div className="flex items-center mb-6">
                  <h3 className="text-2xl font-bold text-right flex-grow gradient-text">التعليم والشهادات</h3>
                  <div className="h-12 w-12 rounded-full bg-ansari-green/20 flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-ansari-green" />
                  </div>
                </div>
                <ul className="space-y-4 text-right">
                  <li className="bg-ansari-darkgray p-4 rounded-lg highlight-card">
                    <div className="flex items-start">
                      <div className="flex-grow">
                        <p className="font-bold">بكالوريوس في الهندسة الميكانيكية</p>
                        <p className="text-gray-300">جامعة الدمام، 2015</p>
                      </div>
                      <Award className="h-6 w-6 text-ansari-green mr-2" />
                    </div>
                  </li>
                  <li className="bg-ansari-darkgray p-4 rounded-lg highlight-card">
                    <div className="flex items-start">
                      <div className="flex-grow">
                        <p className="font-bold">شهادة تطوير الويب المتقدمة</p>
                        <p className="text-gray-300">أكاديمية التطوير، 2018</p>
                      </div>
                      <Award className="h-6 w-6 text-ansari-green mr-2" />
                    </div>
                  </li>
                  <li className="bg-ansari-darkgray p-4 rounded-lg highlight-card">
                    <div className="flex items-start">
                      <div className="flex-grow">
                        <p className="font-bold">دورة تخصصية في تحليل البيانات</p>
                        <p className="text-gray-300">معهد علوم البيانات، 2020</p>
                      </div>
                      <Award className="h-6 w-6 text-ansari-green mr-2" />
                    </div>
                  </li>
                </ul>
              </div>
              
              <div className="glass-card p-8 rounded-xl">
                <div className="flex items-center mb-6">
                  <h3 className="text-2xl font-bold text-right flex-grow gradient-text">اللغات</h3>
                  <div className="h-12 w-12 rounded-full bg-ansari-green/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6 text-ansari-green">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="h-3 w-3 bg-ansari-green rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-green rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-green rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-green rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-green rounded-full"></div>
                    </div>
                    <span className="font-bold">العربية (اللغة الأم)</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="h-3 w-3 bg-ansari-green rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-green rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-green rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-green rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-lightgray rounded-full"></div>
                    </div>
                    <span className="font-bold">الإنجليزية</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="h-3 w-3 bg-ansari-green rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-green rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-lightgray rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-lightgray rounded-full mr-1"></div>
                      <div className="h-3 w-3 bg-ansari-lightgray rounded-full"></div>
                    </div>
                    <span className="font-bold">الفرنسية</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;
