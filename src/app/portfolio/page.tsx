import { FiExternalLink, FiGithub } from 'react-icons/fi';

export default function Portfolio() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Web Development',
      description: 'A full-featured online marketplace with payment integration, inventory management, and real-time analytics',
      image: 'bg-gradient-to-br from-blue-400 to-blue-600',
      tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe'],
      metrics: {
        users: '10K+',
        performance: '98/100',
        uptime: '99.9%',
      },
    },
    {
      title: 'Fitness Tracking App',
      category: 'Mobile App',
      description: 'Cross-platform mobile app for tracking workouts, nutrition, and health metrics with social features',
      image: 'bg-gradient-to-br from-green-400 to-green-600',
      tech: ['React Native', 'Firebase', 'Redux', 'HealthKit'],
      metrics: {
        downloads: '50K+',
        rating: '4.8/5',
        retention: '75%',
      },
    },
    {
      title: 'Project Management Tool',
      category: 'Software',
      description: 'Enterprise solution for team collaboration, task management, and project tracking with real-time updates',
      image: 'bg-gradient-to-br from-purple-400 to-purple-600',
      tech: ['React', 'Express', 'MongoDB', 'Socket.io'],
      metrics: {
        teams: '500+',
        tasks: '1M+',
        satisfaction: '95%',
      },
    },
    {
      title: 'Real Estate Portal',
      category: 'Web Development',
      description: 'Property listing platform with advanced search, virtual tours, and integrated mortgage calculator',
      image: 'bg-gradient-to-br from-orange-400 to-orange-600',
      tech: ['Next.js', 'TypeScript', 'Prisma', 'Mapbox'],
      metrics: {
        listings: '25K+',
        visitors: '100K/mo',
        conversion: '12%',
      },
    },
    {
      title: 'Food Delivery App',
      category: 'Mobile App',
      description: 'On-demand food delivery service with real-time tracking, multiple payment options, and restaurant management',
      image: 'bg-gradient-to-br from-red-400 to-red-600',
      tech: ['Flutter', 'Node.js', 'Socket.io', 'Google Maps'],
      metrics: {
        orders: '200K+',
        restaurants: '1K+',
        delivery: '30min avg',
      },
    },
    {
      title: 'CRM System',
      category: 'Software',
      description: 'Customer relationship management system with sales pipeline, email automation, and analytics dashboard',
      image: 'bg-gradient-to-br from-indigo-400 to-indigo-600',
      tech: ['Vue.js', 'Laravel', 'MySQL', 'Redis'],
      metrics: {
        companies: '200+',
        contacts: '500K+',
        automation: '80%',
      },
    },
  ];

  const categories = ['All', 'Web Development', 'Mobile App', 'Software'];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="text-center max-w-3xl mx-auto relative animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">Portfolio</span>
          </h1>
          <p className="text-xl text-gray-600">
            Explore our recent projects and success stories that showcase our expertise
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-6 pb-12">
        <div className="flex flex-wrap justify-center gap-4 animate-fade-in">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                index === 0
                  ? 'bg-gradient-to-r from-pink-600 to-orange-600 text-white shadow-lg shadow-pink-500/50'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl hover:border-purple-200 transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`h-56 ${project.image} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all duration-300 transform hover:scale-110">
                    <FiExternalLink className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all duration-300 transform hover:scale-110">
                    <FiGithub className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full mb-3">
                  {project.category}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-t border-b border-gray-100">
                  {Object.entries(project.metrics).map(([key, value], idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-lg font-bold text-gray-900">{value}</div>
                      <div className="text-xs text-gray-500 capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-full border border-gray-200"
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

      {/* Stats Section */}
      <section className="bg-gradient-to-br from-pink-50 to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-gray-600">
              Numbers that speak for themselves
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { num: '50+', label: 'Projects Delivered' },
              { num: '30+', label: 'Happy Clients' },
              { num: '1M+', label: 'Users Reached' },
              { num: '98%', label: 'Client Satisfaction' },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent mb-2">{stat.num}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              quote: "Javaninza transformed our vision into reality. The team's expertise and dedication were exceptional.",
              author: "Sarah Johnson",
              role: "CEO, TechStart",
              gradient: "from-blue-500 to-cyan-500",
            },
            {
              quote: "Outstanding quality and timely delivery. They exceeded our expectations in every way.",
              author: "Michael Chen",
              role: "CTO, FinanceApp",
              gradient: "from-purple-500 to-pink-500",
            },
            {
              quote: "Professional, responsive, and highly skilled. We couldn't have asked for a better partner.",
              author: "Emily Rodriguez",
              role: "Founder, HealthTech",
              gradient: "from-orange-500 to-red-500",
            },
          ].map((testimonial, index) => (
            <div key={index} className="group relative bg-white border border-gray-200 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 animate-scale-in overflow-hidden" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${testimonial.gradient}`}></div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
              <div>
                <div className="font-semibold text-gray-900">{testimonial.author}</div>
                <div className={`text-sm bg-gradient-to-r ${testimonial.gradient} bg-clip-text text-transparent font-medium`}>{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
