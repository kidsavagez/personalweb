export default function Brands() {
    const brands = [
        "Telkomsel", "YouTube", "Tokopedia", "Shopee", "GRAB", "GOJEK",
        "By.U", "Yamaha", "Boncabe", "Kanzler", "Aqua", "PUBGM", "Lifebuoy", "Hansaplast", "Terabox", "Cimory", "Line webtoon", "many more"
    ];

    return (
        <section id="brands" className="py-12 border-y border-slate-200 dark:border-white/5 bg-white/50 dark:bg-black/20 backdrop-blur-sm">
            <div className="flex relative overflow-hidden">
                <div className="animate-marquee flex gap-24 items-center px-8 whitespace-nowrap">
                    {brands.map((brand, index) => (
                        <span key={index} className="text-3xl md:text-4xl font-bold brand-logo cursor-default uppercase tracking-tight text-slate-900">
                            {brand}
                        </span>
                    ))}
                </div>
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background-light dark:from-background-dark to-transparent z-10"></div>
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background-light dark:from-background-dark to-transparent z-10"></div>
            </div>
        </section>
    );
}
