import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ClipboardList, BarChart3, Users, Shield, Cpu, ArrowRight, PlayCircle, CheckCircle2, Star } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { QUIZZES } from '../data/quizzes';

const STATS = [
  { label: 'Darslar soni', value: LESSONS.length, icon: BookOpen, color: 'bg-blue-500' },
  { label: 'Testlar soni', value: QUIZZES.length, icon: ClipboardList, color: 'bg-green-500' },
  { label: "O'quvchilar", value: 248, icon: Users, color: 'bg-purple-500' },
  { label: 'O\'rtacha bajarilish', value: '78%', icon: BarChart3, color: 'bg-orange-500' },
];

const FEATURES = [
  { icon: BookOpen, title: 'Interaktiv darslar', desc: '8 ta to\'liq informatika darsi. Nazariya, kalit atamalar, amaliy topshiriqlar va mini-testlar.', color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' },
  { icon: CheckCircle2, title: 'Avtomatik baholash', desc: 'Testlar va topshiriqlar avtomatik tekshiriladi. Darhol natija va tushuntirish ko\'rsatiladi.', color: 'text-green-600 bg-green-50 dark:bg-green-900/20' },
  { icon: BarChart3, title: "O'quvchi progressi", desc: "Har bir o'quvchining darslardagi va testlardagi rivojlanishi grafiklar yordamida ko'rsatiladi.", color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20' },
  { icon: Cpu, title: "O'qituvchi paneli", desc: "O'qituvchilar dars va testlar yaratishi, o'quvchi natijalarini kuzatishi mumkin.", color: 'text-orange-600 bg-orange-50 dark:bg-orange-900/20' },
  { icon: Shield, title: 'Admin boshqaruvi', desc: 'Administrator foydalanuvchilar, kontent va platform statistikasini to\'liq boshqaradi.', color: 'text-red-600 bg-red-50 dark:bg-red-900/20' },
  { icon: Star, title: 'Sertifikat', desc: 'Barcha darslarni tugatgan o\'quvchilarga kursni muvaffaqiyatli yakunlash sertifikati beriladi.', color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-700 via-primary-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-indigo-300 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-1.5 rounded-full text-sm mb-6">
              <BookOpen size={14} />
              <span>Bakalavriat malakaviy ishi — amaliy qism</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Interaktiv Informatika Ta'lim Platformasi
            </h1>
            <p className="text-lg text-primary-100 mb-8 leading-relaxed">
              Raqamli ta'lim platformalarida interaktiv informatika darslarini loyihalash.
              O'quvchilar interaktiv darslar, testlar va amaliy topshiriqlar orqali informatikani
              chuqur o'rganadi.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/lessons" className="flex items-center gap-2 bg-white text-primary-700 hover:bg-primary-50 font-semibold px-6 py-3 rounded-xl transition-colors shadow-lg">
                <PlayCircle size={20} /> Darslarni boshlash
              </Link>
              <Link to="/about" className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur font-semibold px-6 py-3 rounded-xl transition-colors border border-white/30">
                Platforma haqida <ArrowRight size={18} />
              </Link>
              <Link to="/tests" className="flex items-center gap-2 bg-green-500 hover:bg-green-600 font-semibold px-6 py-3 rounded-xl transition-colors shadow-lg">
                <ClipboardList size={20} /> Test topshirish
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(stat => (
            <div key={stat.label} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg flex items-center gap-4">
              <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                <stat.icon size={22} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">Platform imkoniyatlari</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Zamonaviy interaktiv ta'lim vositalari orqali informatikani samarali o'rganing
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(f => (
            <div key={f.title} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                <f.icon size={22} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lessons preview */}
      <section className="bg-white dark:bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">So'nggi darslar</h2>
              <p className="text-gray-500 dark:text-gray-400">8 ta to'liq informatika darsi sizni kutmoqda</p>
            </div>
            <Link to="/lessons" className="flex items-center gap-1 text-primary-600 dark:text-primary-400 font-medium hover:underline text-sm">
              Barchasi <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LESSONS.slice(0, 4).map(lesson => (
              <div key={lesson.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:border-primary-300 dark:hover:border-primary-600 transition-colors group">
                <div className={`text-xs font-medium px-2 py-1 rounded-full inline-block mb-3 ${
                  lesson.difficulty === 'Oson' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                  lesson.difficulty === "O'rta" ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                  'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {lesson.difficulty}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {lesson.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{lesson.description}</p>
                <Link to={`/lessons/${lesson.id}`} className="text-xs font-medium text-primary-600 dark:text-primary-400 flex items-center gap-1 hover:gap-2 transition-all">
                  Darsni ko'rish <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-indigo-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Bugunoq boshlang!</h2>
          <p className="text-primary-100 mb-8 text-lg">
            Ro'yxatdan o'ting va interaktiv darslarni bepul boshlang
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="bg-white text-primary-700 hover:bg-primary-50 font-semibold px-8 py-3 rounded-xl transition-colors shadow-lg">
              Ro'yxatdan o'tish
            </Link>
            <Link to="/lessons" className="bg-primary-500 hover:bg-primary-400 font-semibold px-8 py-3 rounded-xl transition-colors border border-white/30">
              Darslarni ko'rish
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
