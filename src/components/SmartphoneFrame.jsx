/**
 * Adaptive app shell:
 * - Renders full-screen edge-to-edge on mobile phones and tablets (iPad Mini, iPad Pro 13, Surface Pro 10)
 * - Centered 402x836 smartphone mockup on large non-touch desktop viewports
 */
export default function SmartphoneFrame({ children }) {
  return (
    <div className="device-shell-outer">
      <div className="device-shell-frame @container">
        {/* Simulated Mobile Status Bar (visible inside desktop phone frame) */}
        <div className="device-shell-statusbar shrink-0 items-center justify-between px-6 pt-3 pb-1.5 text-[11px] font-bold text-[#111111] bg-[#F5F3EF] select-none z-20">
          <span>8:00</span>
          <div className="flex items-center gap-1.5">
            {/* Signal */}
            <svg className="w-3.5 h-3" viewBox="0 0 16 12" fill="currentColor">
              <rect x="0" y="8" width="2.5" height="4" rx="0.6" />
              <rect x="4" y="5.5" width="2.5" height="6.5" rx="0.6" />
              <rect x="8" y="3" width="2.5" height="9" rx="0.6" />
              <rect x="12" y="0.5" width="2.5" height="11.5" rx="0.6" />
            </svg>
            {/* Wi-Fi */}
            <svg className="w-3.5 h-3" viewBox="0 0 16 12" fill="currentColor">
              <path d="M8 9.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm-3.6-2a5.2 5.2 0 0 1 7.2 0 .75.75 0 0 1-1.06 1.06 3.7 3.7 0 0 0-5.08 0A.75.75 0 0 1 4.4 7.5Zm-2.8-2.8a9.2 9.2 0 0 1 12.8 0 .75.75 0 1 1-1.06 1.06 7.7 7.7 0 0 0-10.68 0A.75.75 0 0 1 1.6 4.7Z" />
            </svg>
            {/* Battery */}
            <div className="flex items-center">
              <div className="w-5 h-2.5 rounded-[3px] border border-[#111111] p-[1.5px] flex items-center">
                <div className="w-full h-full bg-[#111111] rounded-[1px]" />
              </div>
              <div className="w-[1.5px] h-1 bg-[#111111] rounded-r-full ml-[1px]" />
            </div>
          </div>
        </div>

        {/* App Viewport */}
        <div className="flex-1 min-h-0 flex flex-col relative overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
