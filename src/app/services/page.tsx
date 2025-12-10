import { FiCode, FiSmartphone, FiLayers, FiPenTool, FiDatabase, FiCloud, FiShoppingCart, FiTrendingUp } from 'react-icons/fi';

export default function Services() {
  const services = [
    {
      icon: <FiCode className="w-8 h-8" />,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern frameworks and best practices',
      features: [
        'Responsive Design',
        'SEO Optimization',
        'Performance Tuning',
        'E-commerce Solutions',
        'CMS Integration',
        'Progressive Web Apps',
      ],
      technologies: ['React', 'Next.js', 'Vue.js', 'Node.js'],
    },
    {
      icon: <FiSmartphone className="w-8 h-8" />,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android',
      features: [
        'iOS Development',
        'Android Development',
        'React Native',
        'Flutter',
        'App Store Deployment',
        'Push Notifications',
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
    },
    {
      icon: <FiLayers className="w-8 h-8" />,
      title: 'Software Development',
      description: 'Custom software solutions tailored to your specific business needs',
      features: [
        'Enterprise Applications',
        'API Development',
        'Database Design',
        'Cloud Solutions',
        'System Integration',
        'Microservices',
      ],
      technologies: ['Python', 'Java', 'Go', 'PostgreSQL'],
    },
    {
      icon: <FiPenTool className="w-8 h-8" />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces that users love and engage with',
      features: [
        'User Research',
        'Wireframing',
        'Prototyping',
        'Visual Design',
        'Usability Testing',
        'Design Systems',
      ],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision'],
    },
    {
      icon: <FiDatabase className="w-8 h-8" />,
      title: 'Backend Development',
      description: 'Robust and scalable server-side solutions and APIs',
      features: [
        'RESTful APIs',
        'GraphQL',
        'Database Architecture',
        'Authentication & Security',
        'Real-time Features',
        'Third-party Integrations',
      ],
      technologies: ['Node.js', 'Express', 'MongoDB', 'Redis'],
    },
    {
      icon: <FiCloud className="w-8 h-8" />,
      title: 'Cloud Services',
      description: 'Cloud infrastructure setup, deployment, and management',
      features: [
        'AWS/Azure/GCP',
        'DevOps & CI/CD',
        'Container Orchestration',
        'Serverless Architecture',
        'Cloud Migration',
        'Monitoring & Logging',
      ],
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We analyze your requirements and create a detailed project roadmap',
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'We design intuitive interfaces and create interactive prototypes',
    },
    {
      step: '03',
      title: 'Development',
      description: 'We build your solution using agile methodology and best practices',
    },
    {
      step: '04',
      title: 'Testing & QA',
      description: 'We ensure quality through comprehensive testing and quality assurance',
    },
    {
      step: '05',
      title: 'Deployment',
      description: 'We launch your product with proper monitoring and documentation',
    },
    {
      step: '06',
      title: 'Support & Maintenance',
      description: 'We provide ongoing support and continuous improvements',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="text-center max-w-3xl mx-auto relative animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl text-gray-600">
            Comprehensive digital solutions to help your business thrive in the modern world
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative border border-gray-200 rounded-2xl p-8 hover:shadow-2xl hover:border-purple-200 transition-all duration-300 animate-scale-in overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-6 text-white transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                {service.icon}
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h2>
              <p className="text-gray-600 mb-6">
                {service.description}
              </p>
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <span className="mr-2 text-gray-400">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Development Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl hover:shadow-xl transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform inline-block">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Industries We Serve
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <FiShoppingCart />, name: 'E-commerce', gradient: 'from-blue-500 to-cyan-500' },
            { icon: <FiTrendingUp />, name: 'Finance', gradient: 'from-green-500 to-emerald-500' },
            { icon: <FiLayers />, name: 'Healthcare', gradient: 'from-red-500 to-pink-500' },
            { icon: <FiCode />, name: 'Technology', gradient: 'from-purple-500 to-indigo-500' },
            { icon: <FiPenTool />, name: 'Education', gradient: 'from-orange-500 to-yellow-500' },
            { icon: <FiDatabase />, name: 'Real Estate', gradient: 'from-teal-500 to-cyan-500' },
            { icon: <FiCloud />, name: 'SaaS', gradient: 'from-violet-500 to-purple-500' },
            { icon: <FiSmartphone />, name: 'Startups', gradient: 'from-pink-500 to-rose-500' },
          ].map((industry, index) => (
            <div
              key={index}
              className="group flex flex-col items-center justify-center p-6 border border-gray-200 rounded-xl hover:shadow-xl hover:border-purple-200 transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className={`text-3xl mb-3 bg-gradient-to-br ${industry.gradient} bg-clip-text text-transparent transform group-hover:scale-125 transition-transform duration-300`}>
                {industry.icon}
              </div>
              <span className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors">{industry.name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
