import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Check, Search } from "lucide-react";
import "./SearchableSelect.css";

/**
 * Searchable combobox. Filters as you type; `allowCustom` lets the typed value
 * stand on its own for fields we can't enumerate (unions, thanas outside the
 * seeded list).
 */
export default function SearchableSelect({
  options = [],
  value = "",
  onChange,
  placeholder = "Select…",
  disabled = false,
  allowCustom = false,
  icon: Icon,
  name,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.toLowerCase().includes(q));
  }, [options, query]);

  // A typed value that matches nothing is offerable only when allowCustom.
  const custom =
    allowCustom &&
    query.trim() &&
    !options.some((o) => o.toLowerCase() === query.trim().toLowerCase());
  const items = custom ? [query.trim(), ...matches] : matches;

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) close();
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Keep the highlighted option in view while arrowing through a long list.
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  const pick = (v) => {
    onChange?.(v);
    close();
  };

  const onKeyDown = (e) => {
    if (disabled) return;

    if (!open && (e.key === "Enter" || e.key === " " || e.key === "ArrowDown")) {
      e.preventDefault();
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, items.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (items[active]) pick(items[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      close();
    }
  };

  return (
    <div className={`ssel ${disabled ? "is-disabled" : ""}`} ref={wrapRef}>
      <button
        type="button"
        className={`ssel-control field-wrap ${open ? "is-open" : ""}`}
        onClick={() => !disabled && setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={name || placeholder}
      >
        {Icon && <Icon size={16} />}
        <span className={`ssel-value ${value ? "" : "is-placeholder"}`}>
          {value || placeholder}
        </span>
        <ChevronDown size={15} className="ssel-caret" />
      </button>

      {open && (
        <div className="ssel-pop">
          <div className="ssel-search">
            <Search size={14} />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              placeholder={allowCustom ? "Search or type a value…" : "Search…"}
              aria-label="Filter options"
            />
          </div>

          {items.length === 0 ? (
            <p className="ssel-empty">No matches</p>
          ) : (
            <ul className="ssel-list" role="listbox" ref={listRef}>
              {items.map((o, i) => (
                <li key={o}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={o === value}
                    data-active={i === active}
                    className={`ssel-opt ${i === active ? "is-active" : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => pick(o)}
                  >
                    <span>
                      {o}
                      {custom && i === 0 && <em className="ssel-add"> — use this</em>}
                    </span>
                    {o === value && <Check size={14} />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
