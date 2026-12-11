import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HeaderBar } from '../components/HeaderBar';
import { PixelPal, WalkingStreet, getRandomToon } from '../components/PixelPal';
import { PixelPalEditorModal } from '../components/PixelPalEditorModal';
import { SafetyModal } from '../components/SafetyModal';

const CROWD_COUNTRIES = [
  { code: 'IN', label: '🇮🇳 India' },
  { code: 'US', label: '🇺🇸 United States' },
  { code: 'GB', label: '🇬🇧 United Kingdom' },
  { code: 'CA', label: '🇨🇦 Canada' },
  { code: 'DE', label: '🇩🇪 Germany' },
  { code: 'AU', label: '🇦🇺 Australia' },
  { code: 'JP', label: '🇯🇵 Japan' },
  { code: 'KR', label: '🇰🇷 South Korea' },
  { code: 'ID', label: '🇮🇩 Indonesia' },
  { code: 'BR', label: '🇧🇷 Brazil' },
  { code: 'FR', label: '🇫🇷 France' },
  { code: 'SG', label: '🇸🇬 Singapore' },
];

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

const GAME_BADGES = ['♟️ chess', '🔢 guess #', '🪢 tug of war', '🔴 connect 4', '❌ ttt', '🟦 dots', '⚡ reaction'];

const RANDOM_NAMES = ['Kaba', 'Momo', 'Zuzu', 'Nori', 'Piko', 'Tofay', 'Lumi', 'Boba', 'Koko', 'Riku'];

