import { useEffect, useState } from 'react';
import { Check, Copy, Layers, X } from 'lucide-react';
import {
  COLOR_TOKENS,
  ELEMENTOR_CSS_SNIPPET,
  ELEMENTOR_SECTION_SPECS,
} from '../data/hospitalData';

interface ElementorSpecDrawerProps {
  isOpen: boolean;
  showGuides: boolean;
  onToggleGuides: () => void;
  onClose: () => void;
}

type SpecTab = 'sections' | 'tokens' | 'css';

export default function ElementorSpecDrawer({
  isOpen,
  showGuides,
  onToggleGuides,
  onClose,
}: ElementorSpecDrawerProps) {
  const [activeTab, setActiveTab] = useState<SpecTab>('sections');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API fallback skipped quietly in restricted iframes
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="elementor-spec-title"
    >
      <div
        className="fixed inset-0 bg-[#0F2429]/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col bg-white border-l border-[#DCE6E6]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DCE6E6] px-6 py-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#0F5C63]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WordPress Elementor Pro Handoff</span>
            </div>
            <h3
              id="elementor-spec-title"
              className="mt-1 font-display text-xl font-bold tracking-tight text-[#0F2429]"
            >
              Build Specification & Tokens
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Elementor specification panel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DCE6E6] text-[#0F2429] hover:bg-[#F4F8F8] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live Guide Toggle Row */}
        <div className="flex items-center justify-between gap-4 border-b border-[#DCE6E6] bg-[#F4F8F8] px-6 py-3.5">
          <div>
            <p className="text-sm font-medium text-[#0F2429]">
              On-page Section Guides
            </p>
            <p className="text-xs text-[#4B6368]">
              Outline every Flexbox container band live on the prototype
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showGuides}
            onClick={onToggleGuides}
            className={`inline-flex items-center rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
              showGuides
                ? 'bg-[#0F5C63] text-white border-[#0F5C63]'
                : 'bg-white text-[#0F2429] border-[#DCE6E6] hover:border-[#0F5C63]'
            }`}
          >
            {showGuides ? 'Guides On' : 'Show Guides'}
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 pb-3 border-b border-[#DCE6E6]">
          <div className="inline-flex items-center gap-1 rounded-md bg-[#F4F8F8] p-1 border border-[#DCE6E6]">
            {(
              [
                { id: 'sections', label: 'Section Map' },
                { id: 'tokens', label: 'Colors & Fonts' },
                { id: 'css', label: 'Global CSS' },
              ] as { id: SpecTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-[#0F2429] border border-[#DCE6E6]'
                    : 'text-[#4B6368] hover:text-[#0F2429] border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {activeTab === 'sections' && (
            <div className="space-y-4">
              <p className="text-sm text-[#4B6368]">
                Every band uses a boxed <span className="font-mono text-[#0F2429]">1200px</span>{' '}
                inner container with Flexbox rows/grids for straightforward rebuilding inside Elementor Pro 3.x.
              </p>
              <div className="divide-y divide-[#DCE6E6] border border-[#DCE6E6] rounded-md">
                {ELEMENTOR_SECTION_SPECS.map((section) => (
                  <div key={section.id} className="p-4 space-y-2">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-display text-sm font-semibold text-[#0F2429]">
                        <span className="font-mono text-xs text-[#0F5C63] mr-2 tabular-nums">
                          {section.index}.
                        </span>
                        {section.title}
                      </h4>
                    </div>
                    <p className="font-mono text-[11px] text-[#0F5C63]">
                      {section.containerSpec}
                    </p>
                    <p className="text-xs text-[#4B6368]">
                      <strong className="font-medium text-[#0F2429]">Layout:</strong>{' '}
                      {section.layoutRatio}
                    </p>
                    <p className="text-xs text-[#4B6368]">
                      <strong className="font-medium text-[#0F2429]">Widgets:</strong>{' '}
                      {section.widgets.join(' · ')}
                    </p>
                    <p className="text-xs text-[#4B6368] tabular-nums">
                      <strong className="font-medium text-[#0F2429]">Padding:</strong>{' '}
                      Desktop {section.paddingDesktop} · Mobile {section.paddingMobile}
                    </p>
                    <p className="text-xs leading-relaxed text-[#4B6368] pt-1">
                      {section.notes}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tokens' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-display text-sm font-semibold text-[#0F2429]">
                  Global Color Palette (Site Settings)
                </h4>
                <div className="mt-3 divide-y divide-[#DCE6E6] border border-[#DCE6E6] rounded-md">
                  {COLOR_TOKENS.map((token) => (
                    <div
                      key={token.cssVar}
                      className="flex items-center justify-between gap-4 p-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="h-9 w-9 shrink-0 rounded border border-[#DCE6E6]"
                          style={{ backgroundColor: token.hex }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#0F2429] truncate">
                            {token.name}
                          </p>
                          <p className="text-xs text-[#4B6368] truncate">
                            {token.usage}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(token.hex, token.cssVar)}
                        className="inline-flex items-center gap-1.5 rounded border border-[#DCE6E6] px-2.5 py-1.5 font-mono text-xs text-[#0F2429] hover:border-[#0F5C63] transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedKey === token.cssVar ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#0F5C63]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#4B6368]" />
                            <span>{token.hex}</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[#0F2429]">
                  Typography & Grid Defaults
                </h4>
                <dl className="mt-3 divide-y divide-[#DCE6E6] border border-[#DCE6E6] rounded-md text-sm">
                  <div className="flex justify-between gap-4 p-3">
                    <dt className="text-[#4B6368]">Display / Headings</dt>
                    <dd className="font-medium text-[#0F2429] text-right">
                      Plus Jakarta Sans (600, 700)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 p-3">
                    <dt className="text-[#4B6368]">Body Copy</dt>
                    <dd className="font-medium text-[#0F2429] text-right">
                      DM Sans (400, 500, 600)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 p-3">
                    <dt className="text-[#4B6368]">Content Width</dt>
                    <dd className="font-mono text-xs text-[#0F2429] text-right tabular-nums">
                      1200px boxed (Site Settings → Layout)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 p-3">
                    <dt className="text-[#4B6368]">Border Radius Scale</dt>
                    <dd className="font-mono text-xs text-[#0F2429] text-right tabular-nums">
                      6px cards · 6px buttons · 0px bands
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 p-3">
                    <dt className="text-[#4B6368]">Breakpoints</dt>
                    <dd className="font-mono text-xs text-[#0F2429] text-right tabular-nums">
                      Desktop ≥1025 · Tablet 768 · Mobile ≤767
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}

          {activeTab === 'css' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-[#4B6368]">
                  Paste directly into{' '}
                  <span className="font-medium text-[#0F2429]">
                    Elementor Pro → Site Settings → Custom CSS
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(ELEMENTOR_CSS_SNIPPET, 'css-snippet')}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0F5C63] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0B464C] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedKey === 'css-snippet' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy CSS</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-md border border-[#DCE6E6] bg-[#0F2429] p-4 font-mono text-xs leading-relaxed text-[#E8F3F3]">
                <code>{ELEMENTOR_CSS_SNIPPET}</code>
              </pre>
              <p className="text-xs leading-relaxed text-[#4B6368]">
                Note: For WordPress launch, swap the 3 sample specialist bios and 3 sample testimonials with verified hospital staff profiles and Google Reviews from the Business Profile.
              </p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
