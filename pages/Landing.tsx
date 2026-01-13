import React, { useState } from 'react';
import { Language, Translation } from '../types';
import {
  Wallet,
  Globe,
  ArrowRight,
  Star,
  Link as LinkIcon,
  BarChart,
  BrainCircuit,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { Link } from 'wouter';
import LoginModal from '../components/LoginModal';

interface LandingProps {
  lang: Language;
  t: Translation;
  setLang: (lang: Language) => void;
  onLoginSuccess: (userData: any) => void;
}

const Landing: React.FC<LandingProps> = ({ lang, t, setLang, onLoginSuccess }) => {
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);

  const handleLoginSuccess = (userData: any) => {
    setLoginModalOpen(false);
    onLoginSuccess(userData);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 overflow-hidden selection:bg-teal-300/20">
      <div className="absolute top-0 left-0 w-full h-full bg-grid-gray-700/[0.2] [mask-image:linear-gradient(to_bottom,white_10%,transparent_100%)]"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] bg-gradient-to-br from-teal-500/10 via-blue-500/10 to-purple-500/20 rounded-full blur-3xl -z-10 animate-pulse"></div>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        t={t}
      />

      {/* --- Navigation --- */}
      <nav className="fixed w-full top-0 z-50 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="max-w-7xl mx-auto px-6 h-24 flex justify-between items-center">
          <Link href="/">
            <a className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-teal-400 to-blue-500 rounded-lg text-white">
                <Wallet />
              </div>
              <span className="text-2xl font-black text-white">AdaptiveFi</span>
            </a>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-300">
            <a href="#features" className="hover:text-white transition-colors">
              {t.landing.footerFeatures}
            </a>
            <a href="#why" className="hover:text-white transition-colors">
              {t.landing.footerWhy}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="font-bold flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <Globe className="w-5 h-5" />
            </button>
            <button
              onClick={() => setLoginModalOpen(true)}
              className="font-bold text-gray-300 px-6 py-2 rounded-full hover:bg-white/10 transition-colors hidden md:block"
            >
              {t.login.loginButtonNav}
            </button>
            <Link href="/register">
              <a className="bg-gradient-to-br from-teal-400 to-blue-500 text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-blue-500/20 active:scale-95 transition-all text-sm">
                {t.register.registerButtonNav}
              </a>
            </Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* --- Hero Section --- */}
        <section className="pt-48 pb-20 px-6 text-center max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-700">
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 leading-tight">
            {t.landing.heroTitle}
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {t.landing.heroSubtitle}
          </p>
          <button
            onClick={() => setLoginModalOpen(true)}
            className="bg-gradient-to-br from-teal-400 to-blue-500 text-white px-8 md:px-10 py-4 rounded-2xl font-black text-lg md:text-xl hover:shadow-2xl hover:shadow-teal-500/20 transition-all flex items-center gap-3 mx-auto w-fit"
          >
            {t.common.getStarted} <ArrowRight className={lang === 'ar' ? 'rotate-180' : ''} />
          </button>
        </section>

        {/* --- Mock UI Section --- */}
        <section className="px-6 pb-20 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          <div className="max-w-6xl mx-auto p-2 rounded-[2rem] bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/20">
            <div className="bg-gray-800/50 p-8 rounded-2xl">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-1 p-6 rounded-xl bg-black/20">
                  <h3 className="text-sm font-bold text-gray-400 mb-2">
                    {t.dashboard.stabilityScore}
                  </h3>
                  <div className="text-5xl font-black text-white">84%</div>
                  <div className="w-full bg-gray-700 rounded-full h-2.5 mt-4">
                    <div
                      className="bg-gradient-to-r from-teal-400 to-emerald-500 h-2.5 rounded-full"
                      style={{ width: `84%` }}
                    ></div>
                  </div>
                </div>
                <div className="md:col-span-2 p-6 rounded-xl bg-black/20">
                  <h3 className="text-sm font-bold text-gray-400 mb-2">
                    {t.reports.incomeVsExpense}
                  </h3>
                  <div className="flex justify-around items-end h-24 gap-4">
                    <div className="w-8 bg-teal-400 rounded-t-lg" style={{ height: '70%' }}></div>
                    <div className="w-8 bg-purple-400 rounded-t-lg" style={{ height: '40%' }}></div>
                    <div className="w-8 bg-teal-400 rounded-t-lg" style={{ height: '90%' }}></div>
                    <div className="w-8 bg-purple-400 rounded-t-lg" style={{ height: '60%' }}></div>
                    <div className="w-8 bg-teal-400 rounded-t-lg" style={{ height: '50%' }}></div>
                    <div className="w-8 bg-purple-400 rounded-t-lg" style={{ height: '75%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- How It Works Section --- */}
        <section id="features" className="py-20 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-black text-white mb-12">{t.landing.howItWorksTitle}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: <LinkIcon />, title: t.landing.step1Title, desc: t.landing.step1Desc },
                { icon: <BarChart />, title: t.landing.step2Title, desc: t.landing.step2Desc },
                { icon: <BrainCircuit />, title: t.landing.step3Title, desc: t.landing.step3Desc },
              ].map((step, index) => (
                <div
                  key={index}
                  className="p-8 rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 text-left"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-blue-500 rounded-2xl flex items-center justify-center mb-6 text-white">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-black text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Why AdaptiveFi Section --- */}
        <section id="why" className="py-20 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-black text-white mb-12">{t.landing.whyTitle}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <Wallet />, title: t.landing.why1Title, desc: t.landing.why1Desc },
                { icon: <BrainCircuit />, title: t.landing.why2Title, desc: t.landing.why2Desc },
                { icon: <MapPin />, title: t.landing.why3Title, desc: t.landing.why3Desc },
                { icon: <ShieldCheck />, title: t.landing.why4Title, desc: t.landing.why4Desc },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="p-8 rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10"
                >
                  <div className="w-14 h-14 bg-white/10 text-teal-300 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-black text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Testimonials Section --- */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-black text-white text-center mb-12">
              {t.landing.testimonialsTitle}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  quote: t.landing.testimonial1,
                  name: t.landing.testimonial1Name,
                  role: t.landing.testimonial1Role,
                },
                {
                  quote: t.landing.testimonial2,
                  name: t.landing.testimonial2Name,
                  role: t.landing.testimonial2Role,
                },
                {
                  quote: t.landing.testimonial3,
                  name: t.landing.testimonial3Name,
                  role: t.landing.testimonial3Role,
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className="p-8 rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10"
                >
                  <div className="flex text-amber-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} />
                    ))}
                  </div>
                  <p className="text-gray-300 italic mb-6">{testimonial.quote}</p>
                  <div>
                    <p className="font-black text-white">{testimonial.name}</p>
                    <p className="text-gray-400 font-medium">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Final CTA Section --- */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center p-12 rounded-[2.5rem] bg-gradient-to-br from-teal-500/10 to-purple-500/20 border border-white/10 backdrop-blur-lg">
            <h2 className="text-4xl font-black text-white">{t.landing.finalCtaTitle}</h2>
            <p className="text-xl text-gray-300 leading-relaxed mt-4 mb-8 max-w-2xl mx-auto">
              {t.landing.finalCtaDesc}
            </p>
            <button
              onClick={() => setLoginModalOpen(true)}
              className="bg-gradient-to-br from-teal-400 to-blue-500 text-white px-10 py-4 rounded-2xl font-black text-xl hover:shadow-2xl hover:shadow-teal-500/20 transition-all flex items-center gap-4 mx-auto w-fit"
            >
              {t.common.getStarted} <ArrowRight className={lang === 'ar' ? 'rotate-180' : ''} />
            </button>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-gray-900/50 text-gray-400 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="p-2 bg-gradient-to-br from-teal-400 to-blue-500 rounded-lg text-white">
                <Wallet />
              </div>
              <span className="text-2xl font-black text-white">AdaptiveFi</span>
            </div>
            <p className="mt-2 text-sm">
              &copy; {new Date().getFullYear()} AdaptiveFi. {t.landing.footerRights}
            </p>
          </div>
          <div className="flex gap-8 font-bold text-sm">
            <a href="#features" className="hover:text-white">
              {t.landing.footerFeatures}
            </a>
            <a href="#why" className="hover:text-white">
              {t.landing.footerWhy}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
