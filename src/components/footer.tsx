import Link from "next/link";
import { Phone, Mail, MapPin, Globe, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold">M</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">MaRA</h3>
                <p className="text-sm text-slate-400">Manam Resettlement Authority</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              A statutory authority established by the Government of Papua New Guinea to facilitate
              permanent, safe, and dignified resettlement for Manam Island communities.
            </p>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p>Manam Resettlement Authority</p>
                  <p>P.O. Box [Number]</p>
                  <p>Madang, Papua New Guinea</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-sm">+675 [Phone Number]</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-sm">info@mara.gov.pg</span>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-blue-400 mt-0.5" />
                <div className="text-sm">
                  <p>Monday - Friday</p>
                  <p>8:00 AM - 4:30 PM (PNG Time)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Quick Links</h4>
            <nav className="space-y-2">
              <Link href="/about" className="block text-sm hover:text-white transition-colors">
                About MaRA
              </Link>
              <Link href="/resettlement" className="block text-sm hover:text-white transition-colors">
                Resettlement Plan
              </Link>
              <Link href="/progress" className="block text-sm hover:text-white transition-colors">
                Progress Dashboard
              </Link>
              <Link href="/documents" className="block text-sm hover:text-white transition-colors">
                Documents & Policies
              </Link>
              <Link href="/news" className="block text-sm hover:text-white transition-colors">
                News & Updates
              </Link>
              <Link href="/partners" className="block text-sm hover:text-white transition-colors">
                Partners & Donors
              </Link>
              <Link href="/help" className="block text-sm hover:text-white transition-colors">
                FAQs & Help
              </Link>
            </nav>
          </div>

          {/* Emergency & Support */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Emergency & Support</h4>
            <div className="space-y-3">
              <div className="p-3 bg-red-900/20 border border-red-800 rounded-lg">
                <p className="text-sm font-medium text-red-300">Emergency Hotline</p>
                <p className="text-lg font-semibold text-red-200">+675 [Emergency Number]</p>
                <p className="text-xs text-red-400">24/7 for urgent resettlement issues</p>
              </div>
              <div className="p-3 bg-blue-900/20 border border-blue-800 rounded-lg">
                <p className="text-sm font-medium text-blue-300">Resettlement Desk</p>
                <p className="text-sm text-blue-200">resettlement@mara.gov.pg</p>
                <p className="text-xs text-blue-400">For general inquiries and support</p>
              </div>
            </div>
          </div>
        </div>

        <div className="my-8 h-px bg-slate-700"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-slate-400">
            <p>© {new Date().getFullYear()} Manam Resettlement Authority. All rights reserved.</p>
            <p>Established under the Manam Resettlement Authority Act 2016</p>
          </div>

          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="text-sm text-slate-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/accessibility" className="text-sm text-slate-400 hover:text-white transition-colors">
              Accessibility
            </Link>
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <Globe className="h-4 w-4" />
              <span>English | Tok Pisin</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
