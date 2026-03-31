import { motion } from 'framer-motion';
import { profileData } from '../data';
import { Download, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 min-h-[80vh]">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1"
      >
        <h2 className="text-xl md:text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-2">Hello, I'm</h2>
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
          {profileData.name}.<br/>
          <span className="text-slate-500 dark:text-slate-400 text-3xl md:text-5xl">{profileData.title}</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-2xl leading-relaxed">
          {profileData.description}
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#projects" className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors shadow-lg shadow-blue-500/30 flex items-center gap-2 group">
            View My Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <button className="px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium flex items-center gap-2 transition-colors">
            <Download className="w-4 h-4" /> Resume
          </button>
        </div>
      </motion.div>
    </section>
  );
}
