import { Plus, Minus, HelpCircle } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'Is there a fee for your services?',
    answer: 'No! Our services are completely free to you. We\'re compensated directly by our travel partners, which means you get expert advice, personalized planning, and 24/7 support at no additional cost. You\'ll actually save money while getting better service.',
  },
  {
    question: 'What if I need to cancel or change my booking?',
    answer: 'We offer flexible cancellation up to 48 hours before departure with no penalties. Our team handles all the paperwork and negotiations with suppliers on your behalf. We also strongly recommend travel insurance, which we can help you secure, to protect against unexpected circumstances.',
  },
  {
    question: 'How do I know I can trust your agency?',
    answer: 'We\'re certified members of IATA and CLIA, bringing together experienced travel professionals dedicated to exceptional service. All payments are processed securely, and you\'re protected by industry-standard consumer protection policies. Our commitment is to build lasting relationships through personalized service and expert guidance.',
  },
  {
    question: 'What makes your agency different from booking websites?',
    answer: 'Unlike booking websites, you get a dedicated travel advisor who knows you and your preferences. We handle issues immediately if something goes wrong (flight delays, room problems, etc.), we provide insider knowledge about destinations, and we offer exclusive perks you can\'t get anywhere else. Plus, our 24/7 support means you\'re never alone.',
  },
  {
    question: 'Do you only book cruises?',
    answer: 'No! While we specialize in cruises, we handle all types of travel including flights, hotels, all-inclusive resorts, tours, car rentals, and completely custom itineraries. Whether you want a relaxing beach vacation, an adventure expedition, or a cultural immersion experience, we\'ve got you covered.',
  },
  {
    question: 'How far in advance should I book?',
    answer: 'For the best selection and pricing, we recommend booking 6-12 months in advance, especially for popular destinations and peak travel seasons. However, we also specialize in last-minute deals and can often find amazing opportunities with just a few weeks notice.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, debit cards, bank transfers, and offer flexible payment plans for bookings over $1,000. You can spread your payments over several months leading up to your trip, making it easier to budget for your dream vacation.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-32 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-200/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-200/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider mb-6">
            <HelpCircle className="h-4 w-4" />
            Common Questions
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-4">
            Everything You Need to Know
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Get answers to the most frequently asked questions about booking with us
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg border-2 border-slate-100 overflow-hidden transition-all duration-300 hover:border-cyan-300"
            >
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <h3 className="text-xl font-black text-slate-900 pr-8">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-full flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus className="h-5 w-5 text-white" />
                  ) : (
                    <Plus className="h-5 w-5 text-white" />
                  )}
                </div>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? 'max-h-96 opacity-100'
                    : 'max-h-0 opacity-0'
                } overflow-hidden`}
              >
                <div className="px-8 pb-6">
                  <div className="pt-2 border-t border-slate-200">
                    <p className="text-slate-600 leading-relaxed text-lg mt-4">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-600 text-lg mb-6">
            Still have questions? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-10 py-4 rounded-full hover:from-cyan-700 hover:to-blue-700 transition-all font-bold text-lg shadow-xl hover:scale-105 active:scale-95"
            >
              Contact Us
            </a>
            <a
              href="tel:+18018853148"
              className="md:hidden bg-white text-slate-700 border-2 border-slate-300 px-10 py-4 rounded-full hover:bg-slate-50 transition-all font-bold text-lg hover:scale-105 active:scale-95"
            >
              Call: 801-885-3148
            </a>
            <a
              href="mailto:info@cruiseandcoasttravel.com"
              className="hidden md:inline-block bg-white text-slate-700 border-2 border-slate-300 px-10 py-4 rounded-full hover:bg-slate-50 transition-all font-bold text-lg hover:scale-105 active:scale-95"
            >
              Email: info@cruiseandcoasttravel.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
