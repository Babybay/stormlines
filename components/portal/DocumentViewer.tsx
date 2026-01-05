"use client";

import { FileText, Lock } from "lucide-react";
import { useState } from "react";

interface DocumentViewerProps {
    type: string;
    url: string;
    title: string;
}

export function DocumentViewer({ type, url, title }: DocumentViewerProps) {
    const [isOverlayVisible, setIsOverlayVisible] = useState(true);

    // Prevention handlers
    const handleContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
    };

    return (
        <div
            className="border rounded-lg overflow-hidden bg-white dark:bg-zinc-900 shadow-sm relative select-none"
            onContextMenu={handleContextMenu}
        >
            <div className="p-4 border-b flex items-center justify-between bg-zinc-50 dark:bg-zinc-800/50">
                <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-zinc-500" />
                    <span className="font-medium text-sm">{title}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded">
                    <Lock className="w-3 h-3" />
                    <span>Read Only</span>
                </div>
            </div>

            <div className="relative h-[500px] w-full bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center">
                {/* Protection Overlay - Transparent but blocks direct drag/interactions if needed */}
                <div
                    className="absolute inset-0 z-10 bg-transparent"
                    onContextMenu={handleContextMenu}
                />

                {type === "PDF" ? (
                    <iframe
                        src={`${url}#toolbar=0&navpanes=0&scrollbar=0`}
                        className="w-full h-full"
                        style={{ pointerEvents: 'none' }} // Aggressive protection: disables all pointer events inside iframe
                    />
                ) : type === "IMAGE" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={url}
                        alt={title}
                        className="max-h-full max-w-full object-contain pointer-events-none select-none"
                    />
                ) : (
                    <div className="text-muted-foreground flex flex-col items-center">
                        <FileText className="w-12 h-12 mb-2 opacity-20" />
                        <p>Preview not available</p>
                    </div>
                )}
            </div>

            <div className="p-2 text-center text-xs text-muted-foreground bg-zinc-50 dark:bg-zinc-800/50 border-t">
                Protected Document - Downloading and Copying Disabled
            </div>
        </div>
    );
}
