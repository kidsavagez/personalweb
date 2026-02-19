import { useState, useEffect } from 'react';
import CountUp from 'react-countup';

export default function Analytics() {
    const [timeRange, setTimeRange] = useState('30days');
    const [isLoading, setIsLoading] = useState(false);
    const [metrics, setMetrics] = useState({
        followers: 2.3,
        reach: 350,
        subscribers: 6.9,
        followersSuffix: 'M',
        reachSuffix: 'K',
        subscribersSuffix: 'M'
    });

    useEffect(() => {
        setIsLoading(true);
        // Simulate API fetch
        const timer = setTimeout(() => {
            if (timeRange === '30days') {
                setMetrics({
                    followers: 2.3,
                    reach: 350,
                    subscribers: 6.9,
                    followersSuffix: 'M',
                    reachSuffix: 'K',
                    subscribersSuffix: 'M'
                });
            } else {
                setMetrics({
                    followers: 2.3,
                    reach: 1.2,
                    subscribers: 6.9,
                    followersSuffix: 'M',
                    reachSuffix: 'M', // Reach becomes millions in All Time
                    subscribersSuffix: 'M'
                });
            }
            setIsLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, [timeRange]);

    return (
        <section id="analytics" className="py-32 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="space-y-4">
                        <span className="text-primary font-bold tracking-[0.3em] text-xs uppercase block">Performance</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Impact Analytics</h2>
                        <p className="text-slate-600 dark:text-slate-400 max-w-xl">Real-time tracking of audience engagement across major social platforms.</p>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setTimeRange('30days')}
                            className={`px-4 py-2 rounded-lg border text-xs font-bold uppercase tracking-wider transition-colors ${timeRange === '30days'
                                ? 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10'
                                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                                }`}
                        >
                            Last 30 Days
                        </button>
                        <button
                            onClick={() => setTimeRange('allTime')}
                            className={`px-4 py-2 rounded-lg border text-xs font-bold uppercase tracking-wider transition-colors ${timeRange === 'allTime'
                                ? 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10'
                                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                                }`}
                        >
                            All Time
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br from-[#00f2ea]/20 to-[#ff0050]/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg">
                                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v6.16c0 2.52-1.12 4.88-2.91 6.31-1.36 1.09-3.42 1.56-5.2 1.13-1.64-.4-3.03-1.45-3.83-2.97-1.3-2.48-1-5.74 1.15-7.78 1.48-1.41 3.73-1.66 5.51-.73v4.07c-.4-.25-1.04-.37-1.52-.3-1.04.16-1.74 1.09-1.62 2.15.11.96.95 1.72 1.93 1.74 1.1.02 2.01-.85 2.01-1.95V.02h.4z"></path></svg>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[#00f2ea] bg-black/5 dark:bg-[#00f2ea]/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                <span className="material-symbols-outlined text-sm">north_east</span> 5%
                            </span>
                        </div>
                        <div className="mb-8 relative z-10">
                            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-1">
                                <CountUp
                                    end={metrics.followers}
                                    decimals={1}
                                    duration={2.5}
                                    suffix={metrics.followersSuffix}
                                    preserveValue={true}
                                />
                            </h3>
                            <p className="text-slate-500 text-sm font-medium">Followers</p>
                        </div>
                        <div className="h-24 flex items-end justify-between gap-1 relative z-10">
                            <div className="w-full bg-slate-100 dark:bg-white/5 rounded-lg h-full p-2 relative overflow-hidden">
                                <div className="absolute bottom-0 left-0 right-0 h-full flex items-end justify-between px-2 pb-2 gap-1">
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[30%] group-hover:bg-[#00f2ea] transition-colors duration-300"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[50%] group-hover:bg-[#00f2ea] transition-colors duration-300 delay-75"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[40%] group-hover:bg-[#00f2ea] transition-colors duration-300 delay-100"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[70%] group-hover:bg-[#00f2ea] transition-colors duration-300 delay-150"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[60%] group-hover:bg-[#00f2ea] transition-colors duration-300 delay-200"></div>
                                    <div className="w-full bg-slate-800 dark:bg-white rounded-sm h-[85%] bg-gradient-to-t from-[#00f2ea] to-[#ff0050]"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br from-[#f09433]/20 to-[#bc1888]/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white flex items-center justify-center shadow-lg">
                                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069-3.204 0-3.584-.012-4.849-.069-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[#e6683c] bg-black/5 dark:bg-[#e6683c]/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                <span className="material-symbols-outlined text-sm">north_east</span> -15%
                            </span>
                        </div>
                        <div className="mb-8 relative z-10">
                            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-1">
                                <CountUp
                                    end={metrics.reach}
                                    decimals={metrics.reachSuffix === 'M' ? 1 : 0}
                                    duration={2.5}
                                    suffix={metrics.reachSuffix}
                                    preserveValue={true}
                                />
                            </h3>
                            <p className="text-slate-500 text-sm font-medium">Reach</p>
                        </div>
                        <div className="h-24 flex items-end justify-between gap-1 relative z-10">
                            <div className="w-full bg-slate-100 dark:bg-white/5 rounded-lg h-full p-2 relative overflow-hidden">
                                <div className="absolute bottom-0 left-0 right-0 h-full flex items-end justify-between px-2 pb-2 gap-1">
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[20%] group-hover:bg-[#bc1888] transition-colors duration-300"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[40%] group-hover:bg-[#bc1888] transition-colors duration-300 delay-75"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[35%] group-hover:bg-[#bc1888] transition-colors duration-300 delay-100"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[55%] group-hover:bg-[#bc1888] transition-colors duration-300 delay-150"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[50%] group-hover:bg-[#bc1888] transition-colors duration-300 delay-200"></div>
                                    <div className="w-full bg-slate-800 dark:bg-white rounded-sm h-[75%] bg-gradient-to-t from-[#e6683c] to-[#bc1888]"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-red-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-lg">
                                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path></svg>
                            </div>
                            <span className="inline-flex items-center gap-1 text-red-500 bg-black/5 dark:bg-red-500/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                <span className="material-symbols-outlined text-sm">north_east</span> 5%
                            </span>
                        </div>
                        <div className="mb-8 relative z-10">
                            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-1">
                                <CountUp
                                    end={metrics.subscribers}
                                    decimals={1}
                                    duration={2.5}
                                    suffix={metrics.subscribersSuffix}
                                    preserveValue={true}
                                />
                            </h3>
                            <p className="text-slate-500 text-sm font-medium">Subscribers</p>
                        </div>
                        <div className="h-24 flex items-end justify-between gap-1 relative z-10">
                            <div className="w-full bg-slate-100 dark:bg-white/5 rounded-lg h-full p-2 relative overflow-hidden">
                                <div className="absolute bottom-0 left-0 right-0 h-full flex items-end justify-between px-2 pb-2 gap-1">
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[40%] group-hover:bg-red-500 transition-colors duration-300"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[30%] group-hover:bg-red-500 transition-colors duration-300 delay-75"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[60%] group-hover:bg-red-500 transition-colors duration-300 delay-100"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[50%] group-hover:bg-red-500 transition-colors duration-300 delay-150"></div>
                                    <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-sm h-[80%] group-hover:bg-red-500 transition-colors duration-300 delay-200"></div>
                                    <div className="w-full bg-slate-800 dark:bg-white rounded-sm h-[90%] bg-red-600"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
