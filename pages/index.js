import React, { useMemo, useState } from "react";

/********************
 * ACE'S SIGNATURE CLOTHING – FRONTEND
 * - Dark textured background (/bg-texture.png)
 * - Harrods-style mega menu with your 3 editorial tiles (/Panel1.png..3.png)
 * - Demo checkout
 ********************/

const CATEGORIES = ["All", "Smart Casual", "Street Casual", "Footwear", "Accessories"];
const PANEL_IMAGES = ["/Panel1.png", "/Panel2.png", "/Panel3.png"];

// Demo products (swap to Shopify later)
const SAMPLE = [
  { id:"sc1", title:"Merino Polo Knit", category:"Smart Casual", price:55, was:75, img:"https://images.unsplash.com/photo-1520975661595-64546b372584?q=80&w=1200&auto=format&fit=crop" },
  { id:"sc2", title:"Tailored Chino Trouser", category:"Smart Casual", price:49, img:"https://images.unsplash.com/photo-1521123845560-14093637aa7a?q=80&w=1200&auto=format&fit=crop" },
  { id:"st1", title:"Graphic Eagle Tee", category:"Street Casual", price:28, was:32, img:"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop" },
  { id:"st2", title:"Heavyweight Hoodie – Crown", category:"Street Casual", price:58, was:70, img:"https://images.unsplash.com/photo-1520975922324-8d08a03da7e0?q=80&w=1200&auto=format&fit=crop" },
  { id:"ft1", title:"Minimal Leather Sneaker – Gold Star", category:"Footwear", price:85, was:110, img:"https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop" },
  { id:"ac1", title:"Signature Cap – Five Stars", category:"Accessories", price:22, img:"https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop" },
];

function cx(...a){return a.filter(Boolean).join(" ");}

