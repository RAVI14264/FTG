import { motion } from "motion/react";
import { 
  MapPin, Phone, Mail, Clock, MessageSquare, Send, 
  Instagram, Facebook, Twitter, Youtube, ArrowUpRight
} from "lucide-react";
import { GYM_DETAILS, NAV_LINKS } from "../constants";
import { SectionTitle } from "./SectionTitle";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <SectionTitle 
              title="Let's Get in Touch" 
              subtitle="Contact Us" 
              align="left"
              className="mb-8"
            />
            <p className="text-slate-500 mb-10 max-w-md font-medium">
              Have questions about our programs or memberships? Reach out and our team 
              will get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all duration-300 text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                   <h4 className="text-lg font-bold mb-1 text-slate-800">Our Location</h4>
                   <p className="text-sm text-slate-500 leading-relaxed max-w-xs font-medium">{GYM_DETAILS.location}</p>
                   <a 
                      href={GYM_DETAILS.mapsLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary text-xs font-bold uppercase tracking-widest mt-2 inline-flex items-center gap-1 hover:underline underline-offset-4"
                   >
                     Get Directions <ArrowUpRight size={14} />
                   </a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all duration-300 text-primary">
                  <Phone size={24} />
                </div>
                <div>
                   <h4 className="text-lg font-bold mb-1 text-slate-800">Call Us</h4>
                   <p className="text-sm text-slate-500 font-medium">{GYM_DETAILS.phone}</p>
                   <p className="text-sm text-slate-500 font-medium">{GYM_DETAILS.whatsapp} (WhatsApp)</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all duration-300 text-primary">
                  <Clock size={24} />
                </div>
                <div>
                   <h4 className="text-lg font-bold mb-1 text-slate-800">Business Hours</h4>
                   <p className="text-sm text-slate-500 font-medium">{GYM_DETAILS.timings}</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-8 md:p-12 rounded-[3rem] border border-slate-100 shadow-xl relative"
          >
            <form className="space-y-6">
               <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                     <input 
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-slate-900 font-semibold"
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                     <input 
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-slate-900 font-semibold"
                     />
                  </div>
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                  <input 
                     type="tel" 
                     placeholder="+91 XXXXX XXXXX"
                     className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-slate-900 font-semibold"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Message</label>
                  <textarea 
                     rows={4}
                     placeholder="Tell us about your fitness goals..."
                     className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-slate-900 font-semibold resize-none"
                  />
               </div>
               
               <button className="btn-primary w-full py-4 flex items-center justify-center gap-2 group">
                  Send Inquiry <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
               </button>
            </form>
          </motion.div>
        </div>

        {/* Map Embed */}
        <div className="mt-24 rounded-[3rem] overflow-hidden border border-slate-100 shadow-lg h-[400px]">
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.07185011666!2d73.2307525!3d22.3131379!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc9f5c4000001%3A0x6b2e185c7f8fbcf4!2sFitness%20Track%20Gym!5e0!3m2!1sen!2sin!4v1715843200000!5m2!1sen!2sin" 
             width="100%" 
             height="100%" 
             style={{ border: 0 }} 
             allowFullScreen 
             loading="lazy" 
           />
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
             <a href="#home" className="flex items-center space-x-3 group mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center font-black text-xl italic text-white transition-transform group-hover:rotate-6">FTG</div>
                <span className="text-lg font-bold tracking-tighter uppercase text-slate-900">Fitness<span className="text-primary italic">Track</span></span>
             </a>
             <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
                Providing premium fitness solutions since 2010. Your transformation 
                journey starts here with world-class equipment and expert coaching.
             </p>
             <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm border border-slate-100"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm border border-slate-100"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm border border-slate-100"><Twitter size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm border border-slate-100"><Youtube size={18} /></a>
             </div>
          </div>

          <div>
             <h4 className="text-xs font-black mb-8 uppercase tracking-[0.2em] text-primary">Quick Links</h4>
             <ul className="space-y-4">
                {NAV_LINKS.slice(0, 5).map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-slate-500 hover:text-primary transition-colors flex items-center gap-2 font-bold text-sm">
                       <div className="w-1 h-1 rounded-full bg-primary/30" /> {link.name}
                    </a>
                  </li>
                ))}
             </ul>
          </div>

          <div>
             <h4 className="text-xs font-black mb-8 uppercase tracking-[0.2em] text-primary">Support</h4>
             <ul className="space-y-4">
                <li><a href="#" className="text-slate-500 hover:text-primary transition-colors font-bold text-sm">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-500 hover:text-primary transition-colors font-bold text-sm">Terms of Service</a></li>
                <li><a href="#" className="text-slate-500 hover:text-primary transition-colors font-bold text-sm">Membership Rules</a></li>
                <li><a href="#" className="text-slate-500 hover:text-primary transition-colors font-bold text-sm">Join Professional</a></li>
                <li><a href="#" className="text-slate-500 hover:text-primary transition-colors font-bold text-sm">FAQ Section</a></li>
             </ul>
          </div>

          <div>
             <h4 className="text-xs font-black mb-8 uppercase tracking-[0.2em] text-primary">Newsletter</h4>
             <p className="text-slate-500 text-sm mb-6 font-medium">Stay updated with latest fitness tips and offers.</p>
             <div className="relative">
                <input 
                   type="email" 
                   placeholder="Enter email..."
                   className="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-slate-900 text-sm font-semibold"
                />
                <button className="absolute right-2 top-2 bottom-2 bg-primary px-4 rounded-lg hover:bg-accent transition-all text-white shadow-md">
                  <Send size={16} />
                </button>
             </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
           <p className="text-slate-400 text-xs text-center md:text-left font-medium">
             © {new Date().getFullYear()} Fitness Track Gym. All Rights Reserved. 
             Designed with ❤️ in Vadodara.
           </p>
           <div className="flex gap-8 text-[10px] uppercase font-black tracking-widest text-slate-300">
              <a href="#" className="hover:text-primary transition-colors">Cookies</a>
              <a href="#" className="hover:text-primary transition-colors">Legals</a>
              <a href="#" className="hover:text-primary transition-colors">Security</a>
           </div>
        </div>
      </div>
    </footer>
  );
};
