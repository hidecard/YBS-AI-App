import { Download, Mail, MapPin, Globe, Shield, Smartphone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark-950 text-dark-300 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold text-primary-400 tracking-tight">YBS AI</span>
              <span className="text-xs text-dark-500">v3.1.3</span>
            </div>
            <p className="text-sm text-dark-400 mb-6 leading-relaxed">
              Offline-first Yangon bus navigation with Burmese-language AI assistance, community updates, and live arrival alerts.
            </p>
            <a
              href="/ybs_aiV3.1.3.apk"
              download="ybs_aiV3.1.3.apk"
              className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-400 text-dark-900 font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:-translate-y-0.5 text-sm"
            >
              <Download size={18} />
              Download APK (55 MB)
            </a>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/features" className="text-dark-400 hover:text-primary-400 transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/screenshots" className="text-dark-400 hover:text-primary-400 transition-colors">
                  Screenshots
                </Link>
              </li>
              <li>
                <Link href="/community" className="text-dark-400 hover:text-primary-400 transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link href="/download" className="text-dark-400 hover:text-primary-400 transition-colors">
                  Download
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Support</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:support@ybsai.dev"
                  className="text-dark-400 hover:text-primary-400 transition-colors flex items-center gap-2"
                >
                  <Mail size={16} />
                  support@ybsai.dev
                </a>
              </li>
              <li className="flex items-center gap-2 text-dark-400">
                <Shield size={16} />
                <span>Privacy Policy</span>
              </li>
              <li className="flex items-center gap-2 text-dark-400">
                <Smartphone size={16} />
                <span>Android 6.0+</span>
              </li>
              <li className="flex items-center gap-2 text-dark-400">
                <MapPin size={16} />
                <span>Built in Yangon, Myanmar</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-dark-500">
            © 2026 YBS AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-dark-500">
            <span>Offline • No Ads • Open Source</span>
            <a
              href="https://github.com/ybs-ai/ybs-ai"
              className="text-dark-400 hover:text-primary-400 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
