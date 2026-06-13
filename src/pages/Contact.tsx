import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react';

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Barcha maydonlarni to\'ldiring');
      return;
    }
    if (!form.email.includes('@')) {
      setError('To\'g\'ri email manzil kiriting');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      ...form,
      created_at: new Date().toISOString(),
    };
    const messages: Message[] = JSON.parse(localStorage.getItem('contact_messages') || '[]');
    localStorage.setItem('contact_messages', JSON.stringify([...messages, newMsg]));
    setLoading(false);
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Biz bilan bog'laning</h1>
          <p className="text-indigo-200">Savollaringiz yoki takliflaringiz bo'lsa, bizga yozing</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Aloqa ma'lumotlari</h2>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: 'admin@demo.uz', color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' },
                  { icon: MapPin, label: 'Manzil', value: "O'zbekiston, Toshkent shahri", color: 'text-green-600 bg-green-50 dark:bg-green-900/20' },
                  { icon: Phone, label: 'Telefon', value: '+998 90 XXX XX XX', color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20' },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
                      <item.icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-3">Loyiha haqida</h3>
              <p className="text-sm text-primary-100 leading-relaxed">
                Bu platforma "Raqamli ta'lim platformalarida interaktiv informatika darslarini loyihalash"
                mavzusidagi bakalavriat malakaviy ishining amaliy qismi sifatida yaratilgan.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Tailwind', 'Vite'].map(t => (
                  <span key={t} className="text-xs bg-white/20 px-2 py-1 rounded-lg">{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white mb-6">Xabar yuborish</h2>

              {submitted && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-6 flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-green-700 dark:text-green-400 text-sm">Xabar muvaffaqiyatli yuborildi!</p>
                    <p className="text-xs text-green-600 dark:text-green-500">Tez orada sizga javob beramiz.</p>
                  </div>
                  <button onClick={() => setSubmitted(false)} className="ml-auto text-green-600 hover:text-green-800 text-xs">Yana yuborish</button>
                </div>
              )}

              {!submitted && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl text-sm">
                      <AlertCircle size={16} /> {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">To'liq ism *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Ismingiz va familiyangiz"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email manzil *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Xabar *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Xabaringizni yozing..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm resize-none" />
                  </div>
                  <button type="submit" disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white font-semibold py-3 rounded-xl transition-colors">
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <><Send size={16} /> Xabar yuborish</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
