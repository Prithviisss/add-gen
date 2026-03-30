import { useRef, useState } from "react";
import { MoreHorizontal, Eye, Download, Trash2, Clock, CheckCircle, Loader2 } from "lucide-react";

export default function ProjectCard({ generation }) {
    const videoRef = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);

    const handleMouseEnter = () => {
        if (videoRef.current && generation.generatedVideo) {
            videoRef.current.play().catch(() => {});
        }
    };

    const handleMouseLeave = () => {
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };

    const getStatusBadge = () => {
        if (generation.isGenerating) {
            return (
                <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Loader2 size={10} className="animate-spin" />
                    Generating
                </span>
            );
        }
        if (generation.isPublished) {
            return (
                <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                    <CheckCircle size={10} />
                    Published
                </span>
            );
        }
        return (
            <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-slate-500/20 text-slate-400 border border-slate-500/30">
                <Clock size={10} />
                Draft
            </span>
        );
    };

    return (
        <div className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm hover:shadow-xl dark:hover:shadow-purple-900/20 transition-all duration-300">
            {/* Video / Image Preview */}
            <div
                className="relative overflow-hidden bg-slate-100 dark:bg-slate-800"
                style={{
                    aspectRatio:
                        generation.aspectRatio === "9:16"
                            ? "9/16"
                            : generation.aspectRatio === "16:9"
                            ? "16/9"
                            : "1/1",
                    maxHeight: "260px",
                }}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {generation.generatedVideo ? (
                    <video
                        ref={videoRef}
                        src={generation.generatedVideo}
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        poster={generation.generatedImage}
                    />
                ) : (
                    <img
                        src={generation.generatedImage}
                        alt={generation.productName}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                )}

                {/* Aspect Ratio Badge */}
                <div className="absolute top-2 left-2 text-xs px-2 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-sm">
                    {generation.aspectRatio}
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Card Body */}
            <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-slate-900 dark:text-white truncate">
                            {generation.productName}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {generation.productDescription}
                        </p>
                    </div>
                    {/* Status */}
                    {getStatusBadge()}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={12} />
                        <span>{new Date(generation.createdAt).toLocaleDateString()}</span>
                    </div>

                    {/* Actions */}
                    <div className="relative">
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-500 dark:text-slate-400"
                        >
                            <MoreHorizontal size={16} />
                        </button>

                        {menuOpen && (
                            <>
                                {/* Backdrop */}
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setMenuOpen(false)}
                                />
                                <div className="absolute right-0 bottom-8 z-20 w-36 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
                                    <button className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                                        <Eye size={14} />
                                        View
                                    </button>
                                    <button className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                                        <Download size={14} />
                                        Download
                                    </button>
                                    <button className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition">
                                        <Trash2 size={14} />
                                        Delete
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
