import { useEffect, useRef, useState } from "react";
import { Palette, Check } from "lucide-react";
import { useTheme } from "../theme/ThemeContext";
import "./PaletteMenu.css";

export default function PaletteMenu() {
  const { palette, setPalette, palettes } = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="pal" ref={wrapRef}>
      <button
        className="icon-btn"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change colour palette"
      >
        <Palette size={18} />
      </button>

      {open && (
        <div className="pal-pop" role="menu">
          <p className="section-label pal-head">Palette</p>

          {palettes.map((p) => (
            <button
              key={p.id}
              role="menuitemradio"
              aria-checked={p.id === palette}
              className={`pal-opt ${p.id === palette ? "is-active" : ""}`}
              onClick={() => {
                setPalette(p.id);
                setOpen(false);
              }}
            >
              <span className="pal-swatch" aria-hidden="true">
                <i style={{ background: p.swatch }} />
                <i style={{ background: p.accent }} />
              </span>
              <span className="pal-text">
                <b>{p.name}</b>
                <small>{p.hint}</small>
              </span>
              {p.id === palette && <Check size={15} className="pal-check" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
