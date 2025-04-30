
import React from 'react';
import Layout from '../components/Layout';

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
      <section className="section-container">
        <h1 className="section-title">عنّي</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-right">مسيرتي المهنية</h2>
            <p className="text-gray-300 mb-6 leading-relaxed text-right">
              بدأت مسيرتي المهنية كمهندس ميكانيكي، حيث اكتسبت مهارات قيمة في التفكير التحليلي وحل المشكلات المعقدة. مع تطور اهتمامي بعالم التكنولوجيا، قررت الانتقال إلى مجال تطوير البرمجيات وتصميم الويب.
            </p>
            <p className="text-gray-300 mb-6 leading-relaxed text-right">
              خلال السنوات الماضية، قمت بتطوير مهاراتي في تصميم وبناء مواقع الويب المتميزة التي تجمع بين الوظائف المتقدمة وتجربة المستخدم السلسة. أتخصص في إنشاء حلول مخصصة تلبي الاحتياجات الفريدة لكل عميل.
            </p>
            <p className="text-gray-300 leading-relaxed text-right">
              أؤمن بأن التصميم الجيد يجب أن يكون جميلاً ووظيفياً في آن واحد. لذلك، أحرص على إنشاء مواقع ويب سهلة الاستخدام وجذابة بصرياً وتحقق أهداف العملاء التجارية.
            </p>
          </div>
          
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-right">مهاراتي</h2>
            
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name} className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-ansari-green">{skill.level}%</span>
                    <span className="font-medium">{skill.name}</span>
                  </div>
                  <div className="h-2 bg-ansari-lightgray rounded-full">
                    <div 
                      className="h-2 bg-ansari-green rounded-full" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12">
              <h3 className="text-2xl font-bold mb-4 text-right">التعليم والشهادات</h3>
              <ul className="space-y-4 text-right">
                <li className="bg-ansari-darkgray p-4 rounded-lg">
                  <p className="font-bold">بكالوريوس في الهندسة الميكانيكية</p>
                  <p className="text-gray-300">جامعة الدمام، 2015</p>
                </li>
                <li className="bg-ansari-darkgray p-4 rounded-lg">
                  <p className="font-bold">شهادة تطوير الويب المتقدمة</p>
                  <p className="text-gray-300">أكاديمية التطوير، 2018</p>
                </li>
                <li className="bg-ansari-darkgray p-4 rounded-lg">
                  <p className="font-bold">دورة تخصصية في تحليل البيانات</p>
                  <p className="text-gray-300">معهد علوم البيانات، 2020</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
