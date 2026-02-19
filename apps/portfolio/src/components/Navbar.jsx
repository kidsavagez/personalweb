import { useState, useEffect } from 'react';

export default function Navbar() {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
            setTheme('dark');
        } else {
            document.documentElement.classList.remove('dark');
            setTheme('light');
        }
    }, []);

    const toggleTheme = () => {
        const html = document.documentElement;
        if (html.classList.contains('dark')) {
            html.classList.remove('dark');
            localStorage.theme = 'light';
            setTheme('light');
        } else {
            html.classList.add('dark');
            localStorage.theme = 'dark';
            setTheme('dark');
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 w-full">
            <div className="glass px-6 py-3 rounded-full flex items-center justify-between gap-8 md:gap-12 shadow-soft dark:shadow-none w-full max-w-5xl mx-auto">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-3xl">auto_awesome</span>
                    <span className="font-bold text-xl tracking-tight hidden sm:block">WS</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300">
                    <a className="hover:text-primary transition-colors" href="#portfolio">Work</a>
                    <a className="hover:text-primary transition-colors" href="#brands">Clients</a>
                    <a className="hover:text-primary transition-colors" href="#analytics">Growth</a>
                    <a className="hover:text-primary transition-colors" href="#about">Contact</a>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        aria-label="Toggle Theme"
                        className="w-12 h-6 rounded-full bg-slate-200 dark:bg-slate-700 relative flex items-center transition-colors focus:outline-none"
                        onClick={toggleTheme}
                    >
                        <div className={`w-5 h-5 rounded-full bg-white shadow-sm absolute transition-all duration-300 flex items-center justify-center text-primary dark:text-slate-800 ${theme === 'dark' ? 'left-[1.6rem]' : 'left-0.5'}`}>
                            <span className="material-symbols-outlined text-[12px] block dark:hidden">light_mode</span>
                            <span className="material-symbols-outlined text-[12px] hidden dark:block">dark_mode</span>
                        </div>
                    </button>
                    <button
                        onClick={() => {
                            const element = document.getElementById('about');
                            if (element) {
                                element.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start' // Aligns the top of the section to the top of the screen
                                });
                            }
                        }}
                        className="bg-slate-900 dark:bg-primary hover:bg-slate-800 dark:hover:bg-primary/90 text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all transform hover:scale-105 shadow-lg shadow-slate-900/20 dark:shadow-primary/30">
                        Hire Me
                    </button>
                </div>
            </div>
        </nav>
    );
}
