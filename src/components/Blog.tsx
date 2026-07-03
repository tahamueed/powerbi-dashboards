import { useState } from "react";
import { BLOGS } from "../data";
import { BookOpen, Calendar, Clock, Eye, Sparkles, ChevronRight, FileCode } from "lucide-react";

interface BlogProps {
  theme: "dark" | "light";
}

export default function Blog({ theme }: BlogProps) {
  const isDark = theme === "dark";

  // State to simulate incrementing views upon hover to demonstrate interactive micro-feedback
  const [blogViews, setBlogViews] = useState<{ [id: string]: number }>(
    BLOGS.reduce((acc, curr) => ({ ...acc, [curr.id]: curr.views }), {})
  );

  const incrementBlogViewSimulated = (id: string) => {
    setBlogViews((prev) => ({
      ...prev,
      [id]: prev[id] + 1
    }));
  };

  return (
    <section id="blog" className="py-24 relative z-10 bg-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-purple/20 bg-brand-purple/5 text-brand-purple text-xs font-mono uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>KNOWLEDGE REPOSITORY</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            BI & Data Insights Blog
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            I publish highly technical breakdowns regarding database design, dashboard aesthetics, and advanced DAX modeling formulas.
          </p>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOGS.map((post) => (
            <article
              key={post.id}
              onMouseEnter={() => incrementBlogViewSimulated(post.id)}
              className={`p-6 sm:p-8 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${
                isDark 
                  ? "bg-slate-900/40 border-white/5 hover:border-brand-cyan/30 hover:shadow-[0_12px_30px_rgba(6,182,212,0.05)]" 
                  : "bg-white border-black/5 hover:border-brand-blue/20 hover:shadow-[0_12px_30px_rgba(0,0,0,0.03)] shadow-sm"
              }`}
            >
              {/* Glow decor node */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-cyan/5 to-transparent blur-xl pointer-events-none rounded-full" />

              <div className="space-y-4">
                {/* Meta details row */}
                <div className="flex flex-wrap items-center gap-3.5 text-xs font-mono text-gray-500 pb-3 border-b border-white/5">
                  <span className="text-brand-cyan font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-700 block" />
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-700 block" />
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                {/* Post Title */}
                <h3 className={`text-xl font-bold tracking-tight group-hover:text-brand-cyan transition-colors duration-300 leading-snug ${
                  isDark ? "text-white" : "text-slate-900"
                }`}>
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
                  {post.excerpt}
                </p>

                {/* Sub-tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className={`px-2 py-0.5 rounded text-[9px] font-mono tracking-wider uppercase ${
                        isDark ? "bg-slate-950 text-gray-400 border border-white/5" : "bg-slate-100 text-slate-600 border border-black/5"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dynamic Action and Micro Views Counter */}
              <div className="pt-6 border-t border-white/5 mt-6 flex justify-between items-center text-xs">
                <button
                  onClick={() => alert(`📖 Opening detailed technical breakdown for: "${post.title}"`)}
                  className="text-brand-cyan hover:text-brand-blue font-bold flex items-center space-x-1 transition-colors cursor-pointer"
                >
                  <span>Read Article</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>

                {/* Dynamic views feedback */}
                <div className="flex items-center space-x-1 text-gray-500 font-mono text-[10px]">
                  <Eye className="w-4 h-4 text-brand-purple" />
                  <span>{blogViews[post.id]} VIEWS</span>
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
