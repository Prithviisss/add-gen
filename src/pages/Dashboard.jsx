import { useState } from "react";
import { PlusIcon, Loader2, LayoutGrid, List, Sparkles } from "lucide-react";
import { dummyGenerations } from "../Assets/assets";
import ProjectCard from "../components/ProjectCard";
import { Link } from "react-router-dom";

const statusFilters = ["All", "Draft", "Published", "Generating"];

export default function Dashboard() {
    const [activeStatus, setActiveStatus] = useState("All");
    const [viewMode, setViewMode] = useState("grid"); // grid | list

    const filtered = dummyGenerations.filter((generation) => {
        if (activeStatus === "All") return true;
        if (activeStatus === "Generating") return generation.isGenerating;
        if (activeStatus === "Published") return generation.isPublished && !generation.isGenerating;
        if (activeStatus === "Draft") return !generation.isPublished && !generation.isGenerating;
        return true;
    });

    const stats = [
        {
            label: "Total Projects",
            value: dummyGenerations.length,
            color: "bg-purple-500",
            bg: "bg-purple-50 dark:bg-purple-950/30",
        },
        {
            label: "Published",
            value: dummyGenerations.filter((g) => g.isPublished).length,
            color: "bg-green-500",
            bg: "bg-green-50 dark:bg-green-950/30",
        },
        {
            label: "Generating",
            value: dummyGenerations.filter((g) => g.isGenerating).length,
            color: "bg-blue-500",
            bg: "bg-blue-50 dark:bg-blue-950/30",
        },
        {
            label: "Drafts",
            value: dummyGenerations.filter((g) => !g.isPublished && !g.isGenerating).length,
            color: "bg-slate-400",
            bg: "bg-slate-50 dark:bg-slate-800/30",
        },
    ];

    return (
        <div className="min-h-screen pt-28 pb-20 px-4 md:px-16 lg:px-24 xl:px-32">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-300 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-medium mb-4">
                            <Sparkles size={12} />
                            My Workspace
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                            Dashboard
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-2">
                            Manage and track all your AI-generated video ads.
                        </p>
                    </div>

                    <Link
                        to="/create"
                        onClick={() => scrollTo(0, 0)}
                        className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5 w-fit"
                    >
                        <PlusIcon size={18} />
                        Create New
                    </Link>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className={`p-5 rounded-2xl border border-slate-200 dark:border-slate-800 ${stat.bg}`}
                        >
                            <div className={`w-2 h-2 rounded-full ${stat.color} mb-2`} />
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                {stat.value}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Filters + View Toggle */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-2 flex-wrap">
                        {statusFilters.map((status) => (
                            <button
                                key={status}
                                onClick={() => setActiveStatus(status)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                                    ${activeStatus === status
                                        ? "bg-purple-600 text-white shadow-sm shadow-purple-500/30"
                                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>

                    {/* View Mode Toggle */}
                    <div className="flex items-center gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 w-fit">
                        <button
                            onClick={() => setViewMode("grid")}
                            className={`p-1.5 rounded-md transition ${viewMode === "grid" ? "bg-white dark:bg-slate-700 shadow-sm text-purple-600" : "text-slate-400 hover:text-slate-600"}`}
                        >
                            <LayoutGrid size={16} />
                        </button>
                        <button
                            onClick={() => setViewMode("list")}
                            className={`p-1.5 rounded-md transition ${viewMode === "list" ? "bg-white dark:bg-slate-700 shadow-sm text-purple-600" : "text-slate-400 hover:text-slate-600"}`}
                        >
                            <List size={16} />
                        </button>
                    </div>
                </div>

                {/* Content */}
                {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-slate-400">
                        <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
                            <Sparkles size={36} className="opacity-40" />
                        </div>
                        <p className="text-lg font-medium">No projects yet</p>
                        <p className="text-sm mt-1">Create your first AI video ad to get started</p>
                        <Link
                            to="/create"
                            onClick={() => scrollTo(0, 0)}
                            className="mt-6 flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white bg-purple-600 hover:bg-purple-700 transition"
                        >
                            <PlusIcon size={16} />
                            Create Now
                        </Link>
                    </div>
                ) : (
                    <div
                        className={`grid gap-6 ${
                            viewMode === "grid"
                                ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                                : "grid-cols-1"
                        }`}
                    >
                        {filtered.map((generation) => (
                            <ProjectCard key={generation.id} generation={generation} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
