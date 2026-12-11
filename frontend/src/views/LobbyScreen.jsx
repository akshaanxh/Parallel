import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HeaderBar } from '../components/HeaderBar';
import { PixelPal, WalkingStreet, getRandomToon } from '../components/PixelPal';
import { PixelPalEditorModal } from '../components/PixelPalEditorModal';
import { SafetyModal } from '../components/SafetyModal';

const COUNTRY_CODES = ['IN', 'ID', 'US', 'NG', 'KR', 'GB', 'MY', 'TH', 'AU', 'FR', 'JP', 'TR', 'SA', 'ES'];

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

const RANDOM_NAMES = ['Kaba', 'Momo', 'Zuzu', 'Nori', 'Piko', 'Tofay', 'Lumi', 'Boba', 'Koko', 'Riku'];

export const LobbyScreen = ({
  initialName = '',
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
      // For 5-person category room, select 1 exact category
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

          {/* Tilted Feature / Customizer Cards */}
          <div className="grid grid-cols-2 lg:flex gap-3 shrink-0 pt-1">
            <div
              className="arc-tilt-card cursor-pointer"
              style={{ transform: 'rotate(-1.5deg)' }}
              onClick={() => setShowToonEditor(true)}
            >
              <span
                className="f-px inline-block px-2 py-0.5 rounded-[4px] mb-2"
                style={{ backgroundColor: 'var(--lime)', color: 'var(--dark)', border: '1px solid var(--dark)' }}
              >
                EDIT TOON
              </span>
              <div className="flex items-center gap-2.5">
                <PixelPal toon={toon} size={34} />
                <div>
                  <div className="font-bold text-sm leading-tight" style={{ color: 'var(--ink)' }}>
                    piixpal
                  </div>
                  <div className="f-mono text-[11px]" style={{ color: 'var(--dim)' }}>
                    customize icon →
                  </div>
                </div>
              </div>
            </div>

            <div
              className="arc-tilt-card cursor-pointer"
              style={{ transform: 'rotate(1.5deg)' }}
              onClick={() => setMode('crowd_vibe')}
            >
              <span
                className="f-px inline-block px-2 py-0.5 rounded-[4px] mb-2"
                style={{ backgroundColor: 'var(--sun)', color: 'var(--dark)', border: '1px solid var(--dark)' }}
              >
                5-ROOM
              </span>
              <div className="flex items-center gap-2.5">
                <PixelPal variant={2} size={34} />
                <div>
                  <div className="font-bold text-sm leading-tight" style={{ color: 'var(--ink)' }}>
                    5 strangers
                  </div>
                  <div className="f-mono text-[11px]" style={{ color: 'var(--dim)' }}>
                    by vibe or country →
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Animated Pixel Street */}
        <WalkingStreet />

        {/* Mode Selector (3 Cards) */}
        <section aria-label="Choose mode" className="grid grid-cols-2 sm:grid-cols-[1fr_1.1fr_1fr] gap-3 mb-4">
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
              <div className="text-[30px] sm:text-[34px] font-extrabold tracking-[-0.04em] leading-none mb-2" style={{ color: 'var(--ink)' }}>
                1:1
              </div>
              <p className="m-0 text-[13px] leading-snug" style={{ color: 'var(--soft)' }}>
                one stranger. chat &amp; play 7 live mini-games together
              </p>
            </div>
            <div className="flex items-center gap-1 pt-1">
              <PixelPal variant={0} size={28} />
              <PixelPal variant={4} size={28} flip />
            </div>
          </button>

          {/* Mode 02: 5-People Room (Category) */}
          <button
            type="button"
            onClick={() => {
              setMode('crowd_vibe');
              if (selectedVibes.length === 0) setSelectedVibes(['gaming']);
            }}
            className={`arc-mode ${mode === 'crowd_vibe' ? 'on' : ''}`}
          >
            <div>
              <div className="f-px mb-1" style={{ color: mode === 'crowd_vibe' ? 'var(--acc)' : 'var(--dim)' }}>
                MODE 02 · 5 PEOPLE
              </div>
              <div className="text-[26px] sm:text-[32px] font-extrabold tracking-[-0.04em] leading-none mb-2" style={{ color: 'var(--ink)' }}>
                by vibe
              </div>
              <p className="m-0 text-[13px] leading-snug" style={{ color: 'var(--soft)' }}>
                a 5-person room matched strictly by your picked category
              </p>
            </div>
            <div className="flex items-center gap-0.5 pt-1">
              <PixelPal variant={1} size={24} />
              <PixelPal variant={2} size={24} />
              <PixelPal variant={3} size={24} />
              <PixelPal variant={5} size={24} />
              <PixelPal variant={6} size={24} />
            </div>
          </button>

          {/* Mode 03: 5-People Room (Country) */}
          <button
            type="button"
            onClick={() => setMode('crowd_country')}
            className={`arc-mode col-span-2 sm:col-span-1 ${mode === 'crowd_country' ? 'on' : ''}`}
          >
            <div>
              <div className="f-px mb-1" style={{ color: mode === 'crowd_country' ? 'var(--acc)' : 'var(--dim)' }}>
                MODE 03 · 5 PEOPLE
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[26px] sm:text-[32px] font-extrabold tracking-[-0.04em] leading-none" style={{ color: 'var(--ink)' }}>
                  country
                </span>
                <span className="arc-ccb">{selectedCountry}</span>
              </div>
              <p className="m-0 text-[13px] leading-snug" style={{ color: 'var(--soft)' }}>
                a 5-person room only with people from your picked country
              </p>
            </div>
            <div className="flex items-center gap-0.5 pt-1">
              <PixelPal variant={6} size={24} />
              <PixelPal variant={8} size={24} />
              <PixelPal variant={9} size={24} />
              <PixelPal variant={0} size={24} />
              <PixelPal variant={4} size={24} />
            </div>
          </button>
        </section>

        {/* Preferences & Name / Toon Panel */}
        <form
          onSubmit={handleSubmit}
          className="rounded-[18px] p-4 sm:p-5 mb-4"
          style={{
            backgroundColor: 'var(--panel)',
            border: 'var(--b) solid var(--line-2)',
          }}
        >
          {/* Name + PiixPal Toon Editor Row */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="parallel-name" className="f-px" style={{ color: 'var(--dim)' }}>
                YOUR TOON &amp; NAME
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onChangeToon(getRandomToon())}
                  className="arc-btn sun text-[11px] py-1 px-2.5"
                >
                  🎲 random
                </button>
                <button
                  type="button"
                  onClick={() => setShowToonEditor(true)}
                  className="arc-btn text-[11px] py-1 px-2.5"
                >
                  ✏️ edit icon
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowToonEditor(true)}
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105"
                style={{
                  backgroundColor: 'var(--panel-2)',
                  border: 'var(--b) solid var(--acc-line)',
                  boxShadow: '0 2px 0 0 var(--sh)',
                }}
                title="Click to customize your PiixPal toon"
              >
                <PixelPal toon={toon} size={34} />
              </button>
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

          {/* Country Picker (for 5-person Country Room) or Language + Match With */}
          {mode === 'crowd_country' ? (
            <div className="mb-4">
              <label htmlFor="parallel-country" className="block f-px mb-2" style={{ color: 'var(--dim)' }}>
                PICK COUNTRY FOR YOUR 5-PERSON ROOM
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
          )}

          {/* Vibes / Category Picker */}
          {mode !== 'crowd_country' && (
            <div>
              <div className="f-px mb-2.5" style={{ color: 'var(--dim)' }}>
                {mode === 'crowd_vibe'
                  ? 'PICK 1 CATEGORY FOR YOUR 5-PERSON ROOM'
                  : 'VIBES · PICK UP TO 3'}
              </div>
              <div className="flex flex-wrap gap-2">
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
                      className={`arc-chip ${isOn ? 'on' : ''}`}
                    >
                      <span>{vibe.emoji}</span>
                      <span>{vibe.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </form>

        {/* Primary XL CTA */}
        <button
          type="button"
          onClick={handleSubmit}
          className="arc-btn lime xl"
        >
          <span>
            {mode === 'crowd_vibe'
              ? `join 5-room (#${selectedVibes[0] || 'gaming'})`
              : mode === 'crowd_country'
              ? `join 5-room (${selectedCountry})`
              : 'find a stranger'}
          </span>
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
