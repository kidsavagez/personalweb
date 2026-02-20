export default function Hero() {
    return (
        <section className="min-h-screen pt-32 pb-20 px-6 flex items-center relative overflow-hidden">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 space-y-8 z-10 relative">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">About Me</span>
                    </div>
                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tighter text-slate-900 dark:text-white">
                        Wilson <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Sinai</span>
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-md leading-relaxed">
                        Creative and results-driven Content Creator with 9+ years of experience (since 2015) building and scaling social media platforms. Proven track record of growing audiences organically through engaging content, trend analysis, and consistent branding. Skilled in end-to-end content production and audience engagement strategies.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <button
                            onClick={() => {
                                const element = document.getElementById('portfolio');
                                if (element) {
                                    element.scrollIntoView({
                                        behavior: 'smooth',
                                        block: 'start' // Aligns the top of the section to the top of the screen
                                    });
                                }
                            }}
                            className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all hover:shadow-xl hover:-translate-y-1"
                        >
                            View Portfolio
                            <span className="material-symbols-outlined text-lg">arrow_downward</span>
                        </button>

                    </div>
                </div>

                <div className="lg:col-span-7 relative h-[400px] lg:h-[600px] w-full lg:w-[80%]">
                    <div className="absolute inset-0 z-0">
                        <div className="relative w-full h-full">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/20 blur-[80px] rounded-full"></div>
                            <div className="absolute right-0 top-0 w-[85%] h-[85%] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/10 dark:shadow-black/50 rotate-[-2deg] hover:rotate-0 transition-all duration-700 ease-out group border-[8px] border-white dark:border-slate-800 bg-slate-900">
                                <div className="absolute top-6 right-6 z-20 bg-black/30 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
                                    <span className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> Live Reel
                                    </span>
                                </div>
                                <iframe
                                    className="w-[100%] h-[100%] object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000 pointer-events-none"
                                    src="https://www.youtube.com/embed/GhAot8IkQEE?autoplay=1&mute=1&controls=0&loop=1&playlist=GhAot8IkQEE&rel=0"
                                    title="Latest Creation"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>

                            <div className="absolute bottom-4 md:bottom-12 left-0 w-[280px] glass-card p-5 rounded-2xl z-20 animate-[float_6s_ease-in-out_infinite] scale-90 md:scale-100 origin-bottom-left">
                                <div className="flex items-center gap-4 mb-4">
                                    <img
                                        alt="Creator Profile"
                                        className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYX7SQvX54wIgG29cmE661OtuTuZrXoPMJdyf-1VWXino0P3N3XF4Sy2f6l0ZH4qwSEin2Ec-6R2v3gQhMIkBEpndnanl6iTjEiIRAquTClcvz0OIqgWqI9zJ5j6A4NXC5if2slCgF8PYMJDCiTygv4zwoN1OIxzQszhmj_IBBEDXotstIp91eyNZ48SAIiG5df9eY3P7MCuN9yVUoymU8tQxNNgek6xFIwH4H8adWdiypKRcrVcPL3eugjCKXYTxxYeSzybQ6Olk"
                                    />
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-white leading-tight">Aldiza</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Talent Specialist</p>
                                    </div>
                                </div>
                                <div className="flex justify-between items-end">
                                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Dissatisfied</div>
                                    <div className="text-sm font-bold text-green-600 dark:text-green-400">Satisfied</div>
                                </div>
                                <div className="mt-2 w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-green-500 h-full w-[100%]"></div>
                                </div>
                            </div>

                            <div className="absolute top-20 md:top-24 left-4 md:left-8 glass-card p-4 rounded-2xl z-10 rotate-[4deg] scale-90 md:scale-100 origin-top-left">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-primary">
                                        <span className="material-symbols-outlined">trending_up</span>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-slate-900 dark:text-white leading-none">55M</p>
                                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Views</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
