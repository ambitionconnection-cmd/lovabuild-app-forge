import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Compass, Package, Gift, Eye, Shield, Lightbulb, Printer } from "lucide-react";

type Item = { title: string; text: string };
type Section = { heading: string; items: Item[] };
type Tab = { value: string; label: string; icon: typeof Compass; intro: string; sections: Section[]; tips: string[] };

const tabs: Tab[] = [
  {
    value: "navigation",
    label: "Navigation",
    icon: Compass,
    intro: "The dashboard is organised into six groups in the left sidebar. The stats cards at the top always show live totals for brands, shops and locked accounts.",
    sections: [
      {
        heading: "Sidebar groups",
        items: [
          { title: "Security", text: "Locked Accounts, Locked IPs and the Audit Log." },
          { title: "Content", text: "Brands, Shops, Drops, Calendar, Spot Moderation, Approved Posts, Brand Requests, Featured Brand, Collections." },
          { title: "Communications", text: "Contact Messages, Email Analytics, Email Notifications, Scheduled Exports." },
          { title: "Media", text: "Media Library and Image Archive." },
          { title: "Growth", text: "Ambassador Codes and Street Promoters." },
          { title: "Data", text: "Visitor Analytics, User Analytics, Shop This Fit, Data Exports." },
        ],
      },
      {
        heading: "Suggested daily routine",
        items: [
          { title: "1. Check the notification banner", text: "It flags pending items (new posts, messages, brand requests) — click to jump straight there." },
          { title: "2. Clear moderation", text: "Spot Moderation, then Brand Requests, then Contact Messages." },
          { title: "3. Review growth", text: "Open Street Promoters to check today's visits and payouts against the daily cap." },
          { title: "4. Glance at security", text: "Locked Accounts / Locked IPs for anything suspicious." },
        ],
      },
    ],
    tips: ["Use the collapse button at the top-left to hide the sidebar on small screens.", "The ← arrow returns to the More page."],
  },
  {
    value: "content",
    label: "Content",
    icon: Package,
    intro: "Everything users see on the map and in the feeds is managed here.",
    sections: [
      {
        heading: "Brands & Shops",
        items: [
          { title: "Brands", text: "Edit name, tier (Established / Emerging), country, website, Instagram and logo. Every active brand needs at least one valid external link." },
          { title: "Shops", text: "Edit address, category, linked brand, unique-brand flag and West Indies flag. Coordinates must have 8+ decimal places (meter-level accuracy)." },
          { title: "1. Filter the list", text: "Choose city, country, category and status, then use No logo, No official website, No Instagram or No category. Brand city filters use their linked shop locations." },
          { title: "2. Select & export", text: "Tick individual rows or Select all filtered, then Export CSV. Without a selection, all filtered rows export. Filters reset the selection. Files include stable IDs and slugs, and UTF-8 BOM keeps accents and Asian scripts readable in Excel." },
          { title: "3. Edit your CSV", text: "Keep id or an existing slug to update a record. Only supplied, non-empty cells overwrite values: blanks never erase data. TRUE and FALSE both apply. Unmatched IDs/slugs create new records; new shops need name, address, city, country and 8-decimal coordinates. brand_name must match an existing brand." },
          { title: "4. Preview & confirm", text: "Select CSV File under the list. Check new / updated / errors totals, CSV row numbers, values to write and error reasons. Invalid rows cannot be applied. Choose valid rows, Review & apply, then Confirm & apply. Nothing is written before confirmation; successful rows are marked Applied and cannot be re-applied." },
          { title: "Data Health", text: "At the top of Shops, each city shows active shops, missing logos, missing websites, missing categories, low-precision or missing coordinates and shops sharing an address. Click any number to reset other filters and see exactly those active shops. Shared addresses are compared within the same city and country; they are not necessarily duplicates." },
          { title: "Coordinate precision", text: "The database stores coordinates at 8 decimal places. Trailing zeroes are valid and are included in shop exports; shorter JSON display does not indicate lost precision. CSV coordinates must supply at least 8 decimals." },
          { title: "Images", text: "Upload logos to storage — never paste hotlinked Google Maps or Instagram image URLs." },
        ],
      },
      {
        heading: "Curation",
        items: [
          { title: "Featured Brand", text: "Choose which brand appears in the spotlight banner." },
          { title: "Collections", text: "Build curated shop trails users can follow." },
          { title: "Brand Requests", text: "Designers and users request brands to be added — approve or dismiss." },
          { title: "Drops & Calendar", text: "Legacy scheduling tools; the Hot feed is the main discovery surface now." },
        ],
      },
    ],
    tips: ["Logo priority on the map: brand logo → shop logo → shop image → fallback marker.", "A shop with no category won't appear in category filters — always set one."],
  },
  {
    value: "growth",
    label: "Growth",
    icon: Gift,
    intro: "Two tools to grow the user base: Ambassador Codes (free Pro access) and Street Promoters (paid flyer teams).",
    sections: [
      {
        heading: "Ambassador Codes — how they work",
        items: [
          { title: "What", text: "Codes in the format FLYAF-XXXXXXXX that unlock FLYAF Pro without payment." },
          { title: "Create", text: "Growth → Ambassador Codes. Choose how many codes (batch), Pro duration in days or permanent, and max uses per code." },
          { title: "Single-use vs shared", text: "Max uses = 1 for a personal VIP gift; a higher number for a code shared with an audience (e.g. an influencer post)." },
          { title: "Redeem", text: "The user enters the code on the Redeem Code card in the app; Pro activates instantly." },
          { title: "Track", text: "The list shows uses vs max uses. Deactivate a code at any time to stop new redemptions." },
        ],
      },
      {
        heading: "Street Promoters — how they work",
        items: [
          { title: "1. Create a promoter", text: "Growth → Street Promoters → Open dashboard → add name, city and a unique code (e.g. SOHO_MARCUS)." },
          { title: "2. Share the link / QR", text: "Each promoter gets flyaf.app/ref/CODE and a printable QR code for their flyers." },
          { title: "3. Visits are tracked", text: "A visit counts once per person per 24h (session + anonymised IP). It becomes 'qualified' when the visitor stays long enough on the page." },
          { title: "4. Sign-ups are credited", text: "First referral wins: a user is credited to the first promoter whose link they used, forever." },
          { title: "5. Payout", text: "Qualified visits × visit rate + sign-ins during the campaign × sign-in rate + later sign-ins × post-campaign rate, limited by the daily cap (e.g. £0.50 / £1.00 / £0.20, £20 cap)." },
          { title: "6. Results link", text: "Send the promoter flyaf.app/results/CODE — they see their own stats live without logging in." },
        ],
      },
    ],
    tips: ["Set campaign start/end dates before printing flyers so sign-ins are paid at the right rate.", "Visits over the daily cap are still recorded but marked 'capped' and not paid."],
  },
  {
    value: "moderation",
    label: "Moderation",
    icon: Eye,
    intro: "Keep user content clean and monetised.",
    sections: [
      {
        heading: "Street Spotted",
        items: [
          { title: "Spot Moderation", text: "Approve or reject outfit photos submitted by users. Only approved posts appear in the Hot feed." },
          { title: "Approved Posts", text: "Edit captions/tags and attach Shop This Fit buy links (StockX, GOAT)." },
          { title: "Shop This Fit", text: "Data → Shop This Fit shows clicks on those affiliate links." },
        ],
      },
      {
        heading: "Media",
        items: [
          { title: "Media Library", text: "All uploaded images in one place." },
          { title: "Image Archive", text: "Images older than 6 months are archived to keep storage lean; restore when needed." },
        ],
      },
    ],
    tips: ["Reject posts showing faces of minors, private addresses or offensive content.", "Contact Messages: mark as resolved after replying so the banner stays accurate."],
  },
  {
    value: "security",
    label: "Security & Data",
    icon: Shield,
    intro: "Protect accounts and get data out of the app.",
    sections: [
      {
        heading: "Security",
        items: [
          { title: "Locked Accounts", text: "Accounts locked after repeated failed sign-ins. Unlock with one click once verified." },
          { title: "Locked IPs", text: "Blocked network addresses. Remove a block if a genuine user is affected." },
          { title: "Audit Log", text: "Permanent record of sensitive actions, filterable by date, downloadable as CSV." },
        ],
      },
      {
        heading: "Data",
        items: [
          { title: "Visitor Analytics", text: "Visitors by country, device, top cities and pages." },
          { title: "User Analytics", text: "Registrations, retention and Pro subscribers." },
          { title: "Data Exports / Scheduled Exports", text: "Download CSV/JSON on demand or schedule regular exports by email." },
          { title: "Shop action tracking", text: "shop_opened, shop_website_clicked, shop_directions_clicked and shop_added_to_route are recorded in app_events with only shop_id, city and the existing session ID. No user identity is attached to these events. They also reach built-in event tracking; no new dashboard was added." },
          { title: "Email Analytics / Notifications", text: "Delivery stats and which admin alerts you receive." },
        ],
      },
    ],
    tips: ["Admin access is granted only through the roles table — never share admin sign-ins.", "Export data before any big bulk edit as a backup."],
  },
];