export default function Index(){
  const [activeCat, setActiveCat] = useState("All");
  const [q, setQ] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filtered = useMemo(()=> SAMPLE
    .filter(p => activeCat==="All" ? true : p.category===activeCat)
    .filter(p => !q.trim() || p.title.toLowerCase().includes(q.toLowerCase()))
  ,[activeCat,q]);

  const subtotal = cart.reduce((s,i)=> s + i.price*i.qty, 0);

  function addToCart(p){
    setCart(prev=>{
      const i = prev.findIndex(x=>x.id===p.id);
      if(i>-1){ const n=[...prev]; n[i]={...n[i], qty:n[i].qty+1}; return n; }
      return [...prev, {...p, qty:1}];
    });
    setShowCart(true);
  }

  const bgTextureUrl = "/bg-texture.png";

  return (
    <div className="min-h-screen text-white" style={{backgroundImage:`linear-gradient(rgba(0,0,0,0.65),rgba(0,0,0,0.75)), url(${bgTextureUrl})`, backgroundSize:'cover', backgroundAttachment:'fixed'}}>

      {/* Utility bar */}
      <div className="bg-red-900/60 border-b border-red-700/60 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between text-neutral-200">
          <div>United Kingdom ▾</div>
          <div className="flex items-center gap-4">
            <button className="hover:text-white">Help</button>
            <button className="hover:text-white">Sign in / Register</button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-black/50 bg-black/70 border-b border-yellow-500/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <img src="/Main Logo.png" alt="Ace's logo" className="h-10 w-auto" />
              <span className="text-xl sm:text-2xl font-semibold tracking-tight">Ace's Signature Clothing</span>
            </div>

            {/* Mega Menu */}
            <nav className="hidden md:flex items-center gap-6 relative">
              {['Designers','New In','Women','Men','Accessories','Footwear','Sale'].map((label) => (
                <div key={label} className="relative group">
                  <button className="hover:text-yellow-400 px-2 py-1">{label}</button>

                  {/* Panel */}
                  <div className="pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 top-full pt-3">
                    <div className="rounded-2xl border border-yellow-700/40 bg-black/95 shadow-xl w-[960px] p-6">
                      {/* Image row */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        {PANEL_IMAGES.map((src,idx)=> (
                          <a key={idx} href="#" className="relative block overflow-hidden rounded-2xl border border-yellow-700/40 group/item">
                            <img src={src} alt={`Editorial ${idx+1}`} className="h-44 w-full object-cover group-hover/item:scale-105 transition-transform duration-300"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-2 left-3 text-sm font-medium">Editorial {idx+1}</div>
                          </a>
                        ))}
                      </div>

                      {/* Link columns */}
                      <div className="grid grid-cols-3 gap-6">
                        <div>
                          <div className="mb-2 font-semibold text-yellow-400">Featured</div>
                          <ul className="space-y-1 text-sm text-neutral-200">
                            <li><a className="hover:text-yellow-400" href="#">Five‑Star Capsule</a></li>
                            <li><a className="hover:text-yellow-400" href="#">Diamond Edition</a></li>
                            <li><a className="hover:text-yellow-400" href="#">Just Landed</a></li>
                          </ul>
                        </div>
                        <div>
                          <div className="mb-2 font-semibold text-yellow-400">Smart Casual</div>
                          <ul className="space-y-1 text-sm text-neutral-200">
                            <li><a className="hover:text-yellow-400" href="#">Polos</a></li>
                            <li><a className="hover:text-yellow-400" href="#">Shirts</a></li>
                            <li><a className="hover:text-yellow-400" href="#">Chinos</a></li>
                            <li><a className="hover:text-yellow-400" href="#">Knits</a></li>
                          </ul>
                        </div>
                        <div>
                          <div className="mb-2 font-semibold text-yellow-400">Street Casual</div>
                          <ul className="space-y-1 text-sm text-neutral-200">
                            <li><a className="hover:text-yellow-400" href="#">Hoodies</a></li>
                            <li><a className="hover:text-yellow-400" href="#">Graphic Tees</a></li>
                            <li><a className="hover:text-yellow-400" href="#">Cargo Trousers</a></li>
                            <li><a className="hover:text-yellow-400" href="#">Sneakers</a></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-2 flex-1 max-w-md mx-6">
              <input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search polos, hoodies, chinos..."
                className="w-full rounded-xl border border-yellow-600/40 bg-black/30 px-4 py-2 text-white placeholder:text-yellow-200/60 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <button onClick={() => setShowCart(true)} className="relative rounded-xl border border-yellow-600/60 px-3 py-2">
              <span className="font-medium">Cart</span>
              <span className="ml-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-yellow-500 px-2 text-sm text-black">{cart.length}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero with your logo */}
      <section className="border-b border-red-800/40 py-16 grid place-items-center">
        <img src="/Main Logo.png" alt="Ace's hero logo" className="max-h-60 md:max-h-72 w-auto drop-shadow-[0_0_20px_rgba(234,179,8,0.25)]" />
      </section>

      {/* Catalog */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3">
          <div className="sticky top-24 space-y-6">
            <section className="rounded-2xl border border-yellow-700/50 bg-black/50 p-4 shadow-sm">
              <h3 className="text-lg font-semibold mb-3">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(c => (
                  <button
                    key={c}
                    onClick={() => setActiveCat(c)}
                    className={cx(
                      "rounded-full border px-3 py-1 text-sm transition",
                      activeCat === c ? "bg-yellow-500 text-black border-yellow-500" : "border-yellow-700/50 hover:bg-black/40"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </section>
          </div>
        </aside>

        <section className="lg:col-span-9">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-semibold">{activeCat === "All" ? "All Products" : activeCat}</h2>
            <div className="text-sm text-yellow-400">{filtered.length} items</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(p => (
              <article key={p.id} className="group rounded-2xl border border-yellow-700/50 bg-black/50 shadow-sm overflow-hidden transition hover:shadow-lg hover:border-yellow-500/60">
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e)=>{e.currentTarget.src="/Panel1.png";}}
                />
                <div className="p-3">
                  <h3 className="line-clamp-1 font-medium">{p.title}</h3>
                  <div className="mt-1 flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold">£{p.price}</span>
                      {p.was && <span className="text-sm text-neutral-400 line-through">£{p.was}</span>}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <button onClick={() => addToCart(p)} className="flex-1 rounded-xl bg-yellow-500 px-3 py-2 text-sm text-black hover:opacity-90">Add</button>
                    <button className="flex-1 rounded-xl border border-red-700 px-3 py-2 text-sm">Details</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Cart */}
      <div className={cx(
        "fixed inset-y-0 right-0 z-40 w-full max-w-md transform bg-black/95 shadow-2xl transition-transform duration-300 border-l border-red-800/60",
        showCart ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-yellow-700/40 p-4">
            <h3 className="text-lg font-semibold">Your cart</h3>
            <button onClick={() => setShowCart(false)} className="rounded-lg border border-yellow-700/50 px-3 py-1">Close</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? <p className="text-neutral-300">Your cart is empty.</p> : null}
            {cart.map(item => (
              <div key={item.id} className="flex gap-3 rounded-xl border border-yellow-700/40 p-3">
                <img src={item.img} alt="" className="h-16 w-16 rounded-lg object-cover" onError={(e)=>{e.currentTarget.src="/Panel2.png"}}/>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div><h4 className="font-medium">{item.title}</h4></div>
                    <div className="font-semibold">£{(item.qty * item.price).toFixed(2)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-yellow-700/40 p-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-neutral-300">Subtotal</span>
              <span className="font-semibold">£{subtotal.toFixed(2)}</span>
            </div>
            <button className="w-full rounded-xl bg-yellow-500 px-4 py-3 text-black hover:opacity-90">Checkout (demo)</button>
            <p className="mt-2 text-center text-xs text-neutral-400">Demo checkout shown. Connect Shopify to enable live checkout.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
