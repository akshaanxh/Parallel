import React from 'react';
import { Link } from 'react-router-dom';
import { PixelPal } from './PixelPal';

export const HeaderBar = ({
  onlineCount = 1,
  theme = 'light',
  onToggleTheme,
  onOpenSafety,
  onLogoClick,
}) => {
  return (
    <header className="arc-bar">
      <div className="arc-bar-inner">
        {/* Brand */}
        <Link
          to="/"
          onClick={onLogoClick}
          className="flex items-center gap-2.5 no-underline group select-none"
        >
          <PixelPal variant={6} size={28} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
          <span
            className="text-[20px] sm:text-[22px] font-extrabold tracking-[-0.04em]"
            style={{ color: 'var(--ink)' }}
          >
            para<span style={{ color: 'var(--acc)' }}>llel</span>
          </span>
        </Link>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {onOpenSafety && (
            <button
              type="button"
              onClick={onOpenSafety}
              className="arc-btn sun text-xs sm:text-sm px-2.5 sm:px-3.5 py-1.5"
              title="How we keep Parallel safe"
            >
              <span>🛡️</span>
              <span className="hidden sm:inline">keep it safe</span>
            </button>
          )}

          <div className="arc-pill">
            <span className="arc-blink" />
            <span>{onlineCount} online</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="arc-btn px-2.5 py-1.5 text-base leading-none"
            aria-label="Toggle light/dark theme"
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to paper light mode'}
          >
            {theme === 'light' ? '☾' : '✸'}
          </button>
        </div>
      </div>
    </header>
  );
};
