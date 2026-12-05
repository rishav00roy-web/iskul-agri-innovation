"use client";
import { useState } from "react";

type Node = { id: string; label: string; text: string; gives: string[]; takes: string; x: number; y: number };
const NODES: Node[] = [
  { id: "compost", label: "Compost", x: 400, y: 260, text: "All organic residues become compost and vermicompost, which returns nutrients to the soil.", gives: ["veg", "fruit", "nursery", "agro"], takes: "Manure, residues, spent substrate" },
  { id: "veg", label: "Vegetables", x: 400, y: 50, text: "Crop residues and trimmings are fed to livestock or composted; compost and treated pond water nourish the beds.", gives: ["goat", "compost", "poultry"], takes: "Compost, treated pond water, manure" },
  { id: "fruit", label: "Fruit trees", x: 600, y: 80, text: "Fallen fruit and leaves go to compost. Trees give shade and fodder leaves.", gives: ["compost", "goat", "agro"], takes: "Compost, irrigation from pond water" },
  { id: "fish", label: "Fish pond", x: 130, y: 150, text: "Nutrient-rich pond water irrigates crops. Pond silt enriches soil after proper drying.", gives: ["veg", "fruit", "nursery"], takes: "Duck droppings in controlled amounts, plant waste, feed" },
  { id: "duck", label: "Ducks", x: 90, y: 300, text: "Ducks can share pond space where welfare and water quality allow. Their droppings add nutrients.", gives: ["fish", "compost"], takes: "Pond access, feed, kitchen scraps" },
  { id: "dairy", label: "Dairy cattle", x: 210, y: 440, text: "Manure feeds compost and biogas-style reuse; fodder crops come from the farm.", gives: ["compost", "fish", "veg"], takes: "Fodder, crop residues, clean water" },
  { id: "goat", label: "Goats", x: 400, y: 470, text: "Goats use leaf fodder and crop residues. Manure goes to compost.", gives: ["compost"], takes: "Leaf fodder, vegetable trimmings" },
  { id: "poultry", label: "Poultry", x: 590, y: 440, text: "Poultry litter is composted before use. Hens eat insects and residues.", gives: ["compost"], takes: "Feed, crop residues" },
  { id: "mush", label: "Mushrooms", x: 710, y: 330, text: "Mushrooms grow on straw and agricultural residues. Spent substrate goes to compost.", gives: ["compost", "veg"], takes: "Straw and residues" },
  { id: "agro", label: "Agroforestry", x: 710, y: 190, text: "Trees give fodder, shade, timber and leaf litter, and protect soil and water.", gives: ["compost", "goat"], takes: "Saplings, compost" },
  { id: "nursery", label: "Nursery", x: 250, y: 50, text: "Seedlings and saplings are raised using compost and pond water, then supplied to beds and the agroforestry plot.", gives: ["veg", "fruit", "agro"], takes: "Compost, water, seeds" },
  { id: "waste", label: "Waste recycling", x: 240, y: 330, text: "Sorting and reusing farm waste cuts what leaves the farm. Plastics and chemicals are handled safely and never mixed into compost or ponds.", gives: ["compost"], takes: "Residues, packaging for safe disposal" },
];
const W = 130, H = 44;

export default function IntegratedMap() {
  const [sel, setSel] = useState("fish");
  const cur = NODES.find((n) => n.id === sel)!;
  const suppliers = NODES.filter((n) => n.gives.includes(sel)).map((n) => n.id);
  const by = (id: string) => NODES.find((n) => n.id === id)!;
  const line = (a: Node, b: Node) => { const mx = (a.x + b.x) / 2 + (b.y - a.y) * 0.12, my = (a.y + b.y) / 2 - (b.x - a.x) * 0.12; return `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`; };
  return (
    <div>
      <svg className="diag" viewBox="0 0 800 520" role="img" aria-label="Diagram of a farm with twelve activities. Lines show what the selected activity gives to, and receives from, the others. Use the buttons below to choose an activity.">
        {cur.gives.map((g) => <path key={"o" + g} d={line(cur, by(g))} className="dg-link dg-out" />)}
        {suppliers.map((g) => <path key={"i" + g} d={line(by(g), cur)} className="dg-link dg-in" />)}
        {NODES.map((n) => (
          <g key={n.id} className={`dg-node${sel === n.id ? " sel" : ""}${cur.gives.includes(n.id) ? " out" : ""}${suppliers.includes(n.id) ? " in" : ""}`} onClick={() => setSel(n.id)} aria-hidden="true">
            <rect x={n.x - W / 2} y={n.y - H / 2} width={W} height={H} rx={22} />
            <text x={n.x} y={n.y}>{n.label}</text>
          </g>
        ))}
      </svg>
      <div className="ifs">
        <div>
          <div className="nodes" role="group" aria-label="Choose a farm activity">
            {NODES.map((n) => (
              <button key={n.id} className={`node${cur.gives.includes(n.id) ? " linked" : ""}${suppliers.includes(n.id) ? " linked in" : ""}`} aria-pressed={sel === n.id} onClick={() => setSel(n.id)}>{n.label}</button>
            ))}
          </div>
          <p className="legend">Choose an activity. Light green: receives from it (green moving lines). Sand, dashed: supplies it (brown moving lines).</p>
        </div>
        <div className="ifs_info" aria-live="polite">
          <h3>{cur.label}</h3>
          <p>{cur.text}</p>
          <p><b>Gives to:</b> {cur.gives.map((g) => by(g).label).join(", ")}</p>
          <p><b>Needs:</b> {cur.takes}</p>
          <p className="small">Illustration only. Real designs depend on land, water, climate, local rules and expert advice.</p>
        </div>
      </div>
    </div>
  );
}
