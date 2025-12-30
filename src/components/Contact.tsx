import { Send } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([formData]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full -translate-y-1/2 -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full translate-y-1/2 translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
              Begin Your Next Great Adventure
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Fill out the form below and our travel experts will contact you to create unforgettable memories
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-10 rounded-3xl shadow-2xl border border-slate-600 hover:border-cyan-400 transition-colors">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-black text-white mb-3 uppercase tracking-wide">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-5 py-3.5 bg-slate-700/50 border-2 border-slate-600 rounded-2xl focus:border-cyan-400 focus:outline-none transition-all text-white placeholder-slate-400 font-medium"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-black text-white mb-3 uppercase tracking-wide">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-5 py-3.5 bg-slate-700/50 border-2 border-slate-600 rounded-2xl focus:border-cyan-400 focus:outline-none transition-all text-white placeholder-slate-400 font-medium"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-black text-white mb-3 uppercase tracking-wide">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="w-full px-5 py-3.5 bg-slate-700/50 border-2 border-slate-600 rounded-2xl focus:border-cyan-400 focus:outline-none transition-all text-white placeholder-slate-400 font-medium"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-black text-white mb-3 uppercase tracking-wide">
                  Dream Trip Details
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="w-full px-5 py-3.5 bg-slate-700/50 border-2 border-slate-600 rounded-2xl focus:border-cyan-400 focus:outline-none transition-all text-white placeholder-slate-400 font-medium resize-none"
                  placeholder="Tell us about your perfect vacation..."
                ></textarea>
              </div>

              {submitStatus === 'success' && (
                <div className="bg-green-500/20 border border-green-500 text-green-100 px-5 py-3.5 rounded-2xl">
                  Thank you! We'll contact you soon to plan your dream vacation.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-500/20 border border-red-500 text-red-100 px-5 py-3.5 rounded-2xl">
                  Something went wrong. Please try again or contact us directly.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-4 rounded-2xl hover:from-cyan-700 hover:to-blue-700 transition-all font-black text-lg flex items-center justify-center gap-2 group shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? 'Submitting...' : 'Request Contact'}
                <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
