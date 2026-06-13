import React from 'react';
import { BookOpen, Target, CheckCircle2, Users, Lightbulb, Globe, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SECTIONS = [
  {
    title: "Mavzu dolzarbligi",
    icon: Lightbulb,
    color: "text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20",
    content: "Zamonaviy ta'lim tizimida raqamli texnologiyalarning keng qo'llanilishi an'anaviy dars berish uslublarini qayta ko'rib chiqishni talab etmoqda. Informatika fani o'quvchilarning mantiqiy va algoritmik tafakkurini rivojlantirishda muhim o'rin tutadi. Biroq, an'anaviy dars berish usullari o'quvchilarning qiziqishini ushlab turish, amaliy ko'nikmalarni shakllantirish va ta'lim samaradorligini oshirishda yetarli darajada samarali emasligi aniqlangan. Raqamli ta'lim platformalarida interaktiv informatika darslarini loyihalash dolzarb muammo sifatida alohida e'tiborni talab etadi."
  },
  {
    title: "Maqsad",
    icon: Target,
    color: "text-blue-600 bg-blue-50 dark:bg-blue-900/20",
    content: "Ushbu tadqiqotning asosiy maqsadi — raqamli ta'lim platformalarida interaktiv informatika darslarini loyihalash metodologiyasini ishlab chiqish va amaliy jihatdan sinab ko'rishdir. Platforma o'quvchilarga interaktiv darslar, avtomatik baholash tizimlari, progress kuzatuvi va gamifikatsiya elementlari orqali informatikani qiziqarli va samarali o'rganish imkoniyatini beradi."
  },
  {
    title: "Vazifalar",
    icon: CheckCircle2,
    color: "text-green-600 bg-green-50 dark:bg-green-900/20",
    content: null,
    items: [
      "Raqamli ta'lim platformalarining zamonaviy holati va tendentsiyalarini o'rganish",
      "Interaktiv ta'lim metodlarining samaradorligini tahlil qilish",
      "Informatika faniga oid interaktiv darslar mazmunini ishlab chiqish",
      "Raqamli platforma arxitekturasini loyihalash va amalga oshirish",
      "Avtomatik baholash va progress kuzatuv tizimini yaratish",
      "Platformaning pedagogik samaradorligini baholash",
      "Amaliy sinovdan o'tkazish va takomillashtirish",
    ]
  },
  {
    title: "Tadqiqot obyekti",
    icon: BookOpen,
    color: "text-purple-600 bg-purple-50 dark:bg-purple-900/20",
    content: "Tadqiqot obyekti — umumiy o'rta ta'lim maktablarida va oliy ta'lim muassasalarida informatika fanini o'qitishning raqamli ta'lim texnologiyalari orqali amalga oshirish jarayoni. Xususan, o'quvchilarning interaktiv platformalar orqali o'z-o'zini baholash, mustaqil ta'lim olish va amaliy ko'nikmalarni shakllantirishga bo'lgan qobiliyatlari o'rganiladi."
  },
  {
    title: "Tadqiqot predmeti",
    icon: Globe,
    color: "text-teal-600 bg-teal-50 dark:bg-teal-900/20",
    content: "Tadqiqot predmeti — raqamli ta'lim platformasida interaktiv informatika darslarini loyihalash metodikasi va ularning o'quv jarayoniga ta'sirini o'rganish. Jumladan, dars strukturasi, interaktiv vazifalar, avtomatik baholash mexanizmlari va o'quvchi progressini kuzatish tizimlarining samaradorligi baholanadi."
  },
  {
    title: "Amaliy ahamiyati",
    icon: Award,
    color: "text-orange-600 bg-orange-50 dark:bg-orange-900/20",
    content: "Ishlab chiqilgan platforma o'qituvchilarga zamonaviy interaktiv darslar yaratish va boshqarish imkonini beradi. O'quvchilar o'z sur'atida, istalgan joyda va istalgan vaqtda informatika fanini o'rganishlari mumkin. Platforma maktablar va oliy ta'lim muassasalari uchun amaliy ta'lim vositasi sifatida foydalanishga tayyor.",
  },
];

const PLATFORM_ROLES = [
  { icon: '🎓', title: "O'quvchi", desc: "Interaktiv darslar, testlar va topshiriqlar orqali bilim oladi, progressini kuzatadi." },
  { icon: '👨‍🏫', title: "O'qituvchi", desc: "Dars va test yaratadi, o'quvchi natijalarini kuzatadi, kontent boshqaradi." },
  { icon: '🛡️', title: "Administrator", desc: "Platformani to'liq boshqaradi, statistikani ko'radi, foydalanuvchi rollarini o'zgartiradi." },
];

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-700 via-primary-600 to-indigo-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-sm mb-6">
            <BookOpen size={14} /> Bakalavriat malakaviy ishi
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            Raqamli Ta'lim Platformalarida Interaktiv Informatika Darslarini Loyihalash
          </h1>
          <p className="text-primary-200 text-lg">
            BMI mavzusining amaliy namoyishi — to'liq ishlaydigan ta'lim platformasi
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Thesis sections */}
        {SECTIONS.map(section => (
          <div key={section.title} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${section.color}`}>
                <section.icon size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{section.title}</h2>
            </div>
            {section.content && (
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">{section.content}</p>
            )}
            {section.items && (
              <ul className="space-y-2">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                    <span className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {/* Platformaning ta'limdagi o'rni */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20">
              <Users size={20} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Platformaning ta'limdagi o'rni</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
            Ushbu platforma an'anaviy ta'lim tizimini raqamli texnologiyalar bilan uyg'unlashtiradi.
            Har bir foydalanuvchi rolga ega bo'lib, platforma uch tomonlama interaksiya tizimini ta'minlaydi:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLATFORM_ROLES.map(role => (
              <div key={role.title} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <div className="text-3xl mb-2">{role.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{role.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{role.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="bg-gradient-to-r from-primary-600 to-indigo-700 text-white rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4">Texnologiyalar steki</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { name: 'React 18', desc: 'UI framework' },
              { name: 'TypeScript', desc: 'Tip xavfsizligi' },
              { name: 'Tailwind CSS', desc: 'Dizayn tizimi' },
              { name: 'Recharts', desc: 'Grafiklar' },
              { name: 'React Router', desc: 'Yo\'naltirish' },
              { name: 'LocalStorage', desc: "Ma'lumotlar bazasi" },
              { name: 'Vite', desc: 'Build tool' },
              { name: 'Lucide Icons', desc: 'Ikonlar' },
            ].map(t => (
              <div key={t.name} className="bg-white/10 rounded-xl p-3">
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-primary-200">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-4">
          <Link to="/lessons" className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors shadow-lg">
            Platformani ko'rish <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
