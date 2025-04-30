
import React from 'react';
import Layout from '../components/Layout';
import { ExternalLink } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'تصميم موقع شركة تقنية',
      category: 'تطوير الويب',
      description: 'موقع تعريفي متكامل لشركة تقنية مع واجهة سلسة وسرعة تحميل عالية.',
      image: 'bg-gradient-to-br from-purple-900 to-indigo-600',
      link: '#'
    },
    {
      id: 2,
      title: 'منصة للتعليم الإلكتروني',
      category: 'ووردبريس',
      description: 'منصة تعليمية تفاعلية مع نظام إدارة محتوى سهل الاستخدام للمعلمين والطلاب.',
      image: 'bg-gradient-to-br from-blue-900 to-teal-600',
      link: '#'
    },
    {
      id: 3,
      title: 'لوحة معلومات تحليلية',
      category: 'تحليل بيانات',
      description: 'لوحة معلومات تفاعلية لتحليل وعرض البيانات التجارية بطريقة سهلة الفهم.',
      image: 'bg-gradient-to-br from-green-900 to-emerald-600',
      link: '#'
    },
    {
      id: 4,
      title: 'تطبيق ويب للمبيعات',
      category: 'تطوير الويب',
      description: 'تطبيق ويب متكامل لإدارة المبيعات والمخزون مع تقارير تحليلية متقدمة.',
      image: 'bg-gradient-to-br from-red-900 to-orange-600',
      link: '#'
    },
    {
      id: 5,
      title: 'موقع متجر إلكتروني',
      category: 'ووردبريس',
      description: 'متجر إلكتروني متكامل مع نظام دفع آمن وإدارة طلبات متطورة.',
      image: 'bg-gradient-to-br from-yellow-800 to-amber-600',
      link: '#'
    },
    {
      id: 6,
      title: 'تحليل بيانات الاستثمار',
      category: 'تحليل بيانات',
      description: 'مشروع تحليل بيانات استثمارية وتقديم توصيات مالية بناءً على النتائج.',
      image: 'bg-gradient-to-br from-gray-800 to-gray-600',
      link: '#'
    }
  ];

  const categories = ['الكل', 'تطوير الويب', 'ووردبريس', 'تحليل بيانات'];
  const [activeCategory, setActiveCategory] = React.useState('الكل');
  const [filteredProjects, setFilteredProjects] = React.useState(projects);

  React.useEffect(() => {
    if (activeCategory === 'الكل') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(project => project.category === activeCategory));
    }
  }, [activeCategory]);

  return (
    <Layout>
      <section className="section-container">
        <h1 className="section-title">المشاريع</h1>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center md:justify-end gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`py-2 px-4 rounded-md transition-colors ${
                activeCategory === category
                  ? 'bg-ansari-green text-white'
                  : 'bg-ansari-darkgray text-white hover:bg-ansari-lightgray'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-ansari-darkgray rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className={`h-48 w-full ${project.image} flex items-center justify-center`}>
                <span className="text-3xl font-bold text-white">{project.title.charAt(0)}</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="inline-block bg-ansari-black text-ansari-green text-xs px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold mb-2 text-right">{project.title}</h3>
                </div>
                <p className="text-gray-300 mb-4 text-right">{project.description}</p>
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-end text-ansari-green hover:underline"
                >
                  <ExternalLink size={16} className="mr-1" />
                  <span>عرض المشروع</span>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        {/* External Profiles */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8 text-right">الملفات الخارجية</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-ansari-darkgray p-6 rounded-lg text-center hover:bg-ansari-lightgray transition-colors"
            >
              <h3 className="text-xl font-bold mb-4">GitHub</h3>
              <p className="text-gray-300 mb-4">اطلع على مشاريعي البرمجية مفتوحة المصدر وشيفرات المصدر.</p>
              <span className="text-ansari-green flex items-center justify-center">
                <ExternalLink size={16} className="mr-1" />
                <span>زيارة الملف</span>
              </span>
            </a>
            
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-ansari-darkgray p-6 rounded-lg text-center hover:bg-ansari-lightgray transition-colors"
            >
              <h3 className="text-xl font-bold mb-4">Tableau Public</h3>
              <p className="text-gray-300 mb-4">استعرض لوحات المعلومات التفاعلية وتصورات البيانات.</p>
              <span className="text-ansari-green flex items-center justify-center">
                <ExternalLink size={16} className="mr-1" />
                <span>زيارة الملف</span>
              </span>
            </a>
            
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-ansari-darkgray p-6 rounded-lg text-center hover:bg-ansari-lightgray transition-colors"
            >
              <h3 className="text-xl font-bold mb-4">YouTube</h3>
              <p className="text-gray-300 mb-4">شاهد الدروس التعليمية وعروض المشاريع على قناتي.</p>
              <span className="text-ansari-green flex items-center justify-center">
                <ExternalLink size={16} className="mr-1" />
                <span>زيارة القناة</span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Portfolio;
