import { useState } from 'react';
import { Check, Sparkles, Users, Zap, Shield, Headphones, Database, Code, BookOpen, Award, TrendingUp, Lock } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for small departments or pilot programs',
    monthlyPrice: 499,
    yearlyPrice: 4990,
    icon: Users,
    color: 'from-blue-500 to-cyan-500',
    features: [
      { text: 'Up to 100 students', icon: Users },
      { text: 'Basic LMS features', icon: BookOpen },
      { text: 'Code Sandbox access', icon: Code },
      { text: 'Virtual Labs (5 labs)', icon: Zap },
      { text: 'Email support (24h response)', icon: Headphones },
      { text: 'Basic analytics dashboard', icon: TrendingUp },
      { text: '1 GB cloud storage', icon: Database },
      { text: 'Mobile app access', icon: Sparkles },
      { text: 'Assignment management', icon: Award },
      { text: 'Student progress tracking', icon: TrendingUp },
      { text: 'Basic reporting tools', icon: TrendingUp },
      { text: 'SSL security', icon: Lock }
    ],
    buttonText: 'Start Free Trial',
    highlighted: false
  },
  {
    name: 'Institutional',
    description: 'Comprehensive solution for colleges and universities',
    monthlyPrice: 1999,
    yearlyPrice: 19990,
    icon: Award,
    color: 'from-amber-500 to-orange-500',
    features: [
      { text: 'Up to 1000 students', icon: Users },
      { text: 'Full LMS suite with AI tools', icon: BookOpen },
      { text: 'All developer tools & IDEs', icon: Code },
      { text: 'Virtual Labs (unlimited)', icon: Zap },
      { text: 'NBA Accreditation Portal', icon: Award },
      { text: 'Plagiarism & AI Detector', icon: Shield },
      { text: 'Priority support (4h response)', icon: Headphones },
      { text: 'Advanced analytics & insights', icon: TrendingUp },
      { text: '10 GB cloud storage', icon: Database },
      { text: 'Custom integrations (API)', icon: Code },
      { text: 'Video conferencing tools', icon: Sparkles },
      { text: 'Automated grading system', icon: Award },
      { text: 'Multi-language support', icon: BookOpen },
      { text: 'Department management', icon: Users },
      { text: 'Exam proctoring tools', icon: Shield },
      { text: 'Certificate generation', icon: Award }
    ],
    buttonText: 'Get Started Now',
    highlighted: true
  },
  {
    name: 'Enterprise',
    description: 'Scalable solution for large institutions',
    monthlyPrice: null,
    yearlyPrice: null,
    icon: Sparkles,
    color: 'from-purple-500 to-pink-500',
    features: [
      { text: 'Unlimited students', icon: Users },
      { text: 'Full platform access', icon: Sparkles },
      { text: 'All tools & features', icon: Code },
      { text: 'Dedicated account manager', icon: Headphones },
      { text: '24/7 premium support (1h response)', icon: Headphones },
      { text: 'Custom development & features', icon: Code },
      { text: 'White-label options', icon: Sparkles },
      { text: 'Unlimited cloud storage', icon: Database },
      { text: '99.9% SLA guarantee', icon: Shield },
      { text: 'On-premise deployment option', icon: Lock },
      { text: 'Advanced security & compliance', icon: Shield },
      { text: 'Custom branding & themes', icon: Sparkles },
      { text: 'Multi-campus management', icon: Users },
      { text: 'Data migration assistance', icon: Database },
      { text: 'Training & onboarding', icon: BookOpen },
      { text: 'Dedicated infrastructure', icon: Zap }
    ],
    buttonText: 'Contact Sales',
    highlighted: false
  }
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            Flexible Pricing Options
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Pricing Plans That Scale With Your Institution
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan for your educational institution. All plans include core features with flexible scaling options and 24/7 support.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-lg font-semibold transition-colors duration-300 ${!isYearly ? 'text-gray-900' : 'text-gray-500'}`}>
            Monthly
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className={`relative w-14 h-7 rounded-full transition-all duration-300 flex items-center ${
              isYearly ? 'bg-gradient-to-r from-[#1a2e44] to-[#2a4a64]' : 'bg-gray-300'
            }`}
            aria-label="Toggle between monthly and yearly pricing"
          >
            <span
              className={`absolute w-5 h-5 bg-white rounded-full shadow-lg transition-all duration-300 ease-in-out ${
                isYearly ? 'translate-x-8' : 'translate-x-1'
              }`}
            />
          </button>
          <div className="flex items-center gap-3">
            <span className={`text-lg font-semibold transition-colors duration-300 ${isYearly ? 'text-gray-900' : 'text-gray-500'}`}>
              Yearly
            </span>
            {isYearly && (
              <span className="inline-flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold animate-fade-in">
                <Sparkles className="w-4 h-4" />
                Save 16%
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan, index) => (
            <div key={index} className={plan.highlighted ? 'pt-8' : ''}>
              {/* Recommended Badge - Outside the card */}
              {plan.highlighted && (
                <div className="flex justify-center mb-4">
                  <span className="bg-gradient-to-r from-[#1a2e44] to-[#2a4a64] text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg inline-flex items-center gap-2 whitespace-nowrap">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}
              
              <div
                className={`group relative bg-white rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 ${
                  plan.highlighted
                    ? 'border-2 border-[#1a2e44] shadow-2xl scale-105 md:scale-110'
                    : 'border border-gray-200 shadow-xl hover:shadow-2xl'
                }`}
              >
                {/* Gradient overlay */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <plan.icon className="w-8 h-8 text-white" />
              </div>

              {/* Plan Header */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-600">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-8">
                {plan.monthlyPrice ? (
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-bold text-gray-900">
                        ₹{isYearly ? plan.yearlyPrice?.toLocaleString('en-IN') : plan.monthlyPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-gray-500 text-base font-medium">
                        {isYearly ? '/year' : '/month'}
                      </span>
                    </div>
                    {isYearly && (
                      <p className="text-sm text-green-600 font-semibold mt-2">
                        Save ₹{((plan.monthlyPrice * 12) - plan.yearlyPrice).toLocaleString('en-IN')} annually
                      </p>
                    )}
                  </div>
                ) : (
                  <div>
                    <span className="text-5xl font-bold text-gray-900">Custom</span>
                    <p className="text-sm text-gray-600 mt-2">Tailored to your needs</p>
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="mb-8">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Everything included:</p>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                      <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${plan.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Check className="w-3 h-3 text-white stroke-[3]" />
                      </div>
                      <span className="flex-1">{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-4 px-6 rounded-xl font-bold text-base transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-[#1a2e44] to-[#2a4a64] text-white hover:from-[#243a52] hover:to-[#3a5a74]'
                    : 'bg-gradient-to-r from-gray-800 to-gray-900 text-white hover:from-gray-900 hover:to-black'
                }`}
              >
                {plan.buttonText}
              </button>

              {plan.monthlyPrice && (
                <p className="text-center text-xs text-gray-500 mt-4">
                  14-day free trial • No credit card required
                </p>
              )}
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-20 text-center">
          <p className="text-sm text-gray-500 mb-6">Trusted by 500+ educational institutions worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span className="text-sm font-medium">SSL Secured</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              <span className="text-sm font-medium">ISO Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Headphones className="w-5 h-5" />
              <span className="text-sm font-medium">24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5" />
              <span className="text-sm font-medium">GDPR Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