export const LobbyScreen = ({
  initialName = '',
  onlineCount = 1,
  toon,
  onChangeToon,
  theme,
  onToggleTheme,
  onStart,
}) => {
  const [name, setName] = useState(initialName);
  const [mode, setMode] = useState('duo'); // 'duo' | 'crowd_vibe' | 'crowd_country'
  const [lang, setLang] = useState('any');
  const [matchWith, setMatchWith] = useState('anywhere');
  const [selectedVibes, setSelectedVibes] = useState(['gaming']);
  const [selectedCountry, setSelectedCountry] = useState('IN');
  const [showSafety, setShowSafety] = useState(false);
  const [showToonEditor, setShowToonEditor] = useState(false);
  const [detectedCountry, setDetectedCountry] = useState('India');

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (tz.includes('Kolkata') || tz.includes('Calcutta')) {
        setDetectedCountry('India');
        setSelectedCountry('IN');
      } else if (tz.includes('America/')) {
        setDetectedCountry('United States');
        setSelectedCountry('US');
      } else if (tz.includes('Europe/London')) {
        setDetectedCountry('United Kingdom');
        setSelectedCountry('GB');
      } else if (tz.includes('Europe/Berlin')) {
        setDetectedCountry('Germany');
        setSelectedCountry('DE');
      } else if (tz.includes('Asia/Tokyo')) {
        setDetectedCountry('Japan');
        setSelectedCountry('JP');
      }
    } catch {
      // Ignore timezone errors
    }
  }, []);

  const toggleVibe = (vibeId) => {
    if (mode === 'crowd_vibe') {
      setSelectedVibes([vibeId]);
      return;
    }
    setSelectedVibes((prev) => {
      if (prev.includes(vibeId)) {
        return prev.length > 1 ? prev.filter((id) => id !== vibeId) : prev;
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
    const primaryVibe = selectedVibes[0] || 'gaming';
    const roomKey =
      mode === 'crowd_vibe'
        ? `vibe:${primaryVibe}`
        : mode === 'crowd_country'
        ? `country:${selectedCountry}`
        : null;

    onStart({
      name: chosenName,
      mode,
      toon,
      roomKey,
      country: selectedCountry,
      lang,
      matchWith,
      vibes: selectedVibes,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderBar
        onlineCount={onlineCount}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenSafety={() => setShowSafety(true)}
      />

      <main className="w-[min(960px,100%-24px)] mx-auto pt-5 pb-10 flex-1">
        {/* Original Parallel Hero Card */}
        <section
          className="rounded-[20px] p-5 sm:p-6 mb-5 relative overflow-hidden"
          style={{
            backgroundColor: 'var(--panel)',
            border: 'var(--b) solid var(--acc-line)',
            boxShadow: '0 4px 0 0 var(--sh)',
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span
                  className="f-px px-2.5 py-0.5 rounded-md text-[10px]"
                  style={{ backgroundColor: 'var(--lime)', color: 'var(--dark)', border: '1.4px solid var(--dark)' }}
                >
                  PARALLEL ARCADE
                </span>
                <span className="f-mono text-xs" style={{ color: 'var(--dim)' }}>
                  {onlineCount} {onlineCount === 1 ? 'person' : 'people'} live · zero logs
                </span>
              </div>

              <h1
                className="f-pixel font-bold tracking-[-0.02em] leading-[0.98] m-0"
                style={{ fontSize: 'clamp(34px, 5.2vw, 52px)', color: 'var(--ink)' }}
              >
                drop into a <span className="arc-mark">parallel room.</span>
              </h1>
              <p className="text-sm sm:text-base mt-2 mb-0 max-w-xl" style={{ color: 'var(--soft)' }}>
                no signups, no profiles, no history. talk 1:1 with a stranger, join a 5-person room by vibe or country, and play 7 live games.
              </p>
            </div>

            {/* Game Strip Pills */}
            <div className="flex flex-wrap md:max-w-[270px] gap-1.5 shrink-0">
              {GAME_BADGES.map((g) => (
                <span
                  key={g}
                  className="f-mono text-[11px] font-semibold px-2 py-1 rounded-lg"
                  style={{
                    backgroundColor: 'var(--panel-2)',
                    border: '1.4px solid var(--line-2)',
                    color: 'var(--ink)',
                  }}
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          {/* Animated PiixPal Playground Strip inside Hero */}
          <div className="mt-3 -mb-2">
            <WalkingStreet />
          </div>
        </section>

        {/* Two-Column Parallel Command Deck */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-5 items-start">
          {/* LEFT COLUMN: Passport (Toon + Name + Vibes/Country) */}
          <div
            className="rounded-[20px] p-4 sm:p-5 space-y-4"
            style={{
              backgroundColor: 'var(--panel)',
              border: 'var(--b) solid var(--line-2)',
            }}
          >
            {/* Toon Passport Header */}
            <div
              className="flex items-center justify-between gap-3 p-3 rounded-[16px]"
              style={{
                backgroundColor: 'var(--panel-2)',
                border: 'var(--b) dashed var(--line-2)',
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setShowToonEditor(true)}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105"
                  style={{
                    backgroundColor: 'var(--bg)',
                    border: 'var(--b) solid var(--acc-line)',
                    boxShadow: '0 3px 0 0 var(--sh)',
                  }}
                  title="Customize your PiixPal toon"
                >
                  <PixelPal toon={toon} size={42} hop />
                </button>
                <div className="min-w-0">
                  <div className="f-px text-[10px]" style={{ color: 'var(--acc)' }}>
                    YOUR PIIXPAL
                  </div>
                  <div className="font-extrabold text-base truncate" style={{ color: 'var(--ink)' }}>
                    {name.trim() || 'Random Stranger'}
                  </div>
                  <div className="f-mono text-[11px]" style={{ color: 'var(--dim)' }}>
                    {toon.shape} · {toon.hat !== 'none' ? toon.hat : 'classic'}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onChangeToon(getRandomToon())}
                  className="arc-btn sun text-[11px] py-1.5 px-2.5"
                >
                  🎲 random
                </button>
                <button
                  type="button"
                  onClick={() => setShowToonEditor(true)}
                  className="arc-btn text-[11px] py-1.5 px-2.5"
                >
                  ✏️ edit
                </button>
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label htmlFor="parallel-name" className="block f-px text-[10px] mb-1.5" style={{ color: 'var(--dim)' }}>
                DISPLAY NAME
              </label>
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

            {/* Country OR Language + Match */}
            {mode === 'crowd_country' ? (
              <div>
                <label htmlFor="parallel-country" className="block f-px text-[10px] mb-1.5" style={{ color: 'var(--dim)' }}>
                  COUNTRY FOR 5-PERSON ROOM
                </label>
                <select
                  id="parallel-country"
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="arc-select"
                >
                  {CROWD_COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="parallel-lang" className="block f-px text-[10px] mb-1.5" style={{ color: 'var(--dim)' }}>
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
                  <label htmlFor="parallel-match" className="block f-px text-[10px] mb-1.5" style={{ color: 'var(--dim)' }}>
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
            )}

            {/* Vibes / Category Selector */}
            {mode !== 'crowd_country' && (
              <div>
                <div className="f-px text-[10px] mb-2" style={{ color: 'var(--dim)' }}>
                  {mode === 'crowd_vibe'
                    ? 'PICK 1 CATEGORY FOR YOUR 5-PERSON ROOM'
                    : 'VIBES · PICK UP TO 3'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {VIBES.map((vibe) => {
                    const isOn =
                      mode === 'crowd_vibe'
                        ? selectedVibes[0] === vibe.id
                        : selectedVibes.includes(vibe.id);
                    return (
                      <button
                        key={vibe.id}
                        type="button"
                        onClick={() => toggleVibe(vibe.id)}
                        className={`arc-chip text-xs py-1.5 px-2.5 ${isOn ? 'on' : ''}`}
                      >
                        <span>{vibe.emoji}</span>
                        <span>{vibe.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Vertical Stacked Room Tickets + XL Launch Button */}
          <div className="flex flex-col gap-3">
            {/* Ticket 01: 1:1 */}
            <button
              type="button"
              onClick={() => setMode('duo')}
              className={`arc-mode flex-row items-center justify-between py-4 ${mode === 'duo' ? 'on' : ''}`}
            >
              <div className="text-left pr-2">
                <div className="f-px text-[10px] mb-1" style={{ color: mode === 'duo' ? 'var(--acc)' : 'var(--dim)' }}>
                  01 // 1:1 PRIVATE ROOM
                </div>
                <div className="f-pixel text-2xl font-bold tracking-tight leading-none mb-1" style={{ color: 'var(--ink)' }}>
                  stranger 1:1 + games
                </div>
                <p className="m-0 text-xs leading-snug" style={{ color: 'var(--soft)' }}>
                  instant private match with chess, guess #, tug of war, connect 4 &amp; more
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <PixelPal variant={0} size={28} />
                <PixelPal variant={4} size={28} flip />
              </div>
            </button>

            {/* Ticket 02: 5-Person Vibe Room */}
            <button
              type="button"
              onClick={() => {
                setMode('crowd_vibe');
                if (selectedVibes.length === 0) setSelectedVibes(['gaming']);
              }}
              className={`arc-mode flex-row items-center justify-between py-4 ${mode === 'crowd_vibe' ? 'on' : ''}`}
            >
              <div className="text-left pr-2">
                <div className="f-px text-[10px] mb-1" style={{ color: mode === 'crowd_vibe' ? 'var(--acc)' : 'var(--dim)' }}>
                  02 // 5-PERSON CATEGORY ROOM
                </div>
                <div className="f-pixel text-2xl font-bold tracking-tight leading-none mb-1" style={{ color: 'var(--ink)' }}>
                  5-room · #{selectedVibes[0] || 'gaming'}
                </div>
                <p className="m-0 text-xs leading-snug" style={{ color: 'var(--soft)' }}>
                  group chat with up to 5 strangers matched strictly by your category
                </p>
              </div>
              <div className="flex items-center -space-x-1 shrink-0">
                <PixelPal variant={1} size={24} />
                <PixelPal variant={2} size={24} />
                <PixelPal variant={5} size={24} />
              </div>
            </button>

            {/* Ticket 03: 5-Person Country Room */}
            <button
              type="button"
              onClick={() => setMode('crowd_country')}
              className={`arc-mode flex-row items-center justify-between py-4 ${mode === 'crowd_country' ? 'on' : ''}`}
            >
              <div className="text-left pr-2">
                <div className="f-px text-[10px] mb-1" style={{ color: mode === 'crowd_country' ? 'var(--acc)' : 'var(--dim)' }}>
                  03 // 5-PERSON COUNTRY ROOM
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="f-pixel text-2xl font-bold tracking-tight leading-none" style={{ color: 'var(--ink)' }}>
                    5-room · country
                  </span>
                  <span className="arc-ccb">{selectedCountry}</span>
                </div>
                <p className="m-0 text-xs leading-snug" style={{ color: 'var(--soft)' }}>
                  group chat with up to 5 people from your picked country
                </p>
              </div>
              <div className="flex items-center -space-x-1 shrink-0">
                <PixelPal variant={6} size={24} />
                <PixelPal variant={8} size={24} />
                <PixelPal variant={9} size={24} />
              </div>
            </button>

            {/* Primary XL Launch CTA */}
            <button type="submit" className="arc-btn lime xl mt-1">
              <span>
                {mode === 'crowd_vibe'
                  ? `enter #${selectedVibes[0] || 'gaming'} 5-room`
                  : mode === 'crowd_country'
                  ? `enter ${selectedCountry} 5-room`
                  : 'enter 1:1 parallel'}
              </span>
              <span className="arr">→</span>
            </button>

            <p className="text-center f-mono text-[11px] m-0 pt-1" style={{ color: 'var(--dim)' }}>
              be decent · tap report anytime inside a room
            </p>
          </div>
        </form>

        {/* Footer */}
        <footer className="mt-8 pt-4 border-t flex flex-wrap items-center justify-between gap-3 f-mono text-[12px]" style={{ borderColor: 'var(--line)', color: 'var(--dim)' }}>
          <span>you appear from {detectedCountry}</span>
          <div className="flex flex-wrap items-center gap-3">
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
          </div>
        </footer>
      </main>

      <SafetyModal isOpen={showSafety} onClose={() => setShowSafety(false)} />
      <PixelPalEditorModal
        isOpen={showToonEditor}
        toon={toon}
        onChange={onChangeToon}
        onClose={() => setShowToonEditor(false)}
      />
    </div>
  );
};

export default LobbyScreen;
