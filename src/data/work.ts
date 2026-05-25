import type { WorkProject } from "@/types";

const cover = (id: string, width = 1600) =>
    `https://images.unsplash.com/photo-${id}?q=80&w=${width}&auto=format&fit=crop`;

export const workProjects: WorkProject[] = [
    {
        id: "01",
        slug: "ethereal-beauty",
        title: "Balissima Night Mask",
        client: "Balissima",
        industry: "Beauty",
        services: ["ugc", "static"],
        excerpt: "A premium launch system for an overnight collagen mask.",
        challenge:
            "A new skincare product needed to feel premium before it had customer proof.",
        approach:
            "We built soft product worlds, ritual-led hooks, and clean offer statics around overnight renewal.",
        output: "18 static ads, 6 AI UGC hooks, 4 launch story frames",
        platform: "Meta launch ads, Instagram stories, TikTok cold traffic",
        result: "3.2x ROAS with 2,500+ qualified leads in the first 30 days.",
        metrics: [
            { value: "3.2x", label: "ROAS" },
            { value: "2,500+", label: "Qualified leads" },
        ],
        coverImage: cover("1522335789203-aabd1fc54bc9"),
        gallery: [
            cover("1585386959984-a41552231658"),
            cover("1596462502278-27bfd4033486"),
            cover("1572635196237-14b3f281503f"),
            cover("1556228578-8c89e6adf883"),
        ],
    },
    {
        id: "02",
        slug: "urban-threads",
        title: "Street Cast Drop",
        client: "Urban Threads",
        industry: "Fashion",
        services: ["ugc", "product-video"],
        excerpt: "Street-level video hooks for a fashion drop losing momentum.",
        challenge:
            "The brand had strong product, but polished studio ads were no longer earning attention.",
        approach:
            "We shifted into street-cast frames, creator-style try-ons, and blunt first-three-second hooks.",
        output: "12 UGC-style videos, 20 statics, 5 cutdown edits",
        platform: "Meta reels, TikTok native, retargeting statics",
        result: "47% CTR lift and a 2.1x improvement in acquisition cost.",
        metrics: [
            { value: "47%", label: "CTR lift" },
            { value: "2.1x", label: "CAC improvement" },
        ],
        coverImage: cover("1441986300917-64674bd600d8"),
        gallery: [
            cover("1490481651871-ab68de25d43d"),
            cover("1509631179647-0177331693ae"),
            cover("1515886657613-9f3515b0c78f"),
            cover("1529139574466-a303027c1d8b"),
        ],
    },
    {
        id: "03",
        slug: "daily-ritual",
        title: "Morning Ritual System",
        client: "Daily Ritual",
        industry: "Health",
        services: ["product-video", "static"],
        excerpt: "Lifestyle-first creative for a supplement brand that needed trust.",
        challenge:
            "The offer needed to communicate routine and credibility without leaning on medical claims.",
        approach:
            "We framed the product through morning rituals, clear benefit hierarchy, and simple proof-led edits.",
        output: "8 product videos, 16 statics, 6 testimonial-style scripts",
        platform: "Meta prospecting, TikTok hooks, email creative",
        result: "62% conversion-rate lift with a 4.1x ROAS creative set.",
        metrics: [
            { value: "62%", label: "CVR lift" },
            { value: "4.1x", label: "ROAS" },
        ],
        coverImage: cover("1571019613454-1cb2f99b2d8b"),
        gallery: [
            cover("1512621776951-a57141f2eefd"),
            cover("1526170375885-4d8ecf77b99f"),
            cover("1498837167922-ddd27525d352"),
            cover("1544367567-0f2fcb009e0b"),
        ],
    },
    {
        id: "04",
        slug: "pulse-apparel",
        title: "Performance Launch Matrix",
        client: "Pulse Apparel",
        industry: "Fashion",
        services: ["ugc", "static", "product-video"],
        excerpt: "A high-energy launch matrix for a new activewear capsule.",
        challenge:
            "The campaign had to compete with established activewear brands on a tighter launch window.",
        approach:
            "We built a split-test map across movement, material proof, creator POV, and direct offer angles.",
        output: "40 static and motion ads, 3 launch videos, 4 audience routes",
        platform: "Meta Advantage+, Google Shopping, paid social retargeting",
        result: "5.0x ROAS and $180k attributed revenue in launch month.",
        metrics: [
            { value: "5.0x", label: "Launch month ROAS" },
            { value: "$180k", label: "Revenue, month 1" },
        ],
        coverImage: cover("1542291026-7eec264c27ff"),
        gallery: [
            cover("1461896836934-ffe607ba8211"),
            cover("1515886657613-9f3515b0c78f"),
            cover("1517838277536-f5f99be501cd"),
            cover("1539185441755-769473a23570"),
        ],
    },
    {
        id: "05",
        slug: "glow-kitchen",
        title: "Fresh Prep Social Kit",
        client: "Glow Kitchen",
        industry: "Food",
        services: ["photoshoot", "social"],
        excerpt: "Product photography and ready-to-post creative for a DTC food launch.",
        challenge:
            "The brand needed enough visual depth to launch ads, socials, and product pages at once.",
        approach:
            "We paired bright ingredient-led photography with social templates built around appetite and speed.",
        output: "30 product shots, 20 social posts, 10 paid static variants",
        platform: "Meta launch ads, Instagram reels, product detail pages",
        result: "2.8x launch ROAS with an 18% CTR on the top static.",
        metrics: [
            { value: "2.8x", label: "Launch ROAS" },
            { value: "18%", label: "Top static CTR" },
        ],
        coverImage: cover("1526170375885-4d8ecf77b99f"),
        gallery: [
            cover("1546069901-ba9599a7e63c"),
            cover("1504674900247-0877df9cc836"),
            cover("1498837167922-ddd27525d352"),
            cover("1476224203421-9ac39bcb3327"),
        ],
    },
    {
        id: "06",
        slug: "nova-tech",
        title: "AI Product Demo Suite",
        client: "Nova Tech",
        industry: "Tech",
        services: ["product-video", "static"],
        excerpt: "Short AI-assisted demos for a hardware launch with complex features.",
        challenge:
            "The product needed a fast explanation layer without slowing the ad down.",
        approach:
            "We used AI-assisted product scenes, motion callouts, and voiceover scripts built for clarity.",
        output: "8 product videos, 12 statics, 5 motion callout templates",
        platform: "YouTube Shorts, Meta, TikTok, launch landing page",
        result: "41% lower CPA than the previous creative batch, with 3.5x ROAS.",
        metrics: [
            { value: "41%", label: "Lower CPA" },
            { value: "3.5x", label: "ROAS" },
        ],
        coverImage: cover("1587825140708-dfaf72ae4b04"),
        gallery: [
            cover("1516321318423-f06f85e504b3"),
            cover("1498050108023-c5249f4df085"),
            cover("1518770660439-4636190af475"),
            cover("1550009158-9ebf69173e03"),
        ],
    },
];

export const serviceCategoryLabels: Record<
    WorkProject["services"][number],
    string
> = {
    ugc: "AI Creative Campaigns",
    "product-video": "AI Video Creatives",
    static: "Static Ads",
    photoshoot: "Product Photoshoot",
    social: "Social Posts & Carousels",
};

export const industries = [
    ...new Set(workProjects.map((p) => p.industry)),
].sort();
