import {
  Route,
  Bot,
  Bell,
  Share2,
  Map,
  Star,
  Trophy,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Route,
    title: "Offline BFS Routing",
    description:
      "Find routes with up to 2 transfers using shortest-forward-span ranking. Works fully offline after first launch.",
    color: "bg-primary-100 text-primary-700",
  },
  {
    icon: Bot,
    title: "Burmese AI Assistant",
    description:
      "Chat in Burmese ('A ကနေ B ကို') and our NLP assistant extracts stops, fuzzy-resolves names via Myanmar Soundex, and finds routes.",
    color: "bg-primary-200 text-primary-800",
  },
  {
    icon: Bell,
    title: "Arrival Alerts",
    description:
      "Get vibration + Burmese TTS notifications when your bus nears your selected stop. Works in background with GPS polling.",
    color: "bg-primary-100 text-primary-700",
  },
  {
    icon: Map,
    title: "Live GPS Tracking",
    description:
      "Real-time position tracking on route map with auto-stop detection and trip progress bar.",
    color: "bg-primary-200 text-primary-800",
  },
  {
    icon: Share2,
    title: "Community Updates",
    description:
      "YBS New feed for real-time community bus updates (started, reached, road closed, delays). Upvote/downvote posts.",
    color: "bg-primary-100 text-primary-700",
  },
  {
    icon: Star,
    title: "Favorites & Personalization",
    description:
      "Save trips, favorite stops and routes, commute prediction cards, and recent search history.",
    color: "bg-primary-200 text-primary-800",
  },
  {
    icon: Trophy,
    title: "Leaderboard & Rewards",
    description:
      "Earn points for contributions, climb the community ranking, and redeem rewards. 3 badge tiers: Starter (0 pts) → Guide (200 pts) → Legend (1000 pts).",
    color: "bg-primary-100 text-primary-700",
  },
  {
    icon: Shield,
    title: "Fully Offline",
    description:
      "All routes and stops are bundled in-app and cached locally. No internet required for navigation.",
    color: "bg-primary-200 text-primary-800",
  },
];

export default function Features() {
  return (
    <section id="features" className="section bg-dark-950 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950 pointer-events-none"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-400 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-primary-500/20">
            <span className="w-1.5 h-1.5 bg-primary-400 rounded-full"></span>
            Core Features
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
            Powerful Features for <span className="text-primary-400">Yangon Commuters</span>
          </h2>
          <p className="text-lg text-dark-300 leading-relaxed">
            Everything you need to navigate Yangon&apos;s bus network — offline, with AI assistance, and community-powered updates.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-dark-900/50 backdrop-blur-sm rounded-3xl p-6 border border-white/5 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/5 hover:-translate-y-1 hover:border-primary-500/20"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 ${feature.color}`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-white mb-2 text-lg">{feature.title}</h3>
                <p className="text-sm text-dark-300 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
