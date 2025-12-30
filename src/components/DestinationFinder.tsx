import { useState } from 'react';
import { Compass, MapPin, DollarSign, Calendar, Users, Sparkles } from 'lucide-react';

type Question = {
  id: string;
  question: string;
  icon: any;
  options: { value: string; label: string; icon?: any }[];
};

const questions: Question[] = [
  {
    id: 'budget',
    question: 'What\'s your budget per person?',
    icon: DollarSign,
    options: [
      { value: 'budget', label: 'Under $1,000' },
      { value: 'moderate', label: '$1,000 - $2,500' },
      { value: 'luxury', label: '$2,500 - $5,000' },
      { value: 'ultra', label: '$5,000+' },
    ],
  },
  {
    id: 'travelers',
    question: 'How many travelers?',
    icon: Users,
    options: [
      { value: 'solo', label: 'Solo' },
      { value: 'couple', label: 'Couple' },
      { value: 'family', label: 'Family (3-5)' },
      { value: 'group', label: 'Group (6+)' },
    ],
  },
  {
    id: 'duration',
    question: 'How long is your trip?',
    icon: Calendar,
    options: [
      { value: 'weekend', label: '3-4 days' },
      { value: 'week', label: '5-7 days' },
      { value: 'extended', label: '8-14 days' },
      { value: 'long', label: '15+ days' },
    ],
  },
  {
    id: 'vibe',
    question: 'What\'s your travel vibe?',
    icon: Sparkles,
    options: [
      { value: 'relaxation', label: 'Relaxation & Beaches' },
      { value: 'adventure', label: 'Adventure & Activities' },
      { value: 'culture', label: 'Culture & History' },
      { value: 'luxury', label: 'Luxury & Pampering' },
    ],
  },
];

type VacationPackage = {
  name: string;
  description: string;
  image: string;
  features: string[];
  location: string;
};

