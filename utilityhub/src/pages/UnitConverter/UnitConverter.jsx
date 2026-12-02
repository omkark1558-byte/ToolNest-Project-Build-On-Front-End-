import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./UnitConverter.css";

const units = {
  length: { Meter: 1, Kilometer: 1000, Centimeter: .01, Millimeter: .001, Mile: 1609.344, Foot: .3048, Inch: .0254 },
  weight: { Gram: 1, Kilogram: 1000, Pound: 453.59237, Ounce: 28.349523125 },
  temperature: { Celsius: "C", Fahrenheit: "F", Kelvin: "K" }
};
function convert(value, from, to, category) {
  if (category !== "temperature") return value * units[category][from] / units[category][to];
  let celsius = value;
  if (from === "Fahrenheit") celsius = (value - 32) * 5 / 9;
  if (from === "Kelvin") celsius = value - 273.15;
  if (to === "Fahrenheit") return celsius * 9 / 5 + 32;
  if (to === "Kelvin") return celsius + 273.15;
  return celsius;
}
export default function UnitConverter() {
  const [category,setCategory]=useState("length"),[value,setValue]=useState(""),[from,setFrom]=useState("Meter"),[to,setTo]=useState("Kilometer"),[precision,setPrecision]=useState(2);
  const options=Object.keys(units[category]);
  const result=useMemo(()=>value.trim()==="" || !Number.isFinite(Number(value)) ? null : convert(Number(value),from,to,category),[value,from,to,category]);
  const changeCategory=(next)=>{setCategory(next);const opts=Object.keys(units[next]);setFrom(opts[0]);setTo(opts[1]);setValue("");};
  const copy=async()=>{if(result===null)return;try{await navigator.clipboard.writeText(result.toFixed(precision));}catch{window.prompt("Copy the result:",result.toFixed(precision));}};
  return <main className="tool-page">
    <Link to="/" className="back-link">← Dashboard</Link>
    <header className="tool-heading"><h1>Unit Converter</h1><p>Convert common measurements quickly and accurately.</p></header>
    <section className="tool-panel">
      <label>Measurement</label><div className="category-buttons">{Object.keys(units).map(k=><button type="button" key={k} className={category===k?"active":""} onClick={()=>changeCategory(k)}>{k[0].toUpperCase()+k.slice(1)}</button>)}</div>
      <div className="form-group"><label htmlFor="unit-value">Value</label><input id="unit-value" type="number" step="any" value={value} onChange={e=>setValue(e.target.value)} placeholder="Enter a value"/></div>
      <div className="unit-fields"><div><label htmlFor="unit-from">From</label><select id="unit-from" value={from} onChange={e=>setFrom(e.target.value)}>{options.map(o=><option key={o}>{o}</option>)}</select></div><button className="swap-btn" type="button" onClick={()=>{setFrom(to);setTo(from)}} aria-label="Swap units">⇄</button><div><label htmlFor="unit-to">To</label><select id="unit-to" value={to} onChange={e=>setTo(e.target.value)}>{options.map(o=><option key={o}>{o}</option>)}</select></div></div>
      <div className="form-group"><label htmlFor="precision">Decimal places</label><select id="precision" value={precision} onChange={e=>setPrecision(Number(e.target.value))}>{[0,1,2,3,4,5,6].map(n=><option key={n} value={n}>{n}</option>)}</select></div>
      <div className="conversion-result"><span>Converted value</span><strong>{result===null?"—":result.toFixed(precision)}</strong><small>{result===null?"Enter a valid number to see the result":`${from} → ${to}`}</small></div>
      <div className="unit-actions"><button type="button" onClick={copy} disabled={result===null}>Copy result</button><button type="button" className="secondary-action" onClick={()=>{setValue("");setCategory("length");setFrom("Meter");setTo("Kilometer");setPrecision(2)}}>Reset</button></div>
    </section>
  </main>;
}
