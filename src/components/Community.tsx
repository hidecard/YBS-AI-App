import { Share2, ThumbsUp, Users, Award, TrendingUp } from "lucide-react";

const communityFeatures = [
  {
    icon: Share2,
    title: "YBS New Feed",
    description:
      "Real-time community bus updates (started, reached, road closed, delays) with route badges and type chips.",
    color: "bg-primary-100 text-primary-700",
  },
  {
    icon: ThumbsUp,
    title: "Voting System",
    description:
      "Upvote/downvote community updates with per-user vote tracking and aggregated scores.",
    color: "bg-primary-200 text-primary-800",
  },
  {
    icon: Users,
    title: "Post Updates",
    description:
      "Share live bus status via bottom sheet with type, stop, and notes. Auto-earns leaderboard points.",
    color: "bg-primary-100 text-primary-700",
  },
  {
    icon: Award,
    title: "Badge System",
    description:
      "3-tier progression: YBS Starter (0 pts) → YBS Guide (200 pts) → YBS Legend (1000 pts).",
    color: "bg-primary-200 text-primary-800",
  },
  {
    icon: TrendingUp,
    title: "Leaderboard",
    description:
      "Community ranking by contribution points with gold/silver/bronze styling for top 3.",
    color: "bg-primary-100 text-primary-700",
  },
];

export default function Community() {
  return (
    <section id="community" className="section bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-white to-dark-50/30 pointer-events-none"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-primary-100">
            <span className="w-1.5 h-1.5 bg-primary-500 rounded-full"></span>
            Community
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900 mb-6 tracking-tight">
            Community-Powered Updates
          </h2>
          <p className="text-lg text-dark-500 leading-relaxed">
            Join thousands of Yangon commuters sharing real-time bus updates, climbing the leaderboard, and earning rewards for contributing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {communityFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white rounded-3xl p-6 border border-dark-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/5 hover:-translate-y-1 hover:border-primary-100"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 hover:scale-110 ${feature.color}`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-dark-900 mb-2 text-lg">{feature.title}</h3>
                <p className="text-sm text-dark-500 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* <div className="bg-dark-900 rounded-3xl border border-dark-700 overflow-hidden shadow-2xl">
          <div className="bg-dark-800/50 px-4 py-3 border-b border-dark-700 flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-500/10 rounded-full flex items-center justify-center">
              <span className="text-primary-400 font-bold text-xs">YBS</span>
            </div>
            <span className="font-semibold text-white">YBS New Feed</span>
          </div>
          <div className="p-4 space-y-3">
            {[
              {
                route: "60",
                type: "started",
                color: "bg-primary-100 text-primary-800",
                stop: "Aung Mingalar Bus Stop",
                notes: "Bus 60 started from Aung Mingalar. On time.",
                time: "5 min ago",
                votes: 12,
              },
              {
                route: "73",
                type: "delay",
                color: "bg-primary-200 text-primary-900",
                stop: "Bogyoke Market",
                notes: "Bus 73 delayed by 10 mins due to traffic.",
                time: "12 min ago",
                votes: 8,
              },
              {
                route: "57",
                type: "reached",
                color: "bg-primary-100 text-primary-800",
                stop: "Sule Pagoda",
                notes: "Bus 57 just reached Sule Pagoda stop.",
                time: "18 min ago",
                votes: 15,
              },
            ].map((post, i) => (
              <div
                key={i}
                className="bg-dark-800/50 border border-dark-700 rounded-2xl p-3 transition-colors hover:bg-dark-700/50"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary-500 text-dark-900 rounded-xl flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {post.route}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${post.color}`}>
                        {post.type}
                      </span>
                      <span className="font-medium text-sm text-white">{post.stop}</span>
                    </div>
                    <p className="text-sm text-dark-300">{post.notes}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-dark-400">
                      <span>{post.time}</span>
                      <div className="flex items-center gap-1">
                        <ThumbsUp size={12} className="text-primary-400" />
                        <span>{post.votes}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
