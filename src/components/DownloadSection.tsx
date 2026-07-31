import { Download, Smartphone, Shield, Mail, MapPin, Globe, CheckCircle } from "lucide-react";

const steps = [
  {
    step: "1",
    title: "Download APK",
    description:
      "Tap the download button below to get the latest YBS AI APK file (v3.1.3).",
  },
  {
    step: "2",
    title: "Install",
    description:
      "Open the downloaded file and tap 'Install'. You may need to allow installs from unknown sources.",
  },
  {
    step: "3",
    title: "Open & Go",
    description:
      "Launch the app. All routes are bundled offline — no setup required. Find your first route instantly.",
  },
];

const apkInfo = [
  { label: "Version", value: "3.1.3" },
  { label: "Size", value: "55 MB" },
  { label: "Platform", value: "Android 6.0+" },
  { label: "Architecture", value: "arm64-v8a, armeabi-v7a" },
];

export default function DownloadSection() {
  return (
    <section
      id="download"
      className="section bg-dark-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-dark-950 to-dark-950 pointer-events-none"></div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-400 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-primary-500/20">
          <span className="w-1.5 h-1.5 bg-primary-400 rounded-full"></span>
          Download
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
          Ready to Navigate Yangon?
        </h2>
        <p className="text-lg text-dark-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Download YBS AI now and start navigating Yangon&apos;s bus network with AI assistance, offline maps, and community updates.
        </p>

        <div className="bg-dark-900/50 backdrop-blur-xl rounded-3xl p-8 border border-dark-700/50 mb-10 shadow-2xl">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/ybs_aiV3.1.3.apk"
              download="ybs_aiV3.1.3.apk"
              className="btn-accent flex items-center justify-center gap-3 animate-glow"
            >
              <Download size={24} />
              <span>Download APK</span>
              <span className="text-sm bg-primary-400/20 px-2 py-0.5 rounded-full font-medium">(55 MB)</span>
            </a>
            {/* <a
              href="https://play.google.com/store/apps/details?id=com.ybs.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-dark-800/50 hover:bg-dark-700/50 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 border border-dark-600 hover:border-primary-500/30"
            >
              <Smartphone size={20} className="text-primary-400" />
              <span>Google Play</span>
            </a> */}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {apkInfo.map((info) => (
            <div key={info.label} className="bg-dark-900/50 backdrop-blur-xl rounded-2xl p-4 border border-dark-700/50">
              <div className="text-sm text-dark-400 mb-1">{info.label}</div>
              <div className="font-semibold text-white">{info.value}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {steps.map((step) => (
            <div key={step.step} className="flex flex-col items-center">
              <div className="w-12 h-12 bg-primary-500 text-dark-900 rounded-full flex items-center justify-center font-bold text-lg mb-5 shadow-lg shadow-primary-500/30">
                {step.step}
              </div>
              <h3 className="font-bold text-lg text-white mb-2">{step.title}</h3>
              <p className="text-sm text-dark-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-dark-400">
          <Shield size={16} className="text-primary-400" />
          <span>Verified APK • No malware • Open source</span>
          <CheckCircle size={16} className="text-primary-400" />
        </div>
      </div>
    </section>
  );
}
