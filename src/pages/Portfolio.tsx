
import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { ExternalLink, Code, Database, Layers } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'تصميم موقع شركة تقنية',
      category: 'تطوير الويب',
      description: 'موقع تعريفي متكامل لشركة تقنية مع واجهة سلسة وسرعة تحميل عالية.',
      image: 'bg-gradient-to-br from-purple-800 to-indigo-600',
      link: '#',
      tools: ['React', 'Tailwind CSS', 'Framer Motion']
    },
    {
      id: 2,
      title: 'منصة للتعليم الإلكتروني',
      category: 'ووردبريس',
      description: 'منصة تعليمية تفاعلية مع نظام إدارة محتوى سهل الاستخدام للمعلمين والطلاب.',
      image: 'bg-gradient-to-br from-blue-800 to-cyan-600',
      link: '#',
      tools: ['WordPress', 'LearnDash', 'Elementor Pro']
    },
    {
      id: 3,
      title: 'لوحة معلومات تحليلية',
      category: 'تحليل بيانات',
      description: 'لوحة معلومات تفاعلية لتحليل وعرض البيانات التجارية بطريقة سهلة الفهم.',
      image: 'bg-gradient-to-br from-green-800 to-emerald-600',
      link: '#',
      tools: ['Tableau', 'SQL', 'Python']
    },
    {
      id: 4,
      title: 'تطبيق ويب للمبيعات',
      category: 'تطوير الويب',
      description: 'تطبيق ويب متكامل لإدارة المبيعات والمخزون مع تقارير تحليلية متقدمة.',
      image: 'bg-gradient-to-br from-red-800 to-orange-600',
      link: '#',
      tools: ['Vue.js', 'Node.js', 'MongoDB']
    },
    {
      id: 5,
      title: 'موقع متجر إلكتروني',
      category: 'ووردبريس',
      description: 'متجر إلكتروني متكامل مع نظام دفع آمن وإدارة طلبات متطورة.',
      image: 'bg-gradient-to-br from-yellow-800 to-amber-600',
      link: '#',
      tools: ['WooCommerce', 'WordPress', 'Payment Gateway']
    },
    {
      id: 6,
      title: 'تحليل بيانات الاستثمار',
      category: 'تحليل بيانات',
      description: 'مشروع تحليل بيانات استثمارية وتقديم توصيات مالية بناءً على النتائج.',
      image: 'bg-gradient-to-br from-gray-800 to-gray-600',
      link: '#',
      tools: ['R', 'Python', 'Power BI']
    }
  ];

  const categories = ['الكل', 'تطوير الويب', 'ووردبريس', 'تحليل بيانات'];
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    setAnimateCards(false);
    setTimeout(() => {
      if (activeCategory === 'الكل') {
        setFilteredProjects(projects);
      } else {
        setFilteredProjects(projects.filter(project => project.category === activeCategory));
      }
      setAnimateCards(true);
    }, 300);
  }, [activeCategory]);

  useEffect(() => {
    setAnimateCards(true);
  }, []);

  return (
    <Layout>
      <div className="relative">
        {/* Background decorations */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-ansari-blue opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-ansari-green opacity-5 rounded-full blur-3xl"></div>
        <div className="dots-bg absolute inset-0 opacity-10"></div>
        
        <section className="section-container relative z-10">
          <h1 className="section-title">المشاريع</h1>
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center md:justify-end gap-2 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`py-2 px-4 rounded-md transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-ansari-green text-white shadow-lg shadow-ansari-green/30'
                    : 'bg-ansari-darkgray text-white hover:bg-ansari-lightgray'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div 
                key={project.id} 
                className={`glass-card rounded-lg overflow-hidden shadow-lg transition-all duration-500 opacity-0 translate-y-10 ${
                  animateCards ? 'opacity-100 translate-y-0' : ''
                }`} 
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`h-48 w-full ${project.image} relative overflow-hidden group`}>
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all duration-300">
                    <h2 className="text-3xl font-bold text-white text-center px-4 transform group-hover:scale-110 transition-transform duration-300">
                      {project.title}
                    </h2>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/70 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className="inline-block bg-ansari-black text-ansari-green text-xs px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-right">{project.title}</h3>
                  </div>
                  <p className="text-gray-300 mb-4 text-right">{project.description}</p>
                  
                  {/* Tools used */}
                  <div className="mb-4">
                    <div className="flex flex-wrap justify-end gap-2 mt-2">
                      {project.tools.map((tool, idx) => (
                        <span 
                          key={idx} 
                          className="text-xs bg-ansari-black/50 text-ansari-white/80 px-2 py-1 rounded"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-end text-ansari-green hover:text-ansari-green/80 transition-colors group"
                  >
                    <ExternalLink size={16} className="mr-1 group-hover:translate-y-[-2px] group-hover:translate-x-[2px] transition-transform" />
                    <span>عرض المشروع</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          {/* External Profiles */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-right gradient-text">الملفات الخارجية</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-card p-6 rounded-lg text-center hover:bg-ansari-darkgray/80 transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-ansari-black to-ansari-lightgray mx-auto mb-4 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-ansari-green/20 transition-all">
                  <Code className="h-8 w-8 text-ansari-green" />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-ansari-green transition-colors">GitHub</h3>
                <p className="text-gray-300 mb-4">اطلع على مشاريعي البرمجية مفتوحة المصدر وشيفرات المصدر.</p>
                <span className="text-ansari-green flex items-center justify-center group-hover:underline">
                  <ExternalLink size={16} className="mr-1 group-hover:translate-y-[-2px] group-hover:translate-x-[2px] transition-transform" />
                  <span>زيارة الملف</span>
                </span>
              </a>
              
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-card p-6 rounded-lg text-center hover:bg-ansari-darkgray/80 transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-ansari-black to-ansari-lightgray mx-auto mb-4 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-ansari-blue/20 transition-all">
                  <Database className="h-8 w-8 text-ansari-blue" />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-ansari-blue transition-colors">Tableau Public</h3>
                <p className="text-gray-300 mb-4">استعرض لوحات المعلومات التفاعلية وتصورات البيانات.</p>
                <span className="text-ansari-blue flex items-center justify-center group-hover:underline">
                  <ExternalLink size={16} className="mr-1 group-hover:translate-y-[-2px] group-hover:translate-x-[2px] transition-transform" />
                  <span>زيارة الملف</span>
                </span>
              </a>
              
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-card p-6 rounded-lg text-center hover:bg-ansari-darkgray/80 transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-ansari-black to-ansari-lightgray mx-auto mb-4 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-ansari-orange/20 transition-all">
                  <Layers className="h-8 w-8 text-ansari-orange" />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-ansari-orange transition-colors">YouTube</h3>
                <p className="text-gray-300 mb-4">شاهد الدروس التعليمية وعروض المشاريع على قناتي.</p>
                <span className="text-ansari-orange flex items-center justify-center group-hover:underline">
                  <ExternalLink size={16} className="mr-1 group-hover:translate-y-[-2px] group-hover:translate-x-[2px] transition-transform" />
                  <span>زيارة القناة</span>
                </span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Portfolio;
