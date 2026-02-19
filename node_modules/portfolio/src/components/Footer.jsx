export default function Footer() {
    return (
        <footer className="py-12 px-6 bg-white dark:bg-black/40 border-t border-slate-200 dark:border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">auto_awesome</span>
                    <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">CREATOR PORTFOLIO</span>
                </div>
                <p className="text-slate-500 text-sm">© 2026 WILSON SINAI. All Rights Reserved.</p>
                <div className="flex gap-6">
                    <a className="text-slate-400 hover:text-primary transition-colors" href="https://www.youtube.com/@WILSON_SINAI">YouTube</a>
                    <a className="text-slate-400 hover:text-primary transition-colors" href="https://www.linkedin.com/in/wilsonsinai/">LinkedIn</a>
                    <a className="text-slate-400 hover:text-primary transition-colors" href="https://www.instagram.com/wilsonsinai">Instagram</a>
                </div>
            </div>
        </footer>
    );
}
