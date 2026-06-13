import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, BarChart3, Users, Target } from 'lucide-react';

const MODELS = [
  {
    id: 'addie',
    title: 'ADDIE Modeli',
    subtitle: 'Analysis, Design, Development, Implementation, Evaluation',
    color: 'from-blue-500 to-blue-700',
    icon: '📊',
    phases: [
      { name: 'Tahlil (Analysis)', desc: "O'quvchilarning ehtiyojlari, bilim darajasi va o'quv maqsadlari aniqlanadi. Mavzu, auditoriya va resurslar tahlil qilinadi." },
      { name: 'Loyihalash (Design)', desc: "O'quv maqsadlari, baholash mezonlari va kontent tuzilmasi ishlab chiqiladi. Dars stsenariysi va interaktiv elementlar belgilanadi." },
      { name: "Ishlab chiqish (Development)", desc: "Dars materiallari, testlar, topshiriqlar va multimedia kontenti yaratiladi. Texnologik platforma sozlanadi." },
      { name: "Tatbiq etish (Implementation)", desc: "Tayyor kurs o'quvchilarga taqdim etiladi. O'qituvchilar uchun yo'riqnomalar ishlab chiqiladi." },
      { name: "Baholash (Evaluation)", desc: "Dars samaradorligi o'lchanadi. Formativ (jarayon) va summativ (yakuniy) baholash amalga oshiriladi." },
    ]
  },
  {
    id: 'samr',
    title: 'SAMR Modeli',
    subtitle: 'Substitution, Augmentation, Modification, Redefinition',
    color: 'from-green-500 to-green-700',
    icon: '🔄',
    phases: [
      { name: "O'rnini bosish (Substitution)", desc: "Texnologiya an'anaviy vositaning o'rnini bosadi, lekin funksional o'zgarish yo'q. Masalan, qog'oz o'rniga elektron test." },
      { name: "Kuchaytirish (Augmentation)", desc: "Texnologiya an'anaviy vositaning o'rnini bosadi, ammo funksional yaxshilanish mavjud. Masalan, avtomatik tekshirishli test." },
      { name: "O'zgartirish (Modification)", desc: "Texnologiya ta'lim vazifasini sezilarli darajada o'zgartiradi. Masalan, kollaborativ onlayn loyihalar." },
      { name: "Qayta ta'riflash (Redefinition)", desc: "Texnologiya avval mumkin bo'lmagan yangi vazifalarni bajarishga imkon beradi. Masalan, virtual simulyatsiyalar." },
    ]
  },
  {
    id: 'tpack',
    title: 'TPACK Modeli',
    subtitle: 'Technological Pedagogical Content Knowledge',
    color: 'from-purple-500 to-purple-700',
    icon: '🎯',
    phases: [
      { name: "Mazmuniy bilim (CK)", desc: "O'qituvchi o'qitayotgan predmet — informatika — bo'yicha chuqur bilimga ega bo'lishi kerak." },
      { name: "Pedagogik bilim (PK)", desc: "Dars berish usullari, o'quvchilarga ta'sir qilish va baholash strategiyalari haqidagi bilim." },
      { name: "Texnologik bilim (TK)", desc: "Raqamli vositalar, platformalar va texnologiyalardan samarali foydalanish ko'nikmasi." },
      { name: "TPACK — uchala uyg'unligi", desc: "Samarali raqamli ta'lim uchun mazmun, pedagogika va texnologiyalarning to'liq integratsiyasi talab etiladi." },
    ]
  },
];

const METHODS = [
  { icon: '🎮', title: 'Gamifikatsiya', desc: "O'yin elementlari (ballar, yutuqlar, darajalar) yordamida o'quvchilarning qiziqishi oshiriladi." },
  { icon: '🔄', title: 'Flipped Classroom', desc: "O'quvchilar nazariyani uyda platformada o'rganib, darsda amaliy topshiriqlarni bajaradilar." },
  { icon: '💡', title: 'Problem-Based Learning', desc: "Muammoli vaziyatlar yordamida tanqidiy va algoritmik tafakkur rivojlantiriladi." },
  { icon: '👥', title: 'Kollaborativ ta\'lim', desc: "O'quvchilar guruhda ishlash, fikr almashish va bir-biridan o'rganish imkoniyatiga ega bo'ladilar." },
  { icon: '📊', title: 'Formativ baholash', desc: "Jarayon davomida doimiy baholash o'tkaziladi, darhol fikr-mulohaza beriladi." },
  { icon: '🎯', title: 'Maqsadga yo\'naltirilgan ta\'lim', desc: "Har bir dars aniq maqsadlar asosida tuziladi, o'quvchilar nimalarga erishishini oldindan biladi." },
];

