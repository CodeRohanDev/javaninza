import { FiTarget, FiHeart, FiAward, FiUsers, FiTrendingUp, FiZap } from 'react-icons/fi';

export default function About() {
  const values = [
    {
      icon: <FiTarget className="w-6 h-6" />,
      title: 'Innovation',
      description: 'We embrace cutting-edge technologies and creative solutions',
    },
    {
      icon: <FiHeart className="w-6 h-6" />,
      title: 'Quality',
      description: 'We deliver excellence in every line of code we write',
    },
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: 'Collaboration',
      description: 'We work closely with clients as true partners',
    },
    {
      icon: <FiZap className="w-6 h-6" />,
      title: 'Efficiency',
      description: 'We optimize processes for faster, better results',
    },
  ];

  const team = [
    {
      name: 'Alex Thompson',
      role: 'CEO & Founder',
      expertise: 'Full-Stack Development',
      experience: '10+ years',
    },
    {
      name: 'Sarah Martinez',
      role: 'CTO',
      expertise: 'System Architecture',
      experience: '8+ years',
    },
    {
      name: 'David Kim',
      role: 'Lead Designer',
      expertise: 'UI/UX Design',
      experience: '7+ years',
    },
    {
      name: 'Emily Chen',
      role: 'Project Manager',
      expertise: 'Agile Methodology',
      experience: '6+ years',
    },
  ];

  const achievements = [
    { number: '50+', label: 'Projects Completed' },
    { number: '30+', label: 'Happy Clients' },
    { number: '15+', label: 'Team Members' },
    { number: '5+', label: 'Years in Business' },
  ];

  const timeline = [
    {
      year: '2019',
      title: 'Company Founded',
      description: 'Started with a vision to transform digital experiences',
    },
    {
      year: '2020',
      title: 'First Major Client',
      description: 'Delivered enterprise solution for Fortune 500 company',
    },
    {
      year: '2021',
      title: 'Team Expansion',
      description: 'Grew to 10+ talented developers and designers',
    },
    {
      year: '2022',
      title: 'International Projects',
      description: 'Expanded services to clients across 5 countries',
    },
    {
      year: '2023',
      title: 'Innovation Award',
      description: 'Recognized for excellence in software development',
    },
    {
      year: '2024',
      title: 'Continued Growth',
      description: 'Serving 30+ clients with cutting-edge solutions',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="max-w-4xl relative animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            About <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Javaninza</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We are a team of passionate developers, designers, and innovators dedicated to 
            creating exceptional digital experiences that drive business growth and transform industries.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-600">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="group relative bg-white border border-gray-200 p-10 rounded-2xl hover:shadow-xl transition-all duration-300 animate-scale-in overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
              <FiTarget className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To empower businesses with cutting-edge technology solutions that drive innovation, 
              efficiency, and growth. We believe in creating software that not only meets requirements 
              but exceeds expectations and delivers measurable value.
            </p>
          </div>
          <div className="group relative bg-white border border-gray-200 p-10 rounded-2xl hover:shadow-xl transition-all duration-300 animate-scale-in overflow-hidden" style={{ animationDelay: '0.1s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
              <FiTrendingUp className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To be the leading technology partner for businesses worldwide, recognized for our 
              innovation, quality, and commitment to client success. We envision a future where 
              technology seamlessly enhances every aspect of business operations.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4 text-white transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
          <p className="text-xl text-gray-600">Milestones that shaped our story</p>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-200 hidden md:block"></div>
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div key={index} className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="bg-gray-50 p-6 rounded-2xl inline-block">
                    <div className="text-2xl font-bold text-gray-900 mb-2">{item.year}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
                <div className="hidden md:block w-4 h-4 bg-gray-900 rounded-full relative z-10"></div>
                <div className="flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The talented people behind our success</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{member.role}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Expertise:</span>
                      <span className="text-gray-900 font-medium">{member.expertise}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Experience:</span>
                      <span className="text-gray-900 font-medium">{member.experience}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="relative bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 rounded-3xl p-12 md:p-16 overflow-hidden animate-fade-in">
          <div className="absolute inset-0 bg-grid-white bg-[size:20px_20px]"></div>
          <div className="absolute top-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative max-w-3xl">
            <h2 className="text-4xl font-bold text-white mb-6">
              Why Choose Javaninza?
            </h2>
            <div className="space-y-4 text-green-50">
              <div className="flex items-start gap-3 group">
                <FiAward className="w-6 h-6 flex-shrink-0 mt-1 transform group-hover:scale-125 transition-transform" />
                <p>Expert team with years of industry experience and proven track record</p>
              </div>
              <div className="flex items-start gap-3 group">
                <FiAward className="w-6 h-6 flex-shrink-0 mt-1 transform group-hover:scale-125 transition-transform" />
                <p>Commitment to clean, maintainable code and best practices</p>
              </div>
              <div className="flex items-start gap-3 group">
                <FiAward className="w-6 h-6 flex-shrink-0 mt-1 transform group-hover:scale-125 transition-transform" />
                <p>Agile methodology ensuring transparency and flexibility</p>
              </div>
              <div className="flex items-start gap-3 group">
                <FiAward className="w-6 h-6 flex-shrink-0 mt-1 transform group-hover:scale-125 transition-transform" />
                <p>Ongoing support and maintenance for long-term success</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
