import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Users, Award, MessageSquare, Star, ArrowRight, Play, TrendingUp } from 'lucide-react'

const HomePage = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'E-Learning Courses',
      description: 'Akses ratusan course berkualitas dari mentor berpengalaman',
      color: 'bg-blue-500'
    },
    {
      icon: Users,
      title: 'Bootcamp Intensif',
      description: 'Program pelatihan intensif untuk meningkatkan skill secara maksimal',
      color: 'bg-green-500'
    },
    {
      icon: Award,
      title: 'Mentoring 1-on-1',
      description: 'Bimbingan personal dari mentor expert di bidangnya',
      color: 'bg-purple-500'
    },
    {
      icon: MessageSquare,
      title: 'Community Forum',
      description: 'Diskusi dan networking dengan sesama learner',
      color: 'bg-orange-500'
    }
  ]

  const stats = [
    { number: '10,000+', label: 'Students' },
    { number: '500+', label: 'Courses' },
    { number: '100+', label: 'Mentors' },
    { number: '50+', label: 'Bootcamps' }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Frontend Developer',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b7b4?w=64&h=64&fit=crop&crop=face',
      content: 'Platform yang luar biasa! Berkat mentoring di MySkill, saya berhasil mendapat pekerjaan impian sebagai Frontend Developer.',
      rating: 5
    },
    {
      name: 'Ahmad Rahman',
      role: 'Data Scientist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face',
      content: 'Bootcamp Data Science di sini benar-benar comprehensive. Materinya up-to-date dan mentornya sangat supportive.',
      rating: 5
    },
    {
      name: 'Maria Santos',
      role: 'UX Designer',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face',
      content: 'Komunitas di MySkill sangat aktif dan helpful. Banyak insight baru yang saya dapatkan dari diskusi di forum.',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="container py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Upgrade Skill,
                <span className="text-primary-200"> Upgrade Career</span>
              </h1>
              <p className="text-xl mb-8 text-primary-100">
                Platform pembelajaran terlengkap dengan e-learning, bootcamp, dan mentoring 
                dari praktisi terbaik Indonesia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/courses"
                  className="btn bg-white text-primary-600 hover:bg-primary-50 px-8 py-3 text-lg font-semibold"
                >
                  Mulai Belajar
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <button className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 text-lg font-semibold">
                  <Play className="w-5 h-5 mr-2" />
                  Tonton Demo
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4 text-center">
                  {stats.map((stat, index) => (
                    <div key={index} className="p-4">
                      <div className="text-3xl font-bold text-white">{stat.number}</div>
                      <div className="text-primary-200">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary-400 rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary-300 rounded-full opacity-20"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Kenapa Memilih MySkill?
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Kami menyediakan berbagai fitur pembelajaran yang dirancang untuk memaksimalkan 
              potensi dan karir Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="py-20">
        <div className="container">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                Course Populer
              </h2>
              <p className="text-xl text-secondary-600">
                Course paling diminati oleh para profesional
              </p>
            </div>
            <Link
              to="/courses"
              className="btn btn-outline hidden md:flex"
            >
              Lihat Semua
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src={`https://images.unsplash.com/photo-158${index + 1}447177-9a5a1fdf7ac5?w=400&h=200&fit=crop`}
                  alt="Course"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-primary-100 text-primary-600 px-2 py-1 rounded text-sm font-medium">
                      Programming
                    </span>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm text-secondary-600 ml-1">4.8</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                    Complete React Development Course
                  </h3>
                  <p className="text-secondary-600 mb-4">
                    Belajar React dari dasar hingga advanced dengan project real-world
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary-600">
                      Rp 299.000
                    </span>
                    <Link
                      to="/courses/1"
                      className="btn btn-primary text-sm"
                    >
                      Lihat Detail
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link
              to="/courses"
              className="btn btn-outline"
            >
              Lihat Semua Course
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Kata Mereka
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Testimoni dari ribuan student yang telah berkembang bersama MySkill
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-6"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-secondary-700 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-secondary-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-secondary-600">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <TrendingUp className="w-16 h-16 mx-auto mb-6 text-primary-200" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Siap Tingkatkan Karir Anda?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Bergabunglah dengan ribuan profesional yang telah mengembangkan karir 
              mereka bersama MySkill
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/auth/register"
                className="btn bg-white text-primary-600 hover:bg-primary-50 px-8 py-3 text-lg font-semibold"
              >
                Daftar Sekarang
              </Link>
              <Link
                to="/courses"
                className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 text-lg font-semibold"
              >
                Jelajahi Course
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage