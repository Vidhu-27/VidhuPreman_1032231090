import { profileData } from '../data';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer id="contact" className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold mb-6">Let's Connect</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-lg mx-auto mb-8">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        
        <div className="flex justify-center gap-6 mb-8">
          <a href={`mailto:${profileData.email}`} className="p-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/50 dark:hover:text-blue-400 transition-colors">
            <FaEnvelope className="w-5 h-5" />
          </a>
          <a href={profileData.socials.github} className="p-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" target="_blank" rel="noreferrer">
            <FaGithub className="w-5 h-5" />
          </a>
          <a href={profileData.socials.linkedin} className="p-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/50 dark:hover:text-blue-400 transition-colors" target="_blank" rel="noreferrer">
            <FaLinkedin className="w-5 h-5" />
          </a>
        </div>
        
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} {profileData.name}. Built with React & Tailwind.
        </p>
      </div>
    </footer>
  );
}
