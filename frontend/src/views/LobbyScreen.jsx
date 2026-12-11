import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HeaderBar } from '../components/HeaderBar';
import { PixelPal, WalkingStreet, getPalIndexFromSeed } from '../components/PixelPal';
import { SafetyModal } from '../components/SafetyModal';

const COUNTRY_CODES = ['IN', 'ID', 'US', 'NG', 'KR', 'GB', 'MY', 'TH', 'AU', 'FR', 'JP', 'TR', 'SA', 'ES'];

const LANGUAGES = [
  { value: 'any', label: 'any language' },
  { value: 'en', label: 'english' },
  { value: 'hi', label: 'हिंदी / hinglish' },
  { value: 'es', label: 'español' },
  { value: 'pt', label: 'português' },
  { value: 'fr', label: 'français' },
  { value: 'de', label: 'deutsch' },
  { value: 'ar', label: 'العربية' },
  { value: 'id', label: 'bahasa' },
  { value: 'tr', label: 'türkçe' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
];

const VIBES = [
  { id: 'music', emoji: '🎧', label: 'music' },
  { id: 'gaming', emoji: '🎮', label: 'gaming' },
  { id: 'movies', emoji: '🎬', label: 'movies' },
  { id: 'sports', emoji: '⚽', label: 'sports' },
  { id: 'tech', emoji: '💻', label: 'tech' },
  { id: 'travel', emoji: '✈️', label: 'travel' },
  { id: 'food', emoji: '🍜', label: 'food' },
  { id: 'books', emoji: '📚', label: 'books' },
  { id: 'memes', emoji: '🐸', label: 'memes' },
  { id: 'vent', emoji: '🫂', label: 'vent' },
  { id: 'language', emoji: '🗣️', label: 'language' },
  { id: 'art', emoji: '🎨', label: 'art' },
];

const RANDOM_NAMES = ['Kaba', 'Momo', 'Zuzu', 'Nori', 'Piko', 'Tofay', 'Lumi', 'Boba', 'Koko', 'Riku'];

export const LobbyScreen = ({
  initialName = '',
  theme,
  onToggleTheme,
  onStart,
}) => {
  const [name, setName] = useState(initialName);
  const [mode, setMode] = useState('duo'); // 'duo' | 'games' | 'country'
  const [lang, setLang] = useState('any');
  const [matchWith, setMatchWith] = useState('anywhere');
  const [selectedVibes, setSelectedVibes] = useState(['gaming', 'music']);
  const [showSafety, setShowSafety] = useState(false);
  const [detectedCountry, setDetectedCountry] = useState('your region');
  const [onlineStats] = useState({
    online: 142,
    countries: 34,
    rooms: 19,
    chatting: 98,
    nearby: 28,
  });

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (tz.includes('Kolkata') || tz.includes('Calcutta')) setDetectedCountry('India');
      else if (tz.includes('America/')) setDetectedCountry('North America');
      else if (tz.includes('Europe/London')) setDetectedCountry('United Kingdom');
      else if (tz.includes('Europe/')) setDetectedCountry('Europe');
      else if (tz.includes('Asia/')) setDetectedCountry('Asia');
    } catch {
      // Ignore timezone errors
    }
  }, []);

  const toggleVibe = (vibeId) => {
    setSelectedVibes((prev) => {
      if (prev.includes(vibeId)) {
        return prev.filter((id) => id !== vibeId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), vibeId];
      }
      return [...prev, vibeId];
    });
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const chosenName = name.trim() || RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
    onStart({
      name: chosenName,
      mode,
      lang,
      matchWith,
      vibes: selectedVibes,
    });
  };

  const avatarVariant = getPalIndexFromSeed(name || 'parallel');

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderBar
        onlineCount={onlineStats.online}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenSafety={() => setShowSafety(true)}
      />

      <main className="w-[min(860px,100%-28px)] mx-auto pt-7 pb-12 flex-1">
        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            <h1
              className="font-extrabold tracking-[-0.04em] leading-[0.95] m-0"
              style={{ fontSize: 'clamp(34px, 6.2vw, 56px)', color: 'var(--ink)' }}
            >
              strangers. <span className="arc-mark">zero profiles.</span>
              <br />
              one parallel room.
            </h1>

            <p className="f-mono text-[13px] mt-4 mb-3" style={{ color: 'var(--dim)' }}>
              {onlineStats.online} strangers · {onlineStats.countries} countries · {onlineStats.rooms} live rooms · {onlineStats.chatting} chatting
            </p>

            {/* Country Badges */}
            <div className="flex flex-wrap gap-1.5">
              {COUNTRY_CODES.map((cc) => (
                <span key={cc} className="arc-ccb">
                  {cc}
                </span>
              ))}
            </div>
          </div>

          {/* Tilted Feature / Community Cards */}
          <div className="grid grid-cols-2 lg:flex gap-3 shrink-0 pt-1">
            <div
              className="arc-tilt-card cursor-pointer"
              style={{ transform: 'rotate(-1.5deg)' }}
              onClick={() => setShowSafety(true)}
            >
              <span
                className="f-px inline-block px-2 py-0.5 rounded-[4px] mb-2"
                style={{ backgroundColor: 'var(--lime)', color: 'var(--dark)', border: '1px solid var(--dark)' }}
              >
                PARALLEL
              </span>
              <div className="flex items-center gap-2.5">
                <PixelPal variant={1} size={32} />
                <div>
                  <div className="font-bold text-sm leading-tight" style={{ color: 'var(--ink)' }}>
                    @parallel
                  </div>
                  <div className="f-mono text-[11px]" style={{ color: 'var(--dim)' }}>
                    no logs · safe →
                  </div>
                </div>
              </div>
            </div>

            <div
              className="arc-tilt-card cursor-pointer"
              style={{ transform: 'rotate(1.5deg)' }}
              onClick={() => setMode('games')}
            >
              <span
                className="f-px inline-block px-2 py-0.5 rounded-[4px] mb-2"
                style={{ backgroundColor: 'var(--sun)', color: 'var(--dark)', border: '1px solid var(--dark)' }}
              >
                7 GAMES
              </span>
              <div className="flex items-center gap-2.5">
                <PixelPal variant={2} size={32} />
                <div>
                  <div className="font-bold text-sm leading-tight" style={{ color: 'var(--ink)' }}>
                    play live
                  </div>
                  <div className="f-mono text-[11px]" style={{ color: 'var(--dim)' }}>
                    chess · c4 · ttt →
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Animated Pixel Street */}
        <WalkingStreet />

        {/* Mode Selector (3 Cards) */}
        <section aria-label="Choose mode" className="grid grid-cols-2 sm:grid-cols-[1.15fr_1fr_1fr] gap-3 mb-4">
          {/* Mode 01: 1:1 */}
          <button
            type="button"
            onClick={() => setMode('duo')}
            className={`arc-mode ${mode === 'duo' ? 'on' : ''}`}
          >
            <div>
              <div className="f-px mb-1" style={{ color: mode === 'duo' ? 'var(--acc)' : 'var(--dim)' }}>
                MODE 01
              </div>
              <div className="text-[30px] sm:text-[36px] font-extrabold tracking-[-0.04em] leading-none mb-2" style={{ color: 'var(--ink)' }}>
                1:1
              </div>
              <p className="m-0 text-[13px] leading-snug" style={{ color: 'var(--soft)' }}>
                one stranger. instant chat &amp; live mini-games in a private room
              </p>
            </div>
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1">
                <PixelPal variant={0} size={30} />
                <PixelPal variant={4} size={30} flip />
              </div>
            </div>
          </button>

          {/* Mode 02: Games */}
          <button
            type="button"
            onClick={() => setMode('games')}
            className={`arc-mode ${mode === 'games' ? 'on' : ''}`}
          >
            <div>
              <div className="f-px mb-1" style={{ color: mode === 'games' ? 'var(--acc)' : 'var(--dim)' }}>
                MODE 02
              </div>
              <div className="text-[30px] sm:text-[36px] font-extrabold tracking-[-0.04em] leading-none mb-2" style={{ color: 'var(--ink)' }}>
                games
              </div>
              <p className="m-0 text-[13px] leading-snug" style={{ color: 'var(--soft)' }}>
                chess, connect 4, guess number, tug of war, ttt &amp; more
              </p>
            </div>
            <div className="flex items-center gap-0.5 pt-1">
              <PixelPal variant={2} size={26} />
              <PixelPal variant={3} size={26} />
              <PixelPal variant={7} size={26} />
              <PixelPal variant={5} size={26} />
            </div>
          </button>

          {/* Mode 03: My Country */}
          <button
            type="button"
            onClick={() => setMode('country')}
            className={`arc-mode col-span-2 sm:col-span-1 ${mode === 'country' ? 'on' : ''}`}
          >
            <div>
              <div className="f-px mb-1" style={{ color: mode === 'country' ? 'var(--acc)' : 'var(--dim)' }}>
                MODE 03
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[28px] sm:text-[32px] font-extrabold tracking-[-0.04em] leading-none" style={{ color: 'var(--ink)' }}>
                  nearby
                </span>
                <span className="arc-ccb">LIVE</span>
              </div>
              <p className="m-0 text-[13px] leading-snug" style={{ color: 'var(--soft)' }}>
                people near {detectedCountry} · {onlineStats.nearby} online now
              </p>
            </div>
            <div className="flex items-center gap-1 pt-1">
              <PixelPal variant={6} size={28} />
              <PixelPal variant={8} size={28} />
              <PixelPal variant={9} size={28} />
            </div>
          </button>
        </section>

        {/* Preferences & Name Panel */}
        <form
          onSubmit={handleSubmit}
          className="rounded-[18px] p-4 sm:p-5 mb-4"
          style={{
            backgroundColor: 'var(--panel)',
            border: 'var(--b) solid var(--line-2)',
          }}
        >
          {/* Name Field */}
          <div className="mb-4">
            <label htmlFor="parallel-name" className="block f-px mb-2" style={{ color: 'var(--dim)' }}>
              YOUR CREATURE NAME
            </label>
            <div className="flex items-center gap-2.5">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--panel-2)',
                  border: 'var(--b) solid var(--line-2)',
                }}
              >
                <PixelPal variant={avatarVariant} size={30} />
              </div>
              <input
                id="parallel-name"
                type="text"
                maxLength={24}
                placeholder="enter a name (or leave blank for random)..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="arc-input"
              />
            </div>
          </div>

          {/* Language & Match With */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
            <div>
              <label htmlFor="parallel-lang" className="block f-px mb-2" style={{ color: 'var(--dim)' }}>
                CHAT IN
              </label>
              <select
                id="parallel-lang"
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="arc-select"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="parallel-match" className="block f-px mb-2" style={{ color: 'var(--dim)' }}>
                MATCH WITH
              </label>
              <select
                id="parallel-match"
                value={matchWith}
                onChange={(e) => setMatchWith(e.target.value)}
                className="arc-select"
              >
                <option value="anywhere">anyone, anywhere</option>
                <option value="near">people near me</option>
                <option value="far">far away only</option>
              </select>
            </div>
          </div>

          {/* Vibes */}
          <div>
            <div className="f-px mb-2.5" style={{ color: 'var(--dim)' }}>
              VIBES · PICK UP TO 3
            </div>
            <div className="flex flex-wrap gap-2">
              {VIBES.map((vibe) => {
                const isOn = selectedVibes.includes(vibe.id);
                return (
                  <button
                    key={vibe.id}
                    type="button"
                    onClick={() => toggleVibe(vibe.id)}
                    className={`arc-chip ${isOn ? 'on' : ''}`}
                  >
                    <span>{vibe.emoji}</span>
                    <span>{vibe.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </form>

        {/* Primary XL CTA */}
        <button
          type="button"
          onClick={handleSubmit}
          className="arc-btn lime xl"
        >
          <span>{mode === 'games' ? 'find a game partner' : 'find a stranger'}</span>
          <span className="arr">→</span>
        </button>

        {/* Rules & Footer */}
        <p className="text-center f-mono text-[12px] mt-4 mb-2" style={{ color: 'var(--dim)' }}>
          be decent · tap report anytime inside a room
        </p>

        <footer className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 f-mono text-[12px]" style={{ color: 'var(--dim)' }}>
          <span>you appear from {detectedCountry}</span>
          <span>·</span>
          <button
            type="button"
            onClick={() => setShowSafety(true)}
            className="underline bg-transparent border-0 p-0 cursor-pointer font-inherit"
            style={{ color: 'var(--ink)' }}
          >
            how we keep it safe
          </button>
          <span>·</span>
          <Link to="/privacy" className="underline" style={{ color: 'var(--dim)' }}>
            privacy
          </Link>
          <span>·</span>
          <Link to="/terms" className="underline" style={{ color: 'var(--dim)' }}>
            terms
          </Link>
          <span>·</span>
          <Link to="/about" className="underline" style={{ color: 'var(--dim)' }}>
            about
          </Link>
        </footer>
      </main>

      <SafetyModal isOpen={showSafety} onClose={() => setShowSafety(false)} />
    </div>
  );
};

export default LobbyScreen;
