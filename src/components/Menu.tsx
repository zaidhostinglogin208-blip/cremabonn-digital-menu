"use client";
import { useMemo, useState } from "react";
import { categories, seedMenu, type MenuItem } from "@/lib/menu";

export default function Menu({ initialItems }: { initialItems: MenuItem[] | null }) {
  const [search,setSearch]=useState("");
  const [category,setCategory]=useState("All Categories");
  const items = initialItems ?? seedMenu.map((x,i)=>({...x,id:String(i)}));
  const filtered=useMemo(()=>items.filter(p=>p.available && (category==="All Categories"||p.category===category) && p.name.toLowerCase().includes(search.toLowerCase())),[items,search,category]);
  return <>
    <div className="order-banner" role="note" aria-label="How to place an order">
      <span className="order-banner-mark" aria-hidden="true">✦</span>
      <span><strong>Found something you love?</strong> Browse the menu here, then place your order directly at our counter.</span>
    </div>
    <main className="container">
      <h2>Our Menu</h2><p className="intro">Explore our freshly prepared favourites. Order at the counter.</p>
      <div className="controls"><input aria-label="Search menu" placeholder="Search food, pastry, coffee..." value={search} onChange={e=>setSearch(e.target.value)}/><select aria-label="Filter category" value={category} onChange={e=>setCategory(e.target.value)}><option>All Categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select></div>
      <p className="intro">{filtered.length} available items · Prices in INR</p>
      {categories.filter(c=>category==="All Categories"||category===c).map(c=>{const group=filtered.filter(p=>p.category===c);return group.length?<section className="category" key={c}><h3>{c}</h3>{group.map(p=><div className="menu-row" key={p.id}><span>{p.name}</span><span className="price">₹{p.price}</span></div>)}</section>:null})}
      {!filtered.length&&<p>No available items found. Try another search or category.</p>}
      <aside className="counter-note"><strong>Order at the Counter</strong><p>This website is for menu viewing only. Please tell our staff what you would like to order. Online ordering and payment are not available here.</p></aside>
    </main>
  </>;
}
