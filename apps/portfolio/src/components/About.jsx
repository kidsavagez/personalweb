export default function About() {
    return (
        <section id="about" className="py-32 px-6">
            <div className="max-w-5xl mx-auto glass-card p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden shadow-2xl dark:shadow-none">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 dark:from-primary/20 dark:to-purple-500/10 -z-10"></div>
                <span className="inline-block py-2 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-8">2026</span>
                <h2 className="text-4xl md:text-7xl font-bold leading-tight mb-8 text-slate-900 dark:text-white">
                    Ready to create <br />
                    <span className="italic text-primary">extraordinary</span> stories?
                </h2>
                <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16">
                    <button
                        onClick={() => {
                            // Replace '628123456789' with your actual WhatsApp number
                            const phoneNumber = "+6285163622329";
                            const message = encodeURIComponent("Halo! Saya ingin memulai project baru.");
                            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
                        }}
                        className="bg-slate-900 dark:bg-primary text-white px-12 py-5 rounded-2xl font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95 w-full md:w-auto">
                        Start a Project
                    </button>
                    <button
                        onClick={() => {
                            // Replace 'FILE_ID' with the actual ID from your Google Drive link
                            const fileId = "1yfXaBjkudoXN3KZTofAsfoePxIx1-X1M";
                            window.location.href = `https://drive.google.com/file/d/1yfXaBjkudoXN3KZTofAsfoePxIx1-X1M/view?usp=sharing`;
                        }}
                        className="bg-white dark:bg-white/10 text-slate-900 dark:text-white border border-slate-200 dark:border-white/20 px-12 py-5 rounded-2xl font-bold text-lg hover:bg-slate-50 dark:hover:bg-white/20 transition-all active:scale-95 w-full md:w-auto"
                    >
                        Download Kit
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-slate-200 dark:border-white/10">
                    <div>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Email</p>
                        <a className="text-lg font-bold text-slate-900 dark:text-white hover:text-primary transition-colors" href="mailto:wegood.af@gmail.com">wegood.af@gmail.com</a>
                    </div>
                    <div>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Socials</p>
                        <a className="text-lg font-bold text-slate-900 dark:text-white hover:text-primary transition-colors" href="https://www.instagram.com/wilsonsinai">@wilsonsinai</a>
                    </div>
                    <div>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Based In</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">Surabaya, ID</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
