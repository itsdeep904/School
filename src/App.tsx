import { useState, useEffect } from 'react';
import { Moon, Sun, GraduationCap, BookOpen, Users, Award, Building, Phone, Mail, MapPin, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const sliderImages = [
    { url: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Modern Classrooms' },
    { url: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Library & Learning Resources' },
    { url: 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Sports Facilities' },
    { url: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Laboratory & Science Education' },
    { url: 'https://images.pexels.com/photos/5212338/pexels-photo-5212338.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Campus Grounds' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [sliderImages.length]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">

        <nav className="fixed w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm z-50 shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <GraduationCap className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                <span className="font-bold text-xl">SMJM Schools</span>
              </div>

              <div className="hidden md:flex items-center space-x-8">
                <a href="#home" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</a>
                <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</a>
                <a href="#gallery" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Gallery</a>
                <a href="#academics" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Academics</a>
                <a href="#facilities" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Facilities</a>
                <a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</a>
                <button
                  onClick={toggleDarkMode}
                  className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </button>
              </div>

              <div className="md:hidden flex items-center space-x-2">
                <button
                  onClick={toggleDarkMode}
                  className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800"
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </button>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2"
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800">
              <div className="px-4 py-4 space-y-3">
                <a href="#home" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Home</a>
                <a href="#about" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>About</a>
                <a href="#gallery" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Gallery</a>
                <a href="#academics" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Academics</a>
                <a href="#facilities" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Facilities</a>
                <a href="#contact" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              </div>
            </div>
          )}
        </nav>

        <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent leading-tight">
                Shri Mahavir Jain Model School
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-4">
                Excellence in Education, Excellence in Life
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                Phagwara, Punjab
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#contact" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl">
                  Enroll Now
                </a>
                <a href="#about" className="px-8 py-3 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl">
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">School Gallery</h2>
              <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
            </div>

            <div className="relative w-full max-w-4xl mx-auto">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-gray-200 dark:bg-gray-800" style={{ paddingBottom: '66.66%' }}>
                <img
                  src={sliderImages[currentSlide].url}
                  alt={sliderImages[currentSlide].title}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end">
                  <div className="w-full p-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-white">{sliderImages[currentSlide].title}</h3>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length)}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-16 md:-translate-x-20 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-all hover:scale-110 z-10"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % sliderImages.length)}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-16 md:translate-x-20 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-all hover:scale-110 z-10"
                aria-label="Next slide"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              <div className="flex justify-center gap-2 mt-8">
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-3 rounded-full transition-all ${
                      index === currentSlide
                        ? 'bg-blue-600 w-8'
                        : 'bg-gray-400 dark:bg-gray-600 w-3 hover:bg-blue-400'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">About Our School</h2>
              <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Shri Mahavir Jain Model School, located in the heart of Phagwara, Punjab, has been a beacon of quality education for years. We are committed to nurturing young minds and shaping future leaders through a holistic approach to education.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Our institution emphasizes not just academic excellence but also the development of character, values, and life skills. We believe in creating an environment where every student can discover their potential and excel in their chosen path.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  With state-of-the-art facilities, experienced faculty, and a curriculum designed to meet global standards, we prepare students to face the challenges of tomorrow with confidence and competence.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-8 rounded-2xl text-white text-center transform hover:scale-105 transition-transform">
                  <div className="text-4xl font-bold mb-2">1000+</div>
                  <div className="text-sm">Students</div>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-8 rounded-2xl text-white text-center transform hover:scale-105 transition-transform">
                  <div className="text-4xl font-bold mb-2">50+</div>
                  <div className="text-sm">Expert Teachers</div>
                </div>
                <div className="bg-gradient-to-br from-orange-500 to-red-500 p-8 rounded-2xl text-white text-center transform hover:scale-105 transition-transform">
                  <div className="text-4xl font-bold mb-2">100%</div>
                  <div className="text-sm">Success Rate</div>
                </div>
                <div className="bg-gradient-to-br from-pink-500 to-rose-500 p-8 rounded-2xl text-white text-center transform hover:scale-105 transition-transform">
                  <div className="text-4xl font-bold mb-2">20+</div>
                  <div className="text-sm">Years Legacy</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="academics" className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Academic Excellence</h2>
              <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
              <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
                Our comprehensive curriculum is designed to foster intellectual growth, critical thinking, and creativity in every student.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-6">
                  <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Strong Foundation</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  CBSE curriculum with emphasis on conceptual understanding and practical application of knowledge across all subjects.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-6">
                  <Users className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Individual Attention</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Small class sizes ensure personalized attention and mentorship for every student's unique learning needs.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mb-6">
                  <Award className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Beyond Textbooks</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Co-curricular activities, sports, arts, and cultural programs to develop well-rounded personalities.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="facilities" className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">World-Class Facilities</h2>
              <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Building, title: 'Modern Infrastructure', desc: 'Spacious classrooms with smart boards and digital learning tools' },
                { icon: BookOpen, title: 'Rich Library', desc: 'Extensive collection of books, journals, and digital resources' },
                { icon: Users, title: 'Sports Complex', desc: 'Indoor and outdoor sports facilities for physical development' },
                { icon: Award, title: 'Science Labs', desc: 'Well-equipped laboratories for hands-on scientific learning' }
              ].map((facility, index) => (
                <div key={index} className="text-center group">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                    <facility.icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{facility.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{facility.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-blue-800 dark:to-cyan-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
              <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
              <p className="text-lg text-blue-100 max-w-3xl mx-auto">
                We'd love to hear from you. Reach out to us for admissions, inquiries, or to schedule a campus visit.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-colors">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Location</h3>
                <p className="text-blue-100">Phagwara, Punjab, India</p>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-colors">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Phone</h3>
                <p className="text-blue-100">+91 XXX XXX XXXX</p>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-colors">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Email</h3>
                <p className="text-blue-100">info@smjmschool.edu</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-gray-900 dark:bg-black text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <GraduationCap className="h-8 w-8 text-blue-400" />
                  <span className="font-bold text-xl">SMJM School</span>
                </div>
                <p className="text-gray-400">
                  Shaping minds, building futures. Excellence in education since inception.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li><a href="#home" className="text-gray-400 hover:text-blue-400 transition-colors">Home</a></li>
                  <li><a href="#about" className="text-gray-400 hover:text-blue-400 transition-colors">About</a></li>
                  <li><a href="#gallery" className="text-gray-400 hover:text-blue-400 transition-colors">Gallery</a></li>
                  <li><a href="#academics" className="text-gray-400 hover:text-blue-400 transition-colors">Academics</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-4">Connect With Us</h4>
                <p className="text-gray-400 mb-2">Follow us on social media for updates and announcements.</p>
                <div className="flex space-x-4">
                  <button className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
                    <span className="sr-only">Facebook</span>
                    <span className="text-sm">f</span>
                  </button>
                  <button className="w-10 h-10 bg-gray-800 hover:bg-blue-400 rounded-full flex items-center justify-center transition-colors">
                    <span className="sr-only">Twitter</span>
                    <span className="text-sm">𝕏</span>
                  </button>
                  <button className="w-10 h-10 bg-gray-800 hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors">
                    <span className="sr-only">Instagram</span>
                    <span className="text-sm">📷</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
              <p>&copy; 2024 Shri Mahavir Jain Model School, Phagwara. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