const destinationPackages: Record<string, VacationPackage> = {
  cancunAllInclusive: {
    name: 'Cancun All-Inclusive Resort',
    location: 'Cancun, Mexico',
    description: 'Perfect for families and groups seeking endless fun in the sun. Enjoy pristine Caribbean beaches, unlimited dining, and non-stop entertainment without worrying about a single bill.',
    image: 'https://images.pexels.com/photos/1835712/pexels-photo-1835712.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Unlimited food & drinks', 'Kids clubs', 'Water sports', 'Nightly entertainment'],
  },
  caribbeanCruise: {
    name: 'Caribbean Family Cruise',
    location: 'Caribbean Islands',
    description: 'Sail to multiple tropical paradise islands while keeping the whole family entertained. Perfect balance of relaxation and adventure with activities for all ages.',
    image: 'https://hips.hearstapps.com/hbz.h-cdn.co/assets/16/26/3200x1600/landscape-1467228161-oceania-brightened-index.jpg?width=980&auto=webp&optimize=medium&io=1',
    features: ['Exciting Ports', 'Kids programs', 'All meals included', 'Pool & slides'],
  },
  maldivesLuxury: {
    name: 'Maldives Overwater Villas',
    location: 'Maldives',
    description: 'The ultimate romantic escape featuring private overwater bungalows, crystal-clear turquoise waters, and world-class service. Perfect for couples seeking paradise.',
    image: 'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Private villa', 'Butler service', 'Spa treatments', 'Gourmet dining'],
  },
  costaRicaAdventure: {
    name: 'Costa Rica Adventure Package',
    location: 'Costa Rica',
    description: 'Zip-line through rainforests, hike active volcanoes, surf Pacific waves, and spot exotic wildlife. Perfect for thrill-seekers and nature lovers.',
    image: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Zip-lining', 'Volcano tours', 'Wildlife spotting', 'White-water rafting'],
  },
  europeRiverCruise: {
    name: 'European River Cruise',
    location: 'Rhine & Danube Rivers',
    description: 'Glide through the heart of Europe visiting medieval castles, charming villages, and historic cities. Intimate ship experience with cultural immersion at every port.',
    image: 'https://images.pexels.com/photos/208315/pexels-photo-208315.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Historic cities', 'Wine tastings', 'Castle tours', 'Local cuisine'],
  },
  greeceIslands: {
    name: 'Greek Islands Explorer',
    location: 'Santorini & Mykonos, Greece',
    description: 'Experience stunning sunsets, ancient ruins, whitewashed villages, and crystal-clear Aegean waters. Perfect blend of culture, relaxation, and Mediterranean charm.',
    image: 'https://th.bing.com/th/id/R.edf101272f2a8c761a14a59385a7036f?rik=peLawcwE%2bS36Kg&riu=http%3a%2f%2fmedia2.popsugar-assets.com%2ffiles%2f2015%2f04%2f22%2f837%2fn%2f1922398%2fe37c1e7ee2d49e29_SantoriniLCqKlj.xxxlarge_2x%2fi%2fSantorini-Greece.jpg&ehk=RTTwokVEknkvq20B6ymRdhjCbJtIZ9wVp%2fHrNBL1Hn4%3d&risl=&pid=ImgRaw&r=0',
    features: ['Island hopping', 'Ancient ruins', 'Beach time', 'Greek cuisine'],
  },
  baliRetreat: {
    name: 'Bali Resort Retreat',
    location: 'Ubud & Seminyak, Bali',
    description: 'Discover lush rice terraces, ancient temples, pristine beaches, and world-class spas. Perfect for those seeking relaxation with a touch of culture and adventure.',
    image: 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Spa treatments', 'Temple visits', 'Beach clubs', 'Rice terrace tours'],
  },
  alaskanCruise: {
    name: 'Alaskan Wilderness Cruise',
    location: 'Alaska',
    description: 'Witness massive glaciers, spot whales and bears, and explore untamed wilderness. Perfect for nature enthusiasts and those seeking a unique cruise experience.',
    image: 'https://images.pexels.com/photos/753325/pexels-photo-753325.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Glacier viewing', 'Wildlife tours', 'Scenic ports', 'Nature excursions'],
  },
  dubaiLuxury: {
    name: 'Dubai Ultra-Luxury Experience',
    location: 'Dubai, UAE',
    description: 'Experience the pinnacle of luxury with 5-star hotels, private yacht tours, desert safaris, and world-class shopping. Where extravagance meets Arabian hospitality.',
    image: 'https://images.pexels.com/photos/1470502/pexels-photo-1470502.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['5-star hotels', 'Private yacht', 'Desert safari', 'Michelin dining'],
  },
  hawaiiIslandHopping: {
    name: 'Hawaii Island Hopping',
    location: 'Hawaiian Islands',
    description: 'Explore multiple Hawaiian islands from volcanic black sand beaches to lush rainforests. Surfing, snorkeling, hiking volcanoes, and traditional luaus await.',
    image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['4 islands', 'Volcano tours', 'Snorkeling', 'Luau experience'],
  },
  jamaicaAllInclusive: {
    name: 'Jamaica Beach Resort',
    location: 'Montego Bay, Jamaica',
    description: 'Laid-back Caribbean vibes with reggae music, jerk cuisine, and stunning beaches. All-inclusive luxury where every detail is handled for you.',
    image: 'https://wallpapers.com/images/hd/jamaica-beach-logo-flag-pz3cydfls4q8xplr.jpg',
    features: ['Private beach', 'Unlimited dining', 'Water sports', 'Spa access'],
  },
  patagoniaTrek: {
    name: 'Patagonia Adventure Trek',
    location: 'Patagonia, Chile & Argentina',
    description: 'Trek through dramatic mountains, see massive glaciers, and experience some of Earth\'s most breathtaking landscapes. For serious adventure seekers.',
    image: 'https://wallpaperaccess.com/full/4462813.jpg',
    features: ['Glacier trekking', 'Mountain hiking', 'Wildlife viewing', 'Camping'],
  },
  mediterraneanCruise: {
    name: 'Mediterranean Luxury Cruise',
    location: 'Western Mediterranean',
    description: 'Explore the French Riviera, Italian coast, and Spanish beaches aboard an intimate luxury vessel. Gourmet cuisine and personalized service throughout.',
    image: 'https://images.pexels.com/photos/2245436/pexels-photo-2245436.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['6 countries', 'Fine dining', 'Shore excursions', 'Small ship'],
  },
  tokyoKyoto: {
    name: 'Japan Cultural Journey',
    location: 'Tokyo & Kyoto, Japan',
    description: 'Immerse yourself in Japanese culture from ultra-modern Tokyo to ancient temples of Kyoto. Sushi, shrines, cherry blossoms, and bullet trains.',
    image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Temple visits', 'Traditional ryokan', 'Sushi experiences', 'Bullet trains'],
  },
  icelandAdventure: {
    name: 'Iceland Nature Adventure',
    location: 'Iceland',
    description: 'Witness the Northern Lights, soak in hot springs, explore ice caves, and see powerful waterfalls. A photographer\'s dream destination.',
    image: 'https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Northern Lights', 'Blue Lagoon', 'Ice caves', 'Waterfalls'],
  },
  moroccoDesert: {
    name: 'Morocco Desert & Medinas',
    location: 'Marrakech & Sahara, Morocco',
    description: 'Wander through ancient medinas, haggle in colorful souks, ride camels in the Sahara, and sleep under desert stars. Rich culture and exotic landscapes.',
    image: 'https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Desert camping', 'Medina tours', 'Camel rides', 'Riad stays'],
  },
};

