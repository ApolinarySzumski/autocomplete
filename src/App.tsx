import { useState } from "react";
import "./App.css";

export default function App() {
  const [dndClass, setDndClass] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const DND_CLASSES = [
    "Barbarian",
    "Bard",
    "Cleric",
    "Druid",
    "Fighter",
    "Monk",
    "Paladin",
    "Ranger",
    "Rogue",
    "Sorcerer",
    "Warlock",
    "Wizard",
  ];

  const filteredDndClasses = DND_CLASSES.filter((c) =>
    c.toLowerCase().includes(dndClass.toLowerCase()),
  );

  const pick = (value: string) => {
    setDndClass(value);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown")
      setActive((prev) => Math.min(prev + 1, filteredDndClasses.length - 1));
    if (e.key === "ArrowUp") setActive((prev) => Math.max(prev - 1, 0));
    if (e.key === "Enter") {
      e.preventDefault();
      const value = filteredDndClasses[active];
      if (value) pick(value);
    }
    if (e.key === "Escape") setOpen(false);
  };

  return (
    <div className="container">
      <p className="first-paragraph">Choose your D&D class</p>
      <input
        name="dndClass"
        value={dndClass}
        onChange={(e) => {
          setDndClass(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onKeyDown={onKey}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder="Barbarian, Bard, Cleric, etc."
        className="input"
      />
      {open && filteredDndClasses.length > 0 && (
        <ul className="list">
          {filteredDndClasses.map((c, i) => (
            <li
              className={`listItem ${i === active ? "isActive" : ""}`}
              key={c}
              onMouseDown={() => pick(c)}
            >
              {c}
            </li>
          ))}
        </ul>
      )}
      <p className="second-paragraph">You are a {dndClass}</p>
    </div>
  );
}
