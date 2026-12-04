import { useState, useEffect, useRef } from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

function CyberDevMascotDesk({ eyeOffset, isActive, onHoverChange, onTap }) {
  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Dynamic Comic Speech Bubble */}
      <AnimatePresence mode="wait">
        <motion.div
          key={isActive ? 'active' : 'idle'}
          initial={{ opacity: 0, y: 6, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.92 }}
          transition={{ duration: 0.2 }}
          className={`mb-1 px-3.5 py-1 rounded-full bg-slate-900/90 border-2 ${
            isActive ? 'border-accent-cyan/60' : 'border-accent-blue/40'
          } text-xs font-semibold tracking-wide text-white shadow-[0_4px_0_rgba(15,23,42,0.5)] relative whitespace-nowrap transition-colors`}
        >
          {isActive ? 'Hey there! Let’s build! 👋' : 'Code. Coffee. Repeat. ☕'}
          <span
            className={`absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-2.5 h-2.5 bg-slate-900 border-r-2 border-b-2 ${
              isActive ? 'border-accent-cyan/60' : 'border-accent-blue/40'
            } rotate-45 transition-colors`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Interactive Cartoon Cyber-Dev Bot SVG (Hover on Desktop + Tap on Mobile) */}
      <motion.button
        type="button"
        onMouseEnter={() => onHoverChange(true)}
        onMouseLeave={() => onHoverChange(false)}
        onClick={onTap}
        aria-label="Interactive developer bot mascot"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded-2xl touch-manipulation"
      >
        <svg
          viewBox="0 0 220 162"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[186px] h-[137px] sm:w-[216px] sm:h-[159px] overflow-visible drop-shadow-[0_10px_22px_rgba(56,189,248,0.18)]"
        >
          <defs>
            <linearGradient id="cyberHeadGrad" x1="74" y1="34" x2="146" y2="88" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id="cyberLaptopGrad" x1="62" y1="108" x2="144" y2="144" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="botAccentGrad" x1="80" y1="30" x2="140" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>

          {/* Ground Desk Shadow */}
          <motion.ellipse
            cx="110"
            cy="152"
            rx="78"
            ry="6"
            fill="#020617"
            fillOpacity="0.55"
            animate={isActive ? { rx: [78, 68, 78] } : { rx: [78, 73, 78] }}
            transition={{ duration: isActive ? 0.9 : 3, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Floating Code Badges (Spread outward with energy when active) */}
          <motion.g
            animate={
              isActive
                ? { x: -5, y: [-4, -10, -4], rotate: [-12, -4, -12] }
                : { x: 0, y: [0, -7, 0], rotate: [-7, -2, -7] }
            }
            style={{ transformOrigin: '28px 54px' }}
            transition={{ duration: isActive ? 1.4 : 3.1, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="10" y="42" width="36" height="23" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.2" />
            <text x="28" y="57" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
              &lt;/&gt;
            </text>
          </motion.g>

          <motion.g
            animate={
              isActive
                ? { x: 6, y: [-6, -12, -6], rotate: [12, 4, 12] }
                : { x: 0, y: [0, 6, 0], rotate: [7, 2, 7] }
            }
            style={{ transformOrigin: '192px 38px' }}
            transition={{ duration: isActive ? 1.4 : 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          >
            <rect x="174" y="26" width="36" height="23" rx="8" fill="#0F172A" stroke="#22D3EE" strokeWidth="2.2" />
            <text x="192" y="41" textAnchor="middle" fill="#22D3EE" fontSize="11" fontWeight="bold" fontFamily="monospace">
              {'{ }'}
            </text>
          </motion.g>

          {/* Energetic Pop-Out Sparkles on Hover / Tap */}
          {isActive && (
            <>
              <motion.path
                d="M48 22 L50.2 28.2 L56.5 30.5 L50.2 32.8 L48 39 L45.8 32.8 L39.5 30.5 L45.8 28.2 Z"
                fill="#FDE047"
                style={{ transformOrigin: '48px 30.5px' }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0.85, 1.25, 0.85], rotate: [0, 25, 0], opacity: 1 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.path
                d="M174 80 L175.8 84.8 L180.5 86.5 L175.8 88.2 L174 93 L172.2 88.2 L167.5 86.5 L172.2 84.8 Z"
                fill="#22D3EE"
                style={{ transformOrigin: '174px 86.5px' }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0.8, 1.2, 0.8], rotate: [0, -25, 0], opacity: 1 }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
              />
            </>
          )}

          {/* Animated Character Torso & Head */}
          <motion.g
            animate={
              isActive
                ? { y: [0, -8, -2, -8, 0], rotate: [-2, 2.5, -2] }
                : { y: [0, -4, 0], rotate: 0 }
            }
            style={{ transformOrigin: '110px 85px' }}
            transition={{
              duration: isActive ? 0.95 : 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {/* Waving Right Arm (Rises and waves enthusiastically on Hover / Tap) */}
            {isActive && (
              <motion.g
                style={{ transformOrigin: '134px 98px' }}
                initial={{ rotate: 20, opacity: 0 }}
                animate={{ rotate: [-14, 24, -14, 24, -14], opacity: 1 }}
                transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path d="M134 98 C148 92, 156 82, 162 68" stroke="#CBD5E1" strokeWidth="9" strokeLinecap="round" />
                <path d="M134 98 C148 92, 156 82, 162 68" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <circle cx="164" cy="65" r="7.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
              </motion.g>
            )}

            {/* Torso */}
            <rect
              x="86"
              y="88"
              width="48"
              height="32"
              rx="14"
              fill="#E2E8F0"
              stroke="#0F172A"
              strokeWidth="2.8"
            />
            {/* Glowing Chest Core */}
            <rect x="100" y="97" width="20" height="6" rx="3" fill="url(#botAccentGrad)" />

            {/* Headphones Arch */}
            <path
              d="M68 60 C68 26, 152 26, 152 60"
              stroke="#6366F1"
              strokeWidth="5.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Left & Right Ear Cups */}
            <motion.rect
              x="62"
              y="50"
              width="12"
              height="26"
              rx="6"
              fill={isActive ? '#22D3EE' : '#38BDF8'}
              stroke="#0F172A"
              strokeWidth="2.6"
              animate={isActive ? { scale: [1, 1.14, 1] } : { scale: 1 }}
              style={{ transformOrigin: '68px 63px' }}
              transition={{ duration: 0.55, repeat: Infinity }}
            />
            <motion.rect
              x="146"
              y="50"
              width="12"
              height="26"
              rx="6"
              fill={isActive ? '#22D3EE' : '#38BDF8'}
              stroke="#0F172A"
              strokeWidth="2.6"
              animate={isActive ? { scale: [1, 1.14, 1] } : { scale: 1 }}
              style={{ transformOrigin: '152px 63px' }}
              transition={{ duration: 0.55, repeat: Infinity }}
            />

            {/* Antenna */}
            <line x1="110" y1="36" x2="110" y2="19" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
            <motion.circle
              cx="110"
              cy="15"
              r="6"
              fill={isActive ? '#FDE047' : '#22D3EE'}
              stroke="#0F172A"
              strokeWidth="2.2"
              animate={isActive ? { scale: [1, 1.38, 1] } : { scale: [1, 1.2, 1] }}
              style={{ transformOrigin: '110px 15px' }}
              transition={{ duration: isActive ? 0.6 : 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Head */}
            <rect
              x="74"
              y="36"
              width="72"
              height="54"
              rx="22"
              fill="url(#cyberHeadGrad)"
              stroke="#0F172A"
              strokeWidth="3.2"
            />
            {/* Gloss Highlight */}
            <path d="M88 43 H122" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.75" />

            {/* Visor Screen */}
            <rect x="82" y="46" width="56" height="35" rx="14" fill="#0F172A" />

            {/* Visor Expressions: Excited Happy Eyes on Hover/Tap vs Blinking Cursor-Tracking Eyes when Idle */}
            {isActive ? (
              <g>
                <path d="M92 62 Q98 54 104 62" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M116 62 Q122 54 128 62" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M102 68 Q110 77 118 68" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" fill="none" />
              </g>
            ) : (
              <motion.g
                animate={{ x: eyeOffset.x, y: eyeOffset.y }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              >
                {/* Left Eye */}
                <motion.ellipse
                  cx="98"
                  cy="61"
                  rx="4.6"
                  ry="5.6"
                  fill="#38BDF8"
                  style={{ transformOrigin: '98px 61px' }}
                  animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                  transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
                />
                <circle cx="99.5" cy="59" r="1.6" fill="#FFFFFF" />
                {/* Right Eye */}
                <motion.ellipse
                  cx="122"
                  cy="61"
                  rx="4.6"
                  ry="5.6"
                  fill="#38BDF8"
                  style={{ transformOrigin: '122px 61px' }}
                  animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                  transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
                />
                <circle cx="123.5" cy="59" r="1.6" fill="#FFFFFF" />
                {/* Smile */}
                <path d="M104 69 Q110 74 116 69" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </motion.g>
            )}

            {/* Rosy Cheeks */}
            <ellipse cx="90" cy="69" rx="3.5" ry="2" fill="#F472B6" opacity={isActive ? '0.9' : '0.65'} />
            <ellipse cx="130" cy="69" rx="3.5" ry="2" fill="#F472B6" opacity={isActive ? '0.9' : '0.65'} />
          </motion.g>

          {/* Desk Surface Line */}
          <rect x="30" y="142" width="160" height="8" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />

          {/* Cartoon Laptop */}
          <g>
            <rect
              x="64"
              y="108"
              width="82"
              height="36"
              rx="7"
              fill="url(#cyberLaptopGrad)"
              stroke="#0F172A"
              strokeWidth="3"
            />
            {/* Glowing Backlight Emblem */}
            <circle cx="105" cy="126" r="7.5" fill="#0F172A" stroke="url(#botAccentGrad)" strokeWidth="2.2" />
            <motion.circle
              cx="105"
              cy="126"
              r="2.8"
              fill={isActive ? '#22D3EE' : '#38BDF8'}
              animate={isActive ? { scale: [1, 1.4, 1] } : { scale: 1 }}
              style={{ transformOrigin: '105px 126px' }}
              transition={{ duration: 0.7, repeat: Infinity }}
            />

            {/* Hands: Typing when idle, left hand resting on laptop while right arm waves when active */}
            {isActive ? (
              <circle cx="76" cy="110" r="6.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            ) : (
              <>
                <motion.circle
                  cx="76"
                  cy="110"
                  r="6.5"
                  fill="#FFFFFF"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                  animate={{ y: [0, -3.5, 0] }}
                  transition={{ duration: 0.32, repeat: Infinity }}
                />
                <motion.circle
                  cx="134"
                  cy="110"
                  r="6.5"
                  fill="#FFFFFF"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                  animate={{ y: [-3.5, 0, -3.5] }}
                  transition={{ duration: 0.32, repeat: Infinity }}
                />
              </>
            )}
          </g>

          {/* Cartoon Steaming Coffee Mug on the Desk */}
          <g>
            {/* Rising Steam Curls */}
            <motion.path
              d="M161 116 Q158 111 162 106"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              animate={{ y: [0, -5, -8], opacity: [0, 0.8, 0] }}
              transition={{ duration: isActive ? 1.1 : 2, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.path
              d="M168 115 Q171 110 167 104"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              animate={{ y: [0, -5, -8], opacity: [0, 0.8, 0] }}
              transition={{ duration: isActive ? 1.1 : 2, repeat: Infinity, ease: 'easeOut', delay: 0.55 }}
            />
            {/* Mug Handle */}
            <path
              d="M174 126 C181 126, 181 136, 174 136"
              stroke="#F8FAFC"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M174 126 C181 126, 181 136, 174 136"
              stroke="#0F172A"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
            {/* Mug Body */}
            <rect x="155" y="121" width="20" height="22" rx="4" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.5" />
            {/* Mug Accent Band */}
            <rect x="157" y="129" width="16" height="5" rx="2" fill={isActive ? '#22D3EE' : '#38BDF8'} />
          </g>
        </svg>
      </motion.button>
    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const tapTimerRef = useRef(null);

  const isBotActive = isHovered || isTapped;

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    };
  }, []);

  // Trigger lively wave animation on tap (ensures full interactivity on mobile touch screens)
  const handleBotTap = () => {
    setIsTapped(true);
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    tapTimerRef.current = setTimeout(() => {
      setIsTapped(false);
    }, 2200);
  };

  // Subtle eye-tracking across the footer on desktop pointer devices
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setEyeOffset({
      x: Math.max(-3.5, Math.min(3.5, relX * 8)),
      y: Math.max(-2.5, Math.min(2.5, relY * 6)),
    });
  };

  const handleMouseLeave = () => {
    setEyeOffset({ x: 0, y: 0 });
  };

  const scrollToTop = (e) => {
    if (e) e.preventDefault();
    const homeEl = document.getElementById('home');
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const socialItems = [
    {
      name: 'GitHub',
      href: 'https://github.com/Shravan-Kumar-U',
      icon: FaGithub,
      hoverBorder: 'hover:border-accent-blue/60',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shravan-kumar-u/z',
      icon: FaLinkedin,
      hoverBorder: 'hover:border-accent-violet/60',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/pseudo._404_?mdxt=MXVtaTB2MWMyb2JiZA==',
      icon: FaInstagram,
      hoverBorder: 'hover:border-accent-cyan/60',
    },
  ];

  return (
    <footer
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="bg-secondary/50 border-t border-white/10 pt-14 pb-10 sm:pt-16 sm:pb-12 relative overflow-hidden"
    >
      {/* Top Cartoon Horizon Wave (Responsive on Mobile & Desktop) */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none select-none overflow-hidden">
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-8 sm:h-12 opacity-40"
        >
          <path
            d="M0 32 Q 360 70 720 32 T 1440 32 L 1440 0 L 0 0 Z"
            fill="url(#footerWaveGrad)"
          />
          <defs>
            <linearGradient id="footerWaveGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#818CF8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.22" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Cartoon Ringed Planet (Left — scaled for mobile & desktop) */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 64 48"
        fill="none"
        animate={{ y: [0, -5, 0], rotate: [-6, -2, -6] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="w-11 h-9 sm:w-16 sm:h-12 absolute top-4 left-3 sm:top-6 sm:left-10 opacity-75 pointer-events-none select-none"
      >
        <ellipse cx="32" cy="24" rx="28" ry="8" transform="rotate(-14 32 24)" stroke="#38BDF8" strokeWidth="2.5" />
        <circle cx="32" cy="24" r="13" fill="#6366F1" stroke="#0F172A" strokeWidth="2.5" />
        <path d="M23 19 Q28 15 35 16" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      </motion.svg>

      {/* Cartoon Crescent Moon (Right — scaled for mobile & desktop) */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        fill="none"
        animate={{ y: [0, 5, 0], rotate: [4, 10, 4] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        className="w-9 h-9 sm:w-12 sm:h-12 absolute top-4 right-3 sm:top-6 sm:right-10 opacity-75 pointer-events-none select-none"
      >
        <path
          d="M31 10 C20 11, 13 21, 16 32 C19 41, 30 44, 38 38 C30 38, 25 32, 25 24 C25 17, 28 12, 31 10 Z"
          fill="#FDE047"
          stroke="#0F172A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Main Responsive Container */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10 grid grid-cols-1 md:grid-cols-3 items-center gap-8 md:gap-6">
        
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-2 order-2 md:order-1">
          <a
            href="#home"
            onClick={scrollToTop}
            className="text-2xl font-bold tracking-tighter text-white hover:text-accent-blue transition-colors"
          >
            Shravan Kumar U
          </a>
          <p className="text-text-muted text-sm text-center md:text-left max-w-xs">
            Building digital experiences with passion and precision.
          </p>
        </div>

        {/* Center Interactive Cyber-Dev Mascot Desk (Top on Mobile, Center on Desktop) */}
        <div className="flex justify-center order-1 md:order-2">
          <CyberDevMascotDesk
            eyeOffset={eyeOffset}
            isActive={isBotActive}
            onHoverChange={setIsHovered}
            onTap={handleBotTap}
          />
        </div>

        {/* Tactile Comic-Glass Socials & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-4 order-3">
          <div className="flex items-center gap-3.5">
            {socialItems.map(({ name, href, icon: Icon, hoverBorder }) => (
              <motion.a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                whileHover={{ y: -3 }}
                whileTap={{ y: 2, scale: 0.94 }}
                className={`w-11 h-11 rounded-xl bg-white/5 border-2 border-white/15 ${hoverBorder} flex items-center justify-center text-text-muted hover:text-white shadow-[0_4px_0_rgba(56,189,248,0.2)] active:shadow-none transition-colors touch-manipulation`}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
          <p className="text-text-muted text-xs sm:text-sm text-center md:text-right">
            © {currentYear} Shravan Kumar U. Crafted with React &amp; Three.js.
          </p>
        </div>

      </div>

      {/* Subtle Ambient Glow that brightens when interacting with the bot */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg h-40 ${
          isBotActive ? 'bg-accent-cyan/20' : 'bg-accent-blue/10'
        } blur-[110px] rounded-full pointer-events-none transition-colors duration-500`}
      />
    </footer>
  );
}