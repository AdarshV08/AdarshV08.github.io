/* app-tweaks.jsx — Tweaks island. Applies accent / font / theme
   to CSS variables. Lives in its own React root; the rest of the
   site is vanilla. */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/ {
  accent: "#14b8c4",
  display: "Helvetica Neue",
  theme: "dark",
} /*EDITMODE-END*/;

const ACCENTS = ["#14b8c4", "#3b82f6", "#a3e635", "#f97316"];
const FONTS = {
  "Helvetica Neue": '"Helvetica Neue", Helvetica, Arial, sans-serif',
  "Space Grotesk": '"Space Grotesk", "Helvetica Neue", sans-serif',
  Archivo: '"Archivo", "Helvetica Neue", sans-serif',
};

function TweaksApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", t.accent);
    root.style.setProperty("--display", FONTS[t.display] || FONTS["Helvetica Neue"]);
    document.body.classList.toggle("light", t.theme === "light");
  }, [t.accent, t.display, t.theme]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Accent" />
      <TweakColor
        label="Highlight color"
        value={t.accent}
        options={ACCENTS}
        onChange={(v) => setTweak("accent", v)}
      />
      <TweakSection label="Typography" />
      <TweakSelect
        label="Display font"
        value={t.display}
        options={Object.keys(FONTS)}
        onChange={(v) => setTweak("display", v)}
      />
      <TweakSection label="Theme" />
      <TweakRadio
        label="Mode"
        value={t.theme}
        options={["dark", "light"]}
        onChange={(v) => setTweak("theme", v)}
      />
    </TweaksPanel>
  );
}

(function mount() {
  const root = document.createElement("div");
  root.id = "tweaks-root";
  document.body.appendChild(root);
  ReactDOM.createRoot(root).render(<TweaksApp />);
})();
