import { Link } from "react-router-dom"
import { Instagram, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-700 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">TAMUPL</h3>
            <p className="text-muted-foreground text-sm">Built. Not. Bought.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/team" className="hover:text-accent transition">
                  Team
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-accent transition">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/join" className="hover:text-accent transition">
                  Join
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/sponsors" className="hover:text-accent transition">
                  Sponsors
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow</h4>
            <div className="flex gap-4">
              <a href="https://instagram.com" aria-label="Instagram" className="hover:text-accent transition">
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com" aria-label="Twitter" className="hover:text-accent transition">
                <Twitter size={20} />
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn" className="hover:text-accent transition">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-neutral-700 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Texas A&M Powerlifting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
