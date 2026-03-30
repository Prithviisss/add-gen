import { useState } from "react";
import { SearchIcon, FilterIcon, Globe, Sparkles } from "lucide-react";
import { dummyGenerations } from "../Assets/assets";
import ProjectCard from "../components/ProjectCard";

const filterOptions = ["All", "9:16", "16:9", "1:1"];

export default function Community() {
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");

    // Only show published generations in community
    const publishedGenerations = dummyGenerations.filter((g) => g.isPublished);

    const filtered = dummyGenerations.filter((generation) => {
        const matchesSearch =
            generation.productName.toLowerCase().includes(search.toLowerCase()) ||
            generation.productDescription.toLowerCase().includes(search.toLowerCase());
        const matchesFilter =
            activeFilter === "All" || generation.aspectRatio === activeFilter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="min-h-screen pt-28 pb-20 px-4 md:px-16 lg:px-24 xl:px-32">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-300 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-medium mb-4">
                        <Globe size={12} />
                        Community Showcase
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                        Community Gallery
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">
                        Explore AI-generated video ads created by the community. Get inspired and share your own creations.
                    </p>
                </div>

                {/* Search + Filter */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
                    <div className="relative flex-1 max-w-md">
                        <SearchIcon
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                            type="text"
                            placeholder="Search by product name or description..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-sm"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <FilterIcon size={14} className="text-slate-400" />
                        <div className="flex items-center gap-1.5">
                            {filterOptions.map((option) => (
                                <button
                                    key={option}
                                    onClick={() => setActiveFilter(option)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                                        ${activeFilter === option
                                            ? "bg-purple-600 text-white shadow-sm shadow-purple-500/30"
                                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                                        }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6 mb-8 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                        <Sparkles size={14} className="text-purple-500" />
                        <span><strong className="text-slate-900 dark:text-white">{dummyGenerations.length}</strong> total creations</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Globe size={14} className="text-green-500" />
                        <span><strong className="text-slate-900 dark:text-white">{filtered.length}</strong> shown</span>
                    </div>
                </div>

                {/* Grid */}
                {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                        <SearchIcon size={48} className="mb-4 opacity-30" />
                        <p className="text-lg font-medium">No results found</p>
                        <p className="text-sm mt-1">Try adjusting your search or filter</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {filtered.map((generation) => (
                            <ProjectCard key={generation.id} generation={generation} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
