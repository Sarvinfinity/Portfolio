import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="min-h-screen py-20" style={{ backgroundColor: '#E2E8C0' }}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl mb-12" style={{ color: '#4B5043' }}>
          Contact
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl mb-4" style={{ color: '#E2E8C0' }}>
                Get In Touch
              </h3>
              <p className="text-gray-600 mb-6">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#4B5043' }}>
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-gray-700">sarvesh@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E2E8C0' }}>
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-gray-700">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#4B5043' }}>
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-gray-700">San Francisco, CA</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <h4 className="text-lg mb-4 text-gray-700">Follow Me</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  style={{ backgroundColor: '#4B5043' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#a8c28f'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4B5043'}
                >
                  <Github className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  style={{ backgroundColor: '#E2E8C0' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f5b9a7'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#E2E8C0'}
                >
                  <Linkedin className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  style={{ backgroundColor: '#4B5043' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#a8c28f'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4B5043'}
                >
                  <Twitter className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl mb-6" style={{ color: '#4B5043' }}>
              Send a Message
            </h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm mb-2 text-gray-700">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#4B5043]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-700">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#4B5043]"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-700">Message</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#4B5043]"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg text-white transition-colors"
                style={{ backgroundColor: '#E2E8C0' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f5b9a7'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#E2E8C0'}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