export default function DestinationFinder() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [questions[currentStep].id]: value };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const getRecommendation = (): VacationPackage => {
    const { budget, travelers, duration, vibe } = answers;

    // ULTRA LUXURY BUDGET ($5,000+)
    if (budget === 'ultra') {
      if (vibe === 'luxury' && travelers === 'couple') {
        return destinationPackages.maldivesLuxury;
      }
      if (vibe === 'luxury') {
        return destinationPackages.dubaiLuxury;
      }
      if (vibe === 'culture' && (duration === 'extended' || duration === 'long')) {
        return destinationPackages.tokyoKyoto;
      }
      if (vibe === 'relaxation') {
        return destinationPackages.maldivesLuxury;
      }
      if (vibe === 'adventure') {
        return destinationPackages.patagoniaTrek;
      }
      return destinationPackages.mediterraneanCruise;
    }

    // LUXURY BUDGET ($2,500-$5,000)
    if (budget === 'luxury') {
      if (travelers === 'couple' && vibe === 'luxury') {
        return destinationPackages.mediterraneanCruise;
      }
      if (travelers === 'couple' && vibe === 'relaxation') {
        return destinationPackages.baliRetreat;
      }
      if (travelers === 'couple' && vibe === 'culture') {
        return destinationPackages.greeceIslands;
      }
      if (travelers === 'family') {
        return destinationPackages.hawaiiIslandHopping;
      }
      if (vibe === 'culture' && (duration === 'extended' || duration === 'long')) {
        return destinationPackages.europeRiverCruise;
      }
      if (vibe === 'adventure') {
        return destinationPackages.icelandAdventure;
      }
      return destinationPackages.greeceIslands;
    }

    // MODERATE BUDGET ($1,000-$2,500)
    if (budget === 'moderate') {
      if (travelers === 'family') {
        return destinationPackages.caribbeanCruise;
      }
      if (travelers === 'group') {
        return destinationPackages.cancunAllInclusive;
      }
      if (vibe === 'adventure') {
        if (duration === 'extended' || duration === 'long') {
          return destinationPackages.costaRicaAdventure;
        }
        return destinationPackages.hawaiiIslandHopping;
      }
      if (vibe === 'culture') {
        if (travelers === 'solo') {
          return destinationPackages.moroccoDesert;
        }
        return destinationPackages.greeceIslands;
      }
      if (vibe === 'relaxation') {
        if (travelers === 'couple') {
          return destinationPackages.baliRetreat;
        }
        return destinationPackages.jamaicaAllInclusive;
      }
      if (vibe === 'luxury') {
        return destinationPackages.baliRetreat;
      }
      return destinationPackages.jamaicaAllInclusive;
    }

    // BUDGET ($1,000 OR LESS)
    if (budget === 'budget') {
      if (travelers === 'family' || travelers === 'group') {
        return destinationPackages.cancunAllInclusive;
      }
      if (vibe === 'adventure') {
        return destinationPackages.costaRicaAdventure;
      }
      if (vibe === 'culture') {
        return destinationPackages.moroccoDesert;
      }
      if (vibe === 'relaxation') {
        return destinationPackages.jamaicaAllInclusive;
      }
      return destinationPackages.cancunAllInclusive;
    }

    // FALLBACK BASED ON VIBE
    if (vibe === 'adventure') {
      return destinationPackages.costaRicaAdventure;
    }
    if (vibe === 'culture') {
      return destinationPackages.greeceIslands;
    }
    if (vibe === 'luxury') {
      return destinationPackages.mediterraneanCruise;
    }

    // DEFAULT
    return destinationPackages.cancunAllInclusive;
  };

  const reset = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  if (showResults) {
    const recommendation = getRecommendation();
    return (
      <section className="py-32 bg-gradient-to-br from-cyan-50 via-white to-blue-50 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider mb-6">
                Your Perfect Match
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-4">
                We Recommend
              </h2>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-cyan-200">
              <div className="h-80 overflow-hidden">
                <img
                  src={recommendation.image}
                  alt={recommendation.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-12">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-5 w-5 text-cyan-600" />
                  <span className="text-lg font-bold text-cyan-600">{recommendation.location}</span>
                </div>
                <h3 className="text-4xl font-black text-slate-900 mb-4">
                  {recommendation.name}
                </h3>
                <p className="text-xl text-slate-600 mb-6 leading-relaxed">
                  {recommendation.description}
                </p>

                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 mb-8">
                  <h4 className="text-lg font-bold text-slate-900 mb-4">What's Included:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {recommendation.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600"></div>
                        <span className="text-slate-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#contact"
                    className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-8 py-4 rounded-xl hover:from-cyan-700 hover:to-blue-700 transition-all font-bold text-lg text-center shadow-xl hover:scale-105 active:scale-95"
                  >
                    Get Your Free Quote
                  </a>
                  <button
                    onClick={reset}
                    className="flex-1 bg-slate-100 text-slate-700 px-8 py-4 rounded-xl hover:bg-slate-200 transition-all font-bold text-lg"
                  >
                    Take Quiz Again
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const currentQuestion = questions[currentStep];
  const Icon = currentQuestion.icon;

  return (
    <section className="py-32 bg-gradient-to-br from-cyan-50 via-white to-blue-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider mb-6">
              Find Your Perfect Destination
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-4">
              Not Sure Where to Go?
            </h2>
            <p className="text-xl text-slate-600">
              Answer a few quick questions and we'll match you with your dream destination
            </p>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-2xl border-2 border-slate-100">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                  Question {currentStep + 1} of {questions.length}
                </span>
                <span className="text-sm font-bold text-cyan-600">
                  {Math.round(((currentStep + 1) / questions.length) * 100)}% Complete
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="mb-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl flex items-center justify-center">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-black text-slate-900">
                  {currentQuestion.question}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className="group p-6 bg-slate-50 hover:bg-gradient-to-br hover:from-cyan-50 hover:to-blue-50 border-2 border-slate-200 hover:border-cyan-400 rounded-2xl transition-all font-bold text-lg text-slate-700 hover:text-cyan-700 hover:scale-105 active:scale-95 text-left"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="text-slate-500 hover:text-slate-700 font-bold transition-colors"
              >
                ← Back
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