const CRITERIA = [
  { title: 'Bilimlarni o\'zlashtirish', desc: 'Test natijalari va topshiriqlar asosida', weight: '40%', color: 'bg-blue-500' },
  { title: 'Amaliy ko\'nikmalar', desc: 'Interaktiv topshiriqlarni bajarish sifati', weight: '30%', color: 'bg-green-500' },
  { title: 'Faollik va qatnashish', desc: 'Platformada ishlash vaqti va qo\'yilgan savollar', weight: '20%', color: 'bg-yellow-500' },
  { title: 'Mustaqil o\'qish', desc: 'Qo\'shimcha materiallarni o\'rganish', weight: '10%', color: 'bg-purple-500' },
];

export default function Methodology() {
  const [expanded, setExpanded] = useState<string | null>('addie');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-teal-600 to-emerald-700 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Metodologiya</h1>
          <p className="text-teal-100">Interaktiv informatika darslarini loyihalash uslublari va modellari</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Models */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <BookOpen size={20} className="text-primary-600" /> Ta'lim loyihalash modellari
          </h2>
          <div className="space-y-4">
            {MODELS.map(model => (
              <div key={model.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <button
                  onClick={() => setExpanded(expanded === model.id ? null : model.id)}
                  className={`w-full flex items-center justify-between p-5 text-left bg-gradient-to-r ${model.color} text-white`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{model.icon}</span>
                    <div>
                      <h3 className="font-bold text-lg">{model.title}</h3>
                      <p className="text-sm opacity-80">{model.subtitle}</p>
                    </div>
                  </div>
                  {expanded === model.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expanded === model.id && (
                  <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {model.phases.map((phase, i) => (
                      <div key={i} className="flex gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                        <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</div>
                        <div>
                          <p className="font-semibold text-sm text-gray-900 dark:text-white">{phase.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{phase.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive methods */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Lightbulb size={20} className="text-yellow-500" /> Interaktiv ta'lim metodlari
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {METHODS.map(m => (
              <div key={m.title} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <div className="text-2xl mb-2">{m.icon}</div>
                <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-1">{m.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Evaluation criteria */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <BarChart3 size={20} className="text-primary-600" /> Baholash mezonlari
          </h2>
          <div className="space-y-4">
            {CRITERIA.map(c => (
              <div key={c.title}>
                <div className="flex justify-between items-center mb-1.5">
                  <div>
                    <p className="font-medium text-sm text-gray-800 dark:text-gray-200">{c.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{c.desc}</p>
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white text-sm">{c.weight}</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                  <div className={`h-full rounded-full ${c.color}`} style={{ width: c.weight }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Digital resources */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Target size={20} className="text-teal-600" /> O'quvchi faolligini oshirish usullari
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'Qadamli murakkablashtirish', desc: "Darslar oddiydan murakkabga sari tuziladi. Har bir yangi bilim oldingi bilimlar ustiga quriladi." },
              { title: 'Darhol fikr-mulohaza', desc: "Har bir javobdan keyin o'quvchi darhol to'g'ri/noto'g'ri ekanligini va tushuntirishni ko'radi." },
              { title: 'Motivatsion elementlar', desc: "Yutuqlar, sertifikatlar va progress ko'rsatkichlari o'quvchini davom etishga undaydi." },
              { title: "Ko'p xil kontent formatlari", desc: "Matn, kalit atamalar, interaktiv kartlar va amaliy topshiriqlar o'zgaruvchanlikni ta'minlaydi." },
              { title: 'Shaxsiylashtirilgan o\'quv yo\'li', desc: "Har bir o'quvchi o'z darajasi va tezligida o'rganadi. Tavsiya tizimi keyingi darsni belgilaydi." },
              { title: 'Raqamli resurslardan foydalanish', desc: "Platformada barcha materiallar raqamli shaklda, istalgan qurilmadan foydalanish mumkin." },
            ].map(item => (
              <div key={item.title} className="flex gap-3 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-xl">
                <div className="w-2 h-2 mt-2 rounded-full bg-teal-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-gray-900 dark:text-white">{item.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
