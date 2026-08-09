import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send } from 'lucide-react';

export function Contact() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-[#F5F3EE] min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2B2D26] mb-4 uppercase tracking-wider" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
            Let's Work Together
          </h2>
          <p className="text-[#475467] text-lg max-w-2xl mx-auto font-light">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Contact Info (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            <div className="rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-8 lg:p-10 shadow-xl shadow-[#54584A]/5 space-y-8 h-full">
              <h3 className="text-2xl font-bold text-[#2B2D26]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {[
                  { icon: Mail, label: 'Email', value: 'sarvesh@example.com' },
                  { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
                  { icon: MapPin, label: 'Location', value: 'San Francisco, CA' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-5 group">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white/60 border border-white/50 text-[#54584A] shadow-sm group-hover:scale-110 group-hover:bg-[#54584A] group-hover:text-white transition-all duration-300">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-[#475467] font-medium uppercase tracking-wider">{item.label}</p>
                      <p className="text-[#2B2D26] font-semibold text-lg">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-[#54584A]/10">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#475467] mb-6">Connect with me</h4>
                <div className="flex gap-4">
                  {[Github, Linkedin, Twitter].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-12 h-12 rounded-full flex items-center justify-center bg-white border border-white/50 text-[#54584A] shadow-sm hover:scale-110 hover:bg-[#54584A] hover:text-white transition-all duration-300"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl p-8 lg:p-10 shadow-xl shadow-[#54584A]/5">
              <h3 className="text-2xl font-bold text-[#2B2D26] mb-8" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                Send a Message
              </h3>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-[#475467] uppercase tracking-wider">Name</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#54584A]/20 focus:bg-white text-[#2B2D26] transition-all shadow-sm placeholder:text-black/30"
                    placeholder="Your name"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-[#475467] uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    className="w-full px-5 py-4 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#54584A]/20 focus:bg-white text-[#2B2D26] transition-all shadow-sm placeholder:text-black/30"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-[#475467] uppercase tracking-wider">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-5 py-4 bg-white/50 border border-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#54584A]/20 focus:bg-white text-[#2B2D26] transition-all shadow-sm resize-none placeholder:text-black/30"
                    placeholder="Tell me about your project..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="group w-full py-4 rounded-xl text-white font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-3 transition-all duration-300 bg-[#54584A] shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:bg-[#43463b]"
                >
                  Send Message
                  <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
