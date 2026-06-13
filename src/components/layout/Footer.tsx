import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <BookOpen size={18} className="text-white" />
              </div>
              <span className="text-white font-bold text-lg">Interaktiv Informatika</span>
            </div>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Raqamli ta'lim platformalarida interaktiv informatika darslarini loyihalash bo'yicha
              bakalavriat malakaviy ishi doirasida yaratilgan ta'lim platformasi.
            </p>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <span className="flex items-center gap-2"><Mail size={14} /> admin@demo.uz</span>
              <span className="flex items-center gap-2"><MapPin size={14} /> O'zbekiston, Toshkent</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Sahifalar</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/lessons', label: 'Darslar' },
                { to: '/tasks', label: 'Topshiriqlar' },
                { to: '/tests', label: 'Testlar' },
                { to: '/methodology', label: 'Metodologiya' },
                { to: '/about', label: 'Loyiha haqida' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-primary-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Foydalanuvchilar</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/login" className="hover:text-primary-400 transition-colors">Kirish</Link></li>
              <li><Link to="/register" className="hover:text-primary-400 transition-colors">Ro'yxatdan o'tish</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary-400 transition-colors">Dashboard</Link></li>
              <li><Link to="/profile" className="hover:text-primary-400 transition-colors">Profil</Link></li>
              <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Aloqa</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © 2024 Interaktiv Informatika Ta'lim Platformasi. BMI loyihasi.
          </p>
          <p className="text-sm text-gray-500">
            React + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
