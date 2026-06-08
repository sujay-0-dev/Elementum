import React from 'react';
import { FiTwitter, FiLinkedin, FiGithub, FiDribbble } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-primary-dark pt-20 pb-10 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          <div className="lg:col-span-2">
            <a href="#home" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary-brand flex items-center justify-center">
                <span className="text-white text-sm">E</span>
              </div>
              Elementum
            </a>
            <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-sm">
              We design, build, and scale world-class digital products for visionary companies.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-brand dark:hover:text-primary-brand hover:shadow-md transition-all border border-slate-200 dark:border-slate-700">
                <FiTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-brand dark:hover:text-primary-brand hover:shadow-md transition-all border border-slate-200 dark:border-slate-700">
                <FiLinkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-brand dark:hover:text-primary-brand hover:shadow-md transition-all border border-slate-200 dark:border-slate-700">
                <FiGithub size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-brand dark:hover:text-primary-brand hover:shadow-md transition-all border border-slate-200 dark:border-slate-700">
                <FiDribbble size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary-brand transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-primary-brand transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-primary-brand transition-colors">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-primary-brand transition-colors">Growth Marketing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary-brand transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-brand transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary-brand transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary-brand transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary-brand transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-brand transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-brand transition-colors">Cookie Policy</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Elementum Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Designed in Chicago</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></span>
            <span>Built globally</span>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