export function AdminGuide() {
  return (
    <div className="space-y-4 print:text-black">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Admin Tutorial</h2>
          <p className="text-sm text-muted-foreground">Everything an administrator can see and do — for new admins and as a refresher.</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => window.print()} className="print:hidden">
          <Printer className="h-4 w-4 mr-2" /> Print
        </Button>
      </div>
      <Tabs defaultValue="navigation">
        <TabsList className="flex flex-wrap h-auto print:hidden">
          {tabs.map((t) => (
            <TabsTrigger key={t.value} value={t.value} className="gap-1.5">
              <t.icon className="h-4 w-4" /> {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((t) => (
          <TabsContent key={t.value} value={t.value} className="space-y-4 mt-4">
            <p className="text-sm text-muted-foreground">{t.intro}</p>
            {t.sections.map((s) => (
              <Card key={s.heading}>
                <CardHeader className="pb-3"><CardTitle className="text-base">{s.heading}</CardTitle></CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2">
                  {s.items.map((i) => (
                    <div key={i.title} className="rounded-md border border-border/60 p-3">
                      <p className="font-semibold text-sm text-[#c48e19]">{i.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">{i.text}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
            <Card className="border-[#c48e19]/40">
              <CardContent className="pt-4 space-y-2">
                <Badge variant="outline" className="gap-1 border-[#c48e19] text-[#c48e19]"><Lightbulb className="h-3 w-3" /> Pro tips</Badge>
                <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                  {t.tips.map((tip) => <li key={tip}>{tip}</li>)}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
