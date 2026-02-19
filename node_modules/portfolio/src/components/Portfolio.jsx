export default function Portfolio() {
    const items = [
        {
            title: "YouTube Shopping",
            category: "RECENT",
            video: "https://www.youtube.com/embed/gbiCTPIUplM?autoplay=1&mute=1&loop=1&playlist=gbiCTPIUplM&controls=0&rel=0"
        },
        {
            title: "YouTube Music",
            category: "Past Months",
            video: "https://www.youtube.com/embed/_ZwBXU4IaTI?autoplay=1&mute=1&loop=1&playlist=_ZwBXU4IaTI&controls=0&rel=0"
        },
        {
            title: "New Jeans",
            category: "Last Year",
            video: "https://www.youtube.com/embed/xcNIZRmDJFM?autoplay=1&mute=1&loop=1&playlist=xcNIZRmDJFM&controls=0&rel=0"
        }
    ];

    return (
        <section id="portfolio" className="py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item, index) => (
                        <div key={index} className="group relative aspect-[3/5] rounded-3xl overflow-hidden cursor-pointer shadow-soft dark:shadow-none hover:shadow-2xl transition-all duration-500">

                            {/* FIXED: Changed <img> to <iframe> for YouTube support */}
                            <iframe
                                src={item.video}
                                title={item.title}
                                className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-transform duration-700 group-hover:scale-110"
                                allow="autoplay; encrypted-media"
                            />

                            {/* Gradient Overlay & Text */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="text-white/80 font-bold text-xs uppercase mb-2 tracking-wider">{item.category}</span>
                                <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
