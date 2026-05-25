/**
 * Creative catalog posters for infinite-scroll strips.
 * These stay as lazy poster images for speed; video/UGC cards show a play icon
 * and keep reel proportions without autoplaying remote video.
 */

import type { CatalogItem } from "@/types";

const img = (id: string, width = 900) =>
    `https://images.unsplash.com/photo-${id}?q=80&w=${width}&auto=format&fit=crop`;

/** Placeholder MP4s for future modal playback — not autoplayed in marquees. */
const SAMPLE_VIDEOS = [
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
];

export const staticCatalog: CatalogItem[] = [
    { id: "s1", type: "static", label: "Feed static", imageUrl: img("1542291026-7eec264c27ff"), videoUrl: null },
    { id: "s2", type: "static", label: "Offer post", imageUrl: img("1505740420928-5e560c06d30e"), videoUrl: null },
    { id: "s3", type: "static", label: "Catalogue", imageUrl: img("1523275335684-37898b6baf30"), videoUrl: null },
    { id: "s4", type: "static", label: "Headline-first", imageUrl: img("1522335789203-aabd1fc54bc9"), videoUrl: null },
    { id: "s5", type: "static", label: "Meta carousel", imageUrl: img("1526170375885-4d8ecf77b99f"), videoUrl: null },
    { id: "s6", type: "static", label: "Beauty launch", imageUrl: img("1522335789203-aabd1fc54bc9"), videoUrl: null },
    { id: "s7", type: "static", label: "Product hero", imageUrl: img("1572635196237-14b3f281503f"), videoUrl: null },
    { id: "s8", type: "static", label: "Split test A", imageUrl: img("1600185365483-26d7a4cc7519"), videoUrl: null },
    { id: "s9", type: "static", label: "Split test B", imageUrl: img("1515886657613-9f3515b0c78f"), videoUrl: null },
    { id: "s10", type: "static", label: "DTC launch", imageUrl: img("1526170375885-4d8ecf77b99f"), videoUrl: null },
];

const PRODUCT_VIDEO_POSTERS = [
    "1523275335684-37898b6baf30",
    "1505740420928-5e560c06d30e",
    "1542291026-7eec264c27ff",
    "1572635196237-14b3f281503f",
    "1600185365483-26d7a4cc7519",
    "1526170375885-4d8ecf77b99f",
    "1526170375885-4d8ecf77b99f",
    "1587825140708-dfaf72ae4b04",
];

export const videoCatalog: CatalogItem[] = PRODUCT_VIDEO_POSTERS.map((id, i) => ({
    id: `v${i + 1}`,
    type: "video" as const,
    label:
        [
            "Product reel",
            "Hook test",
            "Demo cutdown",
            "Launch video",
            "Scroll-stopper",
            "Offer reel",
            "Beauty motion",
            "Paid social cut",
        ][i] ?? `Video creative ${i + 1}`,
    imageUrl: img(id),
    videoUrl: SAMPLE_VIDEOS[i % SAMPLE_VIDEOS.length],
}));

export const aiUgcCatalog: CatalogItem[] = [
    { id: "u1", type: "ai-ugc", label: "Creator hook", imageUrl: img("1494790108377-be9c29b29330"), videoUrl: SAMPLE_VIDEOS[0] },
    { id: "u2", type: "ai-ugc", label: "Podcast style", imageUrl: img("1534528741775-53994a69daeb"), videoUrl: SAMPLE_VIDEOS[1] },
    { id: "u3", type: "ai-ugc", label: "Storytime", imageUrl: img("1527980965255-d3b416303d12"), videoUrl: SAMPLE_VIDEOS[2] },
    { id: "u4", type: "ai-ugc", label: "Hook test A", imageUrl: img("1500648767791-00dcc994a43e"), videoUrl: SAMPLE_VIDEOS[3] },
    { id: "u5", type: "ai-ugc", label: "Hook test B", imageUrl: img("1544005313-94ddf0286df2"), videoUrl: SAMPLE_VIDEOS[4] },
    { id: "u6", type: "ai-ugc", label: "Cold traffic", imageUrl: img("1517841905240-472988babdf9"), videoUrl: SAMPLE_VIDEOS[5] },
    { id: "u7", type: "ai-ugc", label: "TikTok native", imageUrl: img("1527980965255-d3b416303d12"), videoUrl: SAMPLE_VIDEOS[6] },
    { id: "u8", type: "ai-ugc", label: "Meta Reels", imageUrl: img("1506794778202-cad84cf45f1d"), videoUrl: SAMPLE_VIDEOS[7] },
];

export const heroCatalog: CatalogItem[] = [
    ...staticCatalog.slice(0, 6),
    ...videoCatalog.slice(0, 4).map((item) => ({ ...item, type: "video" as const })),
];

export const catalogByType = {
    static: staticCatalog,
    video: videoCatalog,
    "ai-ugc": aiUgcCatalog,
} as const;

export type CatalogTabId = keyof typeof catalogByType;

export const catalogTabs: { id: CatalogTabId; label: string }[] = [
    { id: "video", label: "Video Ads" },
    { id: "static", label: "Static Ads" },
    { id: "ai-ugc", label: "AI UGC Ads" },
];
