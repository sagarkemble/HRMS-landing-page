import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-1 font-heading text-2xl font-bold mb-6">
              <span className="text-[var(--color-brand-navy)]">Your</span>
              <span className="text-[var(--color-brand-green)]">HRMS</span>
            </div>
            <p className="text-gray-500 mb-6 leading-relaxed">
              Simplify HR, Amplify Success. From Hire to Inspire – Automate Every Step of the Employee Journey.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-[var(--color-brand-navy)] font-heading mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#features" className="hover:text-[var(--color-brand-green)] transition-colors cursor-pointer">Features</a></li>
              <li><a href="#modules" className="hover:text-[var(--color-brand-green)] transition-colors cursor-pointer">Modules</a></li>
              <li><a href="#benefits" className="hover:text-[var(--color-brand-green)] transition-colors cursor-pointer">Benefits</a></li>
              <li><a href="#contact" className="hover:text-[var(--color-brand-green)] transition-colors cursor-pointer">Contact</a></li>
              <li><a href="#" className="hover:text-[var(--color-brand-green)] transition-colors cursor-pointer">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="font-bold text-[var(--color-brand-navy)] font-heading mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="flex gap-4">
                <Phone className="w-5 h-5 text-[var(--color-brand-green)] shrink-0" />
                <span>+91 7744945717</span>
              </li>
              <li className="flex gap-4">
                <Mail className="w-5 h-5 text-[var(--color-brand-green)] shrink-0" />
                <span>marketing@sanpurnam.in</span>
              </li>
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 text-[var(--color-brand-green)] shrink-0" />
                <span>
                  S-Square Building, 2nd Floor, Office S8, 100 Feet Road,<br />
                  Sangli-416 416, Maharashtra, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 SanPurnam Infotech Pvt. Ltd. All rights reserved.
          </p>
          <div className="text-sm text-gray-500">
            <a href="https://www.yourhrms.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-brand-green)] transition-colors cursor-pointer">
              www.yourhrms.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
