import { useState, useRef } from "react";
import { UploadCloudIcon, XCircleIcon, Loader2, Sparkles, ImageIcon } from "lucide-react";

const aspectRatios = [
    { label: "Square", value: "1:1", icon: "⬛" },
    { label: "Portrait", value: "9:16", icon: "📱" },
    { label: "Landscape", value: "16:9", icon: "🖥️" },
];

export default function Create() {
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [aspectRatio, setAspectRatio] = useState("9:16");
    const [targetLength, setTargetLength] = useState(10);
    const [isGenerating, setIsGenerating] = useState(false);
    const [formData, setFormData] = useState({
        projectName: "",
        productName: "",
        productDescription: "",
    });
    const fileInputRef = useRef(null);

    const handleFileChange = (files) => {
        if (!files) return;
        const newFiles = Array.from(files).filter((f) =>
            f.type.startsWith("image/") || f.type.startsWith("video/")
        );
        const withPreviews = newFiles.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
            type: file.type.startsWith("image/") ? "image" : "video",
        }));
        setUploadedFiles((prev) => [...prev, ...withPreviews].slice(0, 5));
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFileChange(e.dataTransfer.files);
    };

    const removeFile = (index) => {
        setUploadedFiles((prev) => {
            const updated = [...prev];
            URL.revokeObjectURL(updated[index].preview);
            updated.splice(index, 1);
            return updated;
        });
    };

    const handleInputChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleGenerate = async () => {
        if (!formData.productName || !formData.productDescription) return;
        setIsGenerating(true);
        // Placeholder for actual generation
        await new Promise((r) => setTimeout(r, 3000));
        setIsGenerating(false);
    };

    return (
        <div className="min-h-screen pt-28 pb-20 px-4 md:px-16 lg:px-24 xl:px-32">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-300 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-medium mb-4">
                        <Sparkles size={12} />
                        AI-Powered Generation
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                        Create Your Ad Video
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">
                        Upload product images, describe your product, and let AI generate a stunning short video ad.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column - Upload + Aspect Ratio */}
                    <div className="space-y-6">
                        {/* Upload Zone */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Product Images / Videos
                            </label>
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={handleDrop}
                                className={`relative flex flex-col items-center justify-center border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 p-8 min-h-48
                                    ${isDragging
                                        ? "border-purple-500 bg-purple-50 dark:bg-purple-950/30 scale-[1.01]"
                                        : "border-slate-300 dark:border-slate-700 hover:border-purple-400 dark:hover:border-purple-600 bg-slate-50 dark:bg-slate-900/50"
                                    }`}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*,video/*"
                                    multiple
                                    className="hidden"
                                    onChange={(e) => handleFileChange(e.target.files)}
                                />
                                <div className="flex flex-col items-center gap-3 text-center pointer-events-none">
                                    <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/40">
                                        <UploadCloudIcon size={28} className="text-purple-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Click or drag files here
                                        </p>
                                        <p className="text-xs text-slate-400 mt-1">
                                            Images & videos supported · Up to 5 files
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* File Previews */}
                            {uploadedFiles.length > 0 && (
                                <div className="flex flex-wrap gap-3 mt-4">
                                    {uploadedFiles.map((file, index) => (
                                        <div key={index} className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 group">
                                            {file.type === "image" ? (
                                                <img src={file.preview} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <video src={file.preview} className="w-full h-full object-cover" />
                                            )}
                                            <button
                                                onClick={() => removeFile(index)}
                                                className="absolute top-1 right-1 text-white bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition"
                                            >
                                                <XCircleIcon size={18} />
                                            </button>
                                        </div>
                                    ))}
                                    {uploadedFiles.length < 5 && (
                                        <button
                                            onClick={() => fileInputRef.current?.click()}
                                            className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center hover:border-purple-400 transition"
                                        >
                                            <ImageIcon size={22} className="text-slate-400" />
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Aspect Ratio */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                                Aspect Ratio
                            </label>
                            <div className="grid grid-cols-3 gap-3">
                                {aspectRatios.map((ratio) => (
                                    <button
                                        key={ratio.value}
                                        onClick={() => setAspectRatio(ratio.value)}
                                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 font-medium text-sm
                                            ${aspectRatio === ratio.value
                                                ? "border-purple-500 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400"
                                                : "border-slate-200 dark:border-slate-700 hover:border-purple-300 dark:hover:border-purple-700 text-slate-600 dark:text-slate-400"
                                            }`}
                                    >
                                        <span className="text-2xl">{ratio.icon}</span>
                                        <span>{ratio.label}</span>
                                        <span className="text-xs text-slate-400">{ratio.value}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Target Length */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Target Length: <span className="text-purple-500 font-semibold">{targetLength}s</span>
                            </label>
                            <input
                                type="range"
                                min={5}
                                max={60}
                                step={5}
                                value={targetLength}
                                onChange={(e) => setTargetLength(Number(e.target.value))}
                                className="w-full h-2 rounded-full accent-purple-600 cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-slate-400 mt-1">
                                <span>5s</span>
                                <span>60s</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Form */}
                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Project Name
                            </label>
                            <input
                                type="text"
                                name="projectName"
                                value={formData.projectName}
                                onChange={handleInputChange}
                                placeholder="e.g. Summer Sneaker Campaign"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Product Name <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                name="productName"
                                value={formData.productName}
                                onChange={handleInputChange}
                                placeholder="e.g. Air Max 2024"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Product Description <span className="text-red-400">*</span>
                            </label>
                            <textarea
                                name="productDescription"
                                value={formData.productDescription}
                                onChange={handleInputChange}
                                rows={5}
                                placeholder="Describe your product, target audience, key selling points, mood/tone of the ad..."
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition resize-none"
                            />
                        </div>

                        {/* Tips */}
                        <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
                            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 mb-1">💡 Tips for better results</p>
                            <ul className="text-xs text-blue-600 dark:text-blue-400 space-y-1 list-disc list-inside">
                                <li>Upload high-quality product photos from multiple angles</li>
                                <li>Be specific about the mood and tone of your ad</li>
                                <li>Mention your target audience for tailored content</li>
                            </ul>
                        </div>

                        {/* Generate Button */}
                        <button
                            onClick={handleGenerate}
                            disabled={isGenerating || !formData.productName || !formData.productDescription}
                            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5"
                        >
                            {isGenerating ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    Generating your video ad...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={20} />
                                    Generate Video Ad
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
