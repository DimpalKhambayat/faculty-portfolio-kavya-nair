import { ArrowUp, ExternalLink } from 'lucide-react';
import { NAV_ITEMS, type NavSectionId } from '../data/profileData';

interface FooterProps {
  onNavigate: (id: NavSectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#302B28] text-[#F8F3EC] pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F8F3EC]/15">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-2xl font-semibold text-[#FFFFFF]">
              Ms. Kavya Nair
            </p>
            <p className="text-sm text-[#F8F3EC]/80 leading-relaxed max-w-sm">
              Assistant Professor – Computer Engineering at Asterion Institute of
              Technology (fictional institution).
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#FFFFFF]">
              Project Attribution
            </h3>
            <div className="space-y-2.5 text-sm text-[#F8F3EC]/85">
              <p>
                <span className="text-[#A5B49B]">Developed by:</span> Dimpal Khambayat
              </p>
              <div>
                <p className="text-[#A5B49B] text-xs mb-0.5">Personal Portfolio</p>
                <a
                  href="https://dimpalkhambayat.github.io/dimpal-portfolio-website/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#FFFFFF] underline decoration-[#B86F52] underline-offset-4 hover:text-[#A5B49B] transition-colors break-all"
                >
                  <span>dimpalkhambayat.github.io/dimpal-portfolio-website</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
              <div>
                <p className="text-[#A5B49B] text-xs mb-0.5">Incubation Centre</p>
                <a
                  href="https://dypcoeiincubationcentre.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#FFFFFF] underline decoration-[#B86F52] underline-offset-4 hover:text-[#A5B49B] transition-colors"
                >
                  <span>DYPCOEI Incubation Centre</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#FFFFFF]">Quick Navigation</h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#F8F3EC]/80 hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-[13px] text-[#F8F3EC]/80 leading-relaxed">
              This is a fictional academic faculty portfolio created for an educational
              incubation assignment. All profile details are illustrative.
            </p>
            <p className="text-xs text-[#F8F3EC]/65">
              © 2026 Ms. Kavya Nair · Illustrative Faculty Portfolio. Developed by Dimpal
              Khambayat.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F8F3EC]/25 text-xs font-medium text-[#FFFFFF] hover:bg-[#F8F3EC]/10 transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
