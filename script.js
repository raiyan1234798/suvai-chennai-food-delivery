/* Suvai — Chennai food delivery ecosystem DEMO. Simulated backend: shared localStorage state. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const INR=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const AREAS=["Anna Nagar","T. Nagar","Velachery","Adyar","Tambaram","OMR","Porur","Perungudi","Sholinganallur","Guindy","Mylapore","Chromepet"];
const CATS=["All","Biryani","South Indian","North Indian","Chinese","Arabian","Burgers","Pizza","Desserts","Beverages","Healthy","Breakfast"];
const REST=[
["Ambur Star Biryani House","Anna Nagar","Biryani",4.6,28,29,1,"50% OFF up to ₹120"],
["Mylapore Tiffin Room","Mylapore","South Indian",4.8,22,19,2,"Free delivery"],
["Sichuan Wok Co.","Velachery","Chinese",4.4,32,35,5,"Buy 1 Get 1"],
["Al Madina Arabian Kitchen","Adyar","Arabian",4.7,35,39,10,"40% OFF up to ₹150"],
["Burger Barn Chennai","T. Nagar","Burgers",4.5,25,29,3,"Flat ₹100 OFF"],
["Napoli Slice Studio","OMR","Pizza",4.6,30,35,4,"Free garlic bread"],
["Punjabi Rasoi","Porur","North Indian",4.5,34,39,8,"30% OFF"],
["Sweet Karam Coffee","Mylapore","Desserts",4.9,20,15,6,"Free delivery"],
["Green Bowl Salads","Perungudi","Healthy",4.7,24,25,7,"20% OFF healthy"],
["Madurai Kari Dosai Co.","Tambaram","South Indian",4.6,27,25,9,"Flat ₹75 OFF"],
["Chettinad Spice Route","Guindy","North Indian",4.5,33,35,11,"35% OFF"],
["Filter Coffee & Bakes","Sholinganallur","Breakfast",4.8,18,15,13,"Free delivery"]];
const DISH={Biryani:[["Chicken Dum Biryani",329,0],["Mutton Biryani",449,0],["Veg Biryani",229,1],["Egg Biryani",249,0],["Chicken 65",279,0],["Gulab Jamun (4)",99,1]],
"South Indian":[["Masala Dosa",149,1],["Idli Sambar (4)",99,1],["Ven Pongal",129,1],["Filter Coffee",59,1],["Medu Vada (2)",79,1],["Mini Meals",199,1]],
Chinese:[["Hakka Noodles",219,1],["Chilli Chicken",299,0],["Schezwan Fried Rice",249,0],["Veg Manchurian",199,1],["Spring Rolls",169,1],["Sweet Corn Soup",149,1]],
Arabian:[["Chicken Shawarma",199,0],["Alfaham Chicken Half",399,0],["Hummus & Pita",229,1],["Mutton Mandi",549,0],["Falafel Wrap",179,1],["Kunafa",249,1]],
Burgers:[["Smash Chicken Burger",249,0],["Paneer Crunch Burger",219,1],["Cheese Fries",169,1],["Peri Peri Wings",269,0],["Choco Shake",179,1],["Veg Burger",149,1]],
Pizza:[["Margherita",299,1],["Pepperoni Blast",549,0],["Paneer Tikka Pizza",429,1],["Garlic Breadsticks",179,1],["Alfredo Pasta",349,1],["Tiramisu",229,1]],
"North Indian":[["Butter Chicken",349,0],["Paneer Butter Masala",299,1],["Dal Tadka",229,1],["Butter Naan (2)",99,1],["Chicken Tikka",329,0],["Jeera Rice",199,1]],
Desserts:[["Mysore Pak",149,1],["Basundi Cup",129,1],["Chocolate Brownie",169,1],["Kulfi Falooda",199,1],["Carrot Halwa",139,1],["Cold Coffee",159,1]],
Healthy:[["Quinoa Buddha Bowl",299,1],["Grilled Chicken Salad",329,0],["Millet Khichdi",219,1],["Sprout Chaat",149,1],["Green Smoothie",179,1],["Oats Upma",169,1]],
Breakfast:[["Pongal Vadai Combo",159,1],["Poori Masala",139,1],["Croissant",119,1],["Masala Maggi",129,1],["Banana Bread",109,1],["Filter Coffee",59,1]]};
const NAMES=["Priya","Arun","Kavitha","Rahul","Divya","Vikram","Anitha","Karthik","Meera","Suresh","Nisha","Deepak","Lakshmi","Manoj","Revathi","Ashok","Pooja","Rajesh","Sneha","Balaji","Harini","Naveen","Shalini","Gopal","Ishwarya"];
function seed(){
 const restaurants=REST.map((r,i)=>({id:"r"+(i+1),name:r[0],area:r[1],cuisine:r[2],rating:r[3],eta:r[4],fee:r[5],img:"assets/food/f"+r[6]+".jpg",offer:r[7],open:true,fssai:"12426"+(100000+i),commission:18+(i%4)*2}));
 const menu=[];restaurants.forEach((r,ri)=>{(DISH[r.cuisine]||DISH.Biryani).forEach((d,di)=>menu.push({id:r.id+"m"+di,rid:r.id,name:d[0],price:d[1],veg:!!d[2],best:di<2,avail:true,img:"assets/food/f"+(((ri+di)%16)+1)+".jpg",desc:"Freshly prepared · demo menu item",kcal:220+di*70}))});
 const customers=NAMES.map((n,i)=>({id:"c"+(i+1),name:n+" "+["S.","R.","K.","M."][i%4],email:i===0?"customer@demo.in":n.toLowerCase()+"@demo.in",area:AREAS[i%12],points:120+i*35,orders:2+(i%9),ref:"SUVAI"+n.toUpperCase().slice(0,4)+(100+i),member:["Free","Plus","Premium"][i%3],joined:"2026-1"+(i%3)+"-"+(10+i%18),source:["Organic","Referral","Campaign","Search"][i%4]}));
 const riders=["Murugan","Selvam","Imran","Prakash","Vijay","Ramesh","Anbu","Dinesh"].map((n,i)=>({id:"d"+(i+1),name:n,email:i===0?"rider@demo.in":n.toLowerCase()+"@demo.in",area:AREAS[(i*2)%12],online:i<6,vehicle:["Bike","Scooter","EV Scooter"][i%3],rating:(4.5+i%5/10).toFixed(1),earnings:4200+i*650,trips:80+i*23,verified:true}));
 const orders=[],ledger=[];let seq=1000;
 for(let i=0;i<30;i++){const r=restaurants[i%12],c=customers[i%25],sub=260+(i*47)%620,del=r.fee,tax=Math.round(sub*.05),disc=i%3?0:60,total=sub+del+15+tax-disc;
  orders.push({id:"SV"+(++seq),cid:c.id,rid:r.id,items:[{name:(DISH[r.cuisine][i%6])[0],qty:1+(i%2),price:Math.round(sub/(1+i%2))}],sub,del,tax,disc,total,status:"delivered",pay:["UPI","Card","COD"][i%3],at:"2026-12-"+String(2+i%19).padStart(2,"0"),area:c.area,otp:"1234",riderId:riders[i%8].id,points:Math.floor(total/10),rated:i%2?5:4});
  ledger.push({id:"L"+i,order:"SV"+seq,type:"Customer collection",amt:total},{id:"Lc"+i,order:"SV"+seq,type:"Platform commission",amt:Math.round(sub*r.commission/100)},{id:"Lr"+i,order:"SV"+seq,type:"Restaurant settlement",amt:sub-Math.round(sub*r.commission/100)},{id:"Ld"+i,order:"SV"+seq,type:"Rider earning",amt:del+30});}
 return {restaurants,menu,customers,riders,orders,ledger,seq,
 coupons:[{code:"FIRST50",desc:"50% OFF first order up to ₹150",pct:50,cap:150,min:199,active:true,newUser:true},{code:"CHENNAI100",desc:"Flat ₹100 OFF above ₹499",flat:100,min:499,active:true},{code:"FREEDEL",desc:"Free delivery above ₹299",freeDel:true,min:299,active:true},{code:"BIRYANI30",desc:"30% OFF biryani up to ₹120",pct:30,cap:120,min:249,active:true}],
 campaigns:[{name:"Welcome Chennai",type:"New-user",area:"All Chennai",budget:50000,conv:312,active:true},{name:"Anna Nagar Lunch Rush",type:"Lunch",area:"Anna Nagar",budget:15000,conv:148,active:true},{name:"Weekend Biryani Fest",type:"Festival",area:"OMR",budget:25000,conv:205,active:true},{name:"Win-back 15 days",type:"Win-back",area:"All Chennai",budget:10000,conv:64,active:false}],
 reviews:[{rid:"r1",by:"Priya S.",stars:5,text:"Biryani arrived hot, raita fresh. (demo review)"},{rid:"r2",by:"Arun R.",stars:5,text:"Best dosa near Mylapore. (demo review)"},{rid:"r4",by:"Meera K.",stars:4,text:"Shawarma juicy, delivery quick. (demo review)"}],
 config:{refReward:100,refMin:299,pointsPer100:10,pointValue:1},wishlist:[],cart:{rid:null,items:{}},addresses:[{label:"Home",text:"12, 2nd Avenue, Anna Nagar, Chennai 600040"}]};
}
let DB;try{DB=JSON.parse(localStorage.getItem("suvai-db-v1"))||seed()}catch(e){DB=seed()}
let session=JSON.parse(localStorage.getItem("suvai-session")||"null");
let ui={cat:"All",q:"",area:"Anna Nagar",veg:false,sort:"pop",tab:"home",rest:null,coupon:null,pay:"UPI",adminTab:"overview",restTab:"orders",delTab:"requests"};
function save(){localStorage.setItem("suvai-db-v1",JSON.stringify(DB))}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
const R=id=>DB.restaurants.find(r=>r.id===id), M=id=>DB.menu.find(m=>m.id===id), C=id=>DB.customers.find(c=>c.id===id), D=id=>DB.riders.find(d=>d.id===id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
window.addEventListener("storage",e=>{if(e.key==="suvai-db-v1"){DB=JSON.parse(e.newValue);render()}});
function route(){return (location.hash.replace("#/","")||"customer").split("/")[0]}
function cartItems(){return Object.entries(DB.cart.items).map(([id,qty])=>({...M(id),qty})).filter(x=>x.name)}
function cartTotals(){const items=cartItems(),sub=items.reduce((a,i)=>a+i.price*i.qty,0),r=DB.cart.rid?R(DB.cart.rid):null;
 let disc=0,del=r?r.fee:0;const cp=ui.coupon;
 if(cp&&sub>=cp.min){if(cp.pct)disc=Math.min(cp.cap,Math.round(sub*cp.pct/100));if(cp.flat)disc=cp.flat;if(cp.freeDel)del=0}
 const tax=Math.round(sub*.05),platform=items.length?15:0;return{items,sub,del:items.length?del:0,tax,platform,disc,total:sub+del+tax+platform-disc}}
/* ---------- shell / login ---------- */
function shell(inner){
 const rt=route();
 return `<header class="top"><a class="logo" href="#/customer">Suvai<span>.</span><small>CHENNAI · TASTE, DELIVERED</small></a>
 <nav class="portals">${["customer","restaurant","delivery","admin"].map(p=>`<a class="${rt===p?"on":""}" href="#/${p}">${p[0].toUpperCase()+p.slice(1)}</a>`).join("")}
 ${session?`<a href="#" data-act="logout">Logout (${esc(session.role)})</a>`:""}</nav></header>
 ${demoBar()}
 <main class="wrap">${inner}</main>
 ${rt==="customer"?`<nav class="bottomnav">${[["home","⌂","Home"],["search","⌕","Search"],["offers","%","Offers"],["orders","▤","Orders"],["profile","◉","Profile"]].map(n=>`<a href="#" data-act="ctab" data-v="${n[0]}" class="${ui.tab===n[0]?"on":""}"><i>${n[1]}</i>${n[2]}</a>`).join("")}</nav>
 ${tourOverlay()}${cartItems().length&&ui.tab!=="cart"?`<a class="cartbar" href="#" data-act="ctab" data-v="cart"><span>${cartItems().reduce((a,i)=>a+i.qty,0)} items · ${INR(cartTotals().sub)}</span><span>View cart →</span></a>`:""}`:""}`;
}
function loginView(role){
 return shell(`<div class="login"><h1>Welcome to Suvai<span style="color:var(--saff)">.</span></h1>
 <p class="mut mt">One ecosystem, four portals, one shared order state. Pick a demo role — password <b>demo123</b> for all.</p>
 <div class="roles mt">${[["customer","customer@demo.in","Order food, loyalty, referrals"],["restaurant","restaurant@demo.in","Ambur Star Biryani House"],["delivery","rider@demo.in","Murugan · Anna Nagar"],["admin","admin@demo.in","Operations & finance"]].map(r=>`<button data-act="login" data-role="${r[0]}" data-email="${r[1]}">${r[0][0].toUpperCase()+r[0].slice(1)}<small>${r[1]}<br>${r[2]}</small></button>`).join("")}</div>
 <form class="form panel mt" id="loginForm"><label>Email<input name="email" value="${role}@demo.in" required></label>
 <label>Password<input name="pw" type="password" value="demo123" required></label>
 <button class="btn">Login to ${role}</button><span class="mut">Demo auth only — OTP architecture simulated. Register: any email + demo123 creates a demo customer.</span></form></div>`);
}
/* ---------- customer ---------- */
function restCard(r){return `<article class="card"><a href="#" data-act="openRest" data-id="${r.id}"><img src="${r.img}" alt="${esc(r.name)}" loading="lazy"></a><div class="bd">
 <div class="row between"><h3>${esc(r.name)}</h3><span class="badge">★ ${r.rating}</span></div>
 <p class="mut">${r.cuisine} · ${r.area} · ${r.eta} min · ${r.fee?INR(r.fee)+" delivery":"Free delivery"}</p>
 <p class="mt"><span class="badge s">${esc(r.offer)}</span> ${r.open?"":'<span class="badge r">Closed</span>'}
 <button class="chip" style="float:right;padding:5px 11px" data-act="wish" data-id="${r.id}">${DB.wishlist.includes(r.id)?"♥ Saved":"♡ Save"}</button></p></div></article>`}
function custHome(){
 let list=DB.restaurants.filter(r=>(ui.cat==="All"||r.cuisine===ui.cat)&&(r.name+" "+r.cuisine+" "+r.area).toLowerCase().includes(ui.q.toLowerCase()));
 if(ui.veg)list=list.filter(r=>DB.menu.some(m=>m.rid===r.id&&m.veg));
 list.sort((a,b)=>ui.sort==="fast"?a.eta-b.eta:ui.sort==="rating"?b.rating-a.rating:b.rating*b.eta-a.rating*a.eta);
 const me=C("c1");
 return `<section class="hero"><div><span class="badge s">CHENNAI FIRST · ${ui.area.toUpperCase()}</span>
 <h1 class="mt">Suvaiyaana saapadu,<br>seekiram veetuku.</h1>
 <p>Great food, honest prices, no hidden fees. Transparent bill before you pay, live tracking, loyalty points on every order.</p>
 <div class="row"><select id="areaSel" style="max-width:210px">${AREAS.map(a=>`<option ${a===ui.area?"selected":""}>${a}</option>`).join("")}</select>
 <button class="btn" data-act="ctab" data-v="offers">First order 50% OFF</button></div>
 <p class="mut" style="color:#cfe5d6">Delivering to ${ui.area} · avg ${Math.round(DB.restaurants.reduce((a,r)=>a+r.eta,0)/12)} min · ${me.points} loyalty points</p></div>
 <img src="assets/food/f1.jpg" alt="Biryani"></section>
 <div class="chips">${CATS.map(c=>`<button class="chip ${ui.cat===c?"on":""}" data-act="cat" data-v="${c}">${c}</button>`).join("")}</div>
 <div class="row"><input id="search" placeholder="Search biryani, dosa, restaurants…" value="${esc(ui.q)}" style="flex:2;min-width:200px">
 <select id="sort" style="flex:1;min-width:140px"><option value="pop">Recommended</option><option value="fast" ${ui.sort==="fast"?"selected":""}>Fastest</option><option value="rating" ${ui.sort==="rating"?"selected":""}>Top rated</option></select>
 <button class="chip ${ui.veg?"on":""}" data-act="veg">Veg options</button></div>
 <h2 class="mt">Popular near ${ui.area}</h2><p class="mut">Demo restaurants & ratings for product demonstration.</p>
 <div class="grid mt">${list.map(restCard).join("")||'<p class="mut">No matches — try another search.</p>'}</div>`;
}
function custRest(){
 const r=R(ui.rest);if(!r)return custHome();
 const items=DB.menu.filter(m=>m.rid===r.id);
 return `<button class="btn o sm" data-act="back">← All restaurants</button>
 <img class="cover mt" src="${r.img}" alt="${esc(r.name)}">
 <div class="row between mt"><div><h2>${esc(r.name)}</h2><p class="mut">${r.cuisine} · ${r.area}, Chennai · ${r.eta} min · FSSAI ${r.fssai} (demo)</p></div>
 <span class="badge">★ ${r.rating}</span></div><p class="mt"><span class="badge s">${esc(r.offer)}</span></p>
 <h3 class="mt">Menu</h3><div class="grid mt">${items.map(m=>`<article class="card"><img src="${m.img}" alt="${esc(m.name)}" loading="lazy"><div class="bd">
  <h3><span class="veg ${m.veg?"":"nv"}"></span> ${esc(m.name)}</h3><p class="mut">${m.desc} · ${m.kcal} kcal ${m.best?'· <b style="color:var(--saff)">Bestseller</b>':""}</p>
  <div class="row between mt"><span class="price">${INR(m.price)}</span>
  ${DB.cart.items[m.id]?`<span class="qty"><button data-act="qty" data-id="${m.id}" data-d="-1">−</button>${DB.cart.items[m.id]}<button data-act="qty" data-id="${m.id}" data-d="1">+</button></span>`
  :`<button class="btn sm" data-act="add" data-id="${m.id}" ${m.avail&&r.open?"":"disabled"}>${m.avail?"ADD +":"Unavailable"}</button>`}</div></div></article>`).join("")}</div>
 <h3 class="mt">Reviews</h3><div class="panel mt">${DB.reviews.filter(v=>v.rid===r.id).map(v=>`<p>★${v.stars} <b>${esc(v.by)}</b> — ${esc(v.text)}</p>`).join("")||'<p class="mut">No reviews yet.</p>'}</div>`;
}
function custCart(){
 const t=cartTotals();if(!t.items.length)return `<h2>Your cart is empty</h2><p class="mut mt">Add something tasty.</p><button class="btn mt" data-act="ctab" data-v="home">Browse restaurants</button>`;
 const r=R(DB.cart.rid);
 return `<h2>Cart · ${esc(r.name)}</h2><div class="two mt"><section class="panel">
 ${t.items.map(i=>`<div class="row between" style="padding:10px 0;border-bottom:1px solid var(--line)"><span><span class="veg ${i.veg?"":"nv"}"></span> ${esc(i.name)}<br><span class="mut">${INR(i.price)} each</span></span>
 <span class="qty"><button data-act="qty" data-id="${i.id}" data-d="-1">−</button>${i.qty}<button data-act="qty" data-id="${i.id}" data-d="1">+</button></span><b>${INR(i.price*i.qty)}</b></div>`).join("")}
 <form class="row mt" id="couponForm"><input name="code" placeholder="Coupon code (try FIRST50)" style="flex:1"><button class="btn g">Apply</button></form>
 <p class="mut mt">${DB.coupons.filter(c=>c.active).map(c=>`<b>${c.code}</b> ${c.desc}`).join(" · ")}</p>
 ${ui.coupon?`<p class="mt"><span class="badge">Applied ${ui.coupon.code}</span></p>`:""}
 </section><section class="panel"><h3>Transparent bill</h3>
 ${[["Food subtotal",t.sub],["Delivery fee",t.del],["Platform fee",t.platform],["GST (5%)",t.tax],["Discount",-t.disc]].map(x=>`<div class="row between" style="padding:7px 0"><span class="mut">${x[0]}</span><b>${x[1]<0?"−":""}${INR(Math.abs(x[1]))}</b></div>`).join("")}
 <hr><div class="row between" style="padding:10px 0"><b>To pay</b><b style="font-size:21px">${INR(t.total)}</b></div>
 <label>Deliver to<select id="addr">${DB.addresses.map(a=>`<option>${a.label}: ${a.text}</option>`).join("")}</select></label>
 <label class="mt">Payment (simulated)<select id="pay">${["UPI","Card","Net banking","Cash on delivery"].map(p=>`<option ${ui.pay===p?"selected":""}>${p}</option>`).join("")}</select></label>
 <button class="btn mt" style="width:100%" data-act="checkout">Place order · ${INR(t.total)}</button>
 <p class="mut mt">Demo checkout — no real payment is taken. Earn ${Math.floor(t.total/10)} loyalty points.</p></section></div>`;
}
const STEPS=["placed","accepted","preparing","ready","assigned","picked","delivered"];
const STEP_L={placed:"Order placed",accepted:"Restaurant accepted",preparing:"Preparing your food",ready:"Ready for pickup",assigned:"Rider assigned",picked:"Picked up · on the way",delivered:"Delivered"};
function orderCard(o,actions=""){
 const idx=STEPS.indexOf(o.status);
 return `<article class="panel"><div class="row between"><div><h3>${o.id} · ${esc(R(o.rid)?.name||"")}</h3>
 <p class="mut">${o.at} · ${o.items.map(i=>i.qty+"× "+esc(i.name)).join(", ")} · ${o.pay}</p></div>
 <div style="text-align:right"><b>${INR(o.total)}</b><br><span class="badge ${o.status==="rejected"?"r":"s"}">${o.status.toUpperCase()}</span></div></div>
 ${o.status!=="rejected"?`<div class="timeline mt">${STEPS.map((s,i)=>`<div class="tl ${i<idx?"done":i===idx?"now":""}"><i>${i<idx?"✓":i+1}</i><span>${STEP_L[s]}${s==="assigned"&&o.riderId?" · "+esc(D(o.riderId)?.name||""):""}</span></div>`).join("")}</div>
 <p class="mut">Delivery OTP (demo): <b>${o.otp}</b> · Points: ${o.points}</p>`:`<p class="mut mt">Rejected: ${esc(o.reason||"")}</p>`}
 <div class="row mt">${actions}</div></article>`;
}
function custOrders(){
 const mine=DB.orders.filter(o=>o.cid==="c1").slice().reverse();
 return `<h2>Your orders</h2><div class="form mt">${mine.map(o=>orderCard(o,
  `${o.status==="delivered"&&!o.rated?`<span class="row">${[5,4,3].map(s=>`<button class="chip" data-act="rate" data-id="${o.id}" data-v="${s}">★ ${s}</button>`).join("")}</span>`:""}
   <button class="btn o sm" data-act="reorder" data-id="${o.id}">Reorder</button>`)).join("")||'<p class="mut">No orders yet.</p>'}</div>`;
}
function custProfile(){
 const me=C("c1"),link="https://suvai.demo/invite/"+me.ref;
 return `<h2>Vanakkam, ${esc(me.name)}</h2><div class="stats mt">
 <div class="stat"><b>${me.points}</b><span>LOYALTY POINTS (= ${INR(me.points)})</span></div>
 <div class="stat"><b>${DB.orders.filter(o=>o.cid==="c1").length}</b><span>ORDERS</span></div>
 <div class="stat"><b>${me.member}</b><span>MEMBERSHIP</span></div>
 <div class="stat"><b>${DB.wishlist.length}</b><span>WISHLIST</span></div></div>
 <div class="two mt"><section class="panel"><h3>Refer & earn ${INR(DB.config.refReward)}</h3>
 <p class="mut mt">Your code <b>${me.ref}</b> · friend gets first-order offer, you earn on their first order above ${INR(DB.config.refMin)}.</p>
 <div class="row mt"><a class="btn g sm" target="_blank" href="https://wa.me/?text=${encodeURIComponent("Try Suvai Chennai food delivery: "+link)}">WhatsApp invite</a>
 <button class="btn o sm" data-act="copy" data-v="${link}">Copy link</button></div>
 <h3 class="mt">Membership</h3><div class="row mt">${["Free","Plus","Premium"].map(m=>`<button class="chip ${me.member===m?"on":""}" data-act="member" data-v="${m}">${m}</button>`).join("")}</div>
 <p class="mut mt">Plus: extra offers · Premium: exclusive deals. Demo tiers, benefits configurable by admin.</p></section>
 <section class="panel"><h3>Addresses</h3>${DB.addresses.map(a=>`<p class="mt"><b>${a.label}</b><br><span class="mut">${a.text}</span></p>`).join("")}
 <form class="form mt" id="addrForm"><input name="text" placeholder="Add address, Chennai PIN" required><button class="btn o sm">Add address</button></form>
 <h3 class="mt">Support</h3><p class="mut mt">Demo support: help@suvai.demo · 1800-000-000</p>
 <button class="btn o sm mt" data-act="reset">Reset demo data</button></section></div>`;
}
function custOffers(){
 return `<h2>Offers for you</h2><div class="grid mt">${DB.coupons.filter(c=>c.active).map(c=>`<article class="card"><div class="bd">
 <span class="badge s">${c.code}</span><h3 class="mt">${esc(c.desc)}</h3><p class="mut">Min order ${INR(c.min)}${c.newUser?" · new users":""}</p>
 <button class="btn sm mt" data-act="useCoupon" data-v="${c.code}">Use coupon</button></div></article>`).join("")}
 ${DB.campaigns.filter(c=>c.active).map(c=>`<article class="card"><div class="bd"><span class="badge">${c.type}</span>
 <h3 class="mt">${esc(c.name)}</h3><p class="mut">${c.area} campaign</p></div></article>`).join("")}</div>`;
}
function customerView(){
 if(ui.rest)return custRest();
 return {home:custHome,search:custHome,offers:custOffers,orders:custOrders,profile:custProfile,cart:custCart}[ui.tab]?.()||custHome();
}
/* ---------- restaurant ---------- */
function restaurantView(){
 const r=R("r1"),mine=DB.orders.filter(o=>o.rid==="r1"),today=mine.filter(o=>o.status!=="rejected");
 const rev=today.reduce((a,o)=>a+o.sub,0),settled=DB.ledger.filter(l=>l.type==="Restaurant settlement").reduce((a,l)=>a+l.amt,0);
 const tabs=[["orders","Orders"],["menu","Menu"],["finance","Financials"],["reviews","Reviews"]];
 let body="";
 if(ui.restTab==="orders")body=`<div class="form">${mine.slice().reverse().map(o=>orderCard(o,
   o.status==="placed"?`<button class="btn sm" data-act="ord" data-id="${o.id}" data-v="accepted">Accept (25 min)</button><button class="btn rd sm" data-act="ord" data-id="${o.id}" data-v="rejected">Reject</button>`:
   o.status==="accepted"?`<button class="btn sm" data-act="ord" data-id="${o.id}" data-v="preparing">Start preparing</button>`:
   o.status==="preparing"?`<button class="btn sm" data-act="ord" data-id="${o.id}" data-v="ready">Mark ready · handover</button>`:
   `<span class="mut">${o.status==="delivered"?"Completed":"With rider / awaiting assignment"}</span>`)).join("")||'<p class="mut">No orders yet — place one as customer.</p>'}</div>`;
 if(ui.restTab==="menu")body=`<form class="form panel" id="menuForm"><h3>Add dish</h3><div class="form2">
   <label>Name<input name="name" required placeholder="Chicken Biryani"></label><label>Price ₹<input name="price" type="number" min="10" required></label></div>
   <label><span><input type="checkbox" name="veg" style="width:auto"> Vegetarian</span></label><button class="btn g">Add to menu</button></form>
   <div class="grid mt">${DB.menu.filter(m=>m.rid==="r1").map(m=>`<article class="card"><img src="${m.img}" alt=""><div class="bd"><h3>${esc(m.name)}</h3>
   <p class="mut">${INR(m.price)} · ${m.avail?"Available":"Unavailable"}</p><div class="row mt">
   <button class="btn o sm" data-act="toggleDish" data-id="${m.id}">${m.avail?"Mark unavailable":"Mark available"}</button>
   <button class="btn o sm" data-act="delDish" data-id="${m.id}">Remove</button></div></div></article>`).join("")}</div>`;
 if(ui.restTab==="finance")body=`<div class="stats">${[["Gross sales (demo)",INR(rev)],["Commission "+r.commission+"%",INR(Math.round(rev*r.commission/100))],["Settlements (all demo)",INR(settled)],["Avg order",INR(today.length?rev/today.length:0)]].map(s=>`<div class="stat"><b>${s[1]}</b><span>${s[0]}</span></div>`).join("")}</div>
   <section class="panel mt scroll"><h3>Settlement ledger</h3><table><tr><th>Order</th><th>Type</th><th>Amount</th></tr>
   ${DB.ledger.filter(l=>l.type.includes("settlement")||l.type.includes("commission")).slice(-12).reverse().map(l=>`<tr><td>${l.order}</td><td>${l.type}</td><td>${INR(l.amt)}</td></tr>`).join("")}</table></section>`;
 if(ui.restTab==="reviews")body=`<section class="panel">${DB.reviews.filter(v=>v.rid==="r1").map(v=>`<p>★${v.stars} <b>${esc(v.by)}</b> — ${esc(v.text)}</p>`).join("")||'<p class="mut">No reviews yet.</p>'}
   <h3 class="mt">Your offer</h3><p class="mut">${esc(r.offer)} · platform campaigns managed by admin</p></section>`;
 return `<div class="row between"><div><h2>${esc(r.name)}</h2><p class="mut">Restaurant partner · ${r.area} · ★ ${r.rating}</p></div>
 <button class="chip ${r.open?"on":""}" data-act="toggleOpen">${r.open?"● Open":"○ Closed"}</button></div>
 <div class="stats mt">${[["New orders",mine.filter(o=>o.status==="placed").length],["Active",mine.filter(o=>!["delivered","rejected"].includes(o.status)).length],["Completed",mine.filter(o=>o.status==="delivered").length],["Revenue (demo)",INR(rev)]].map(s=>`<div class="stat"><b>${s[1]}</b><span>${s[0]}</span></div>`).join("")}</div>
 <div class="tabs">${tabs.map(t=>`<button class="${ui.restTab===t[0]?"on":""}" data-act="rtab" data-v="${t[0]}">${t[1]}</button>`).join("")}</div>${body}`;
}
/* ---------- delivery ---------- */
function deliveryView(){
 const me=D("d1"),mine=DB.orders.filter(o=>o.riderId==="d1"),avail=DB.orders.filter(o=>["ready","assigned"].includes(o.status)&&(!o.riderId||o.riderId==="d1"));
 let body="";
 if(ui.delTab==="requests")body=`<div class="form">${avail.map(o=>orderCard(o,
   !o.riderId?`<button class="btn sm" data-act="riderAccept" data-id="${o.id}">Accept delivery</button>`:
   o.status==="assigned"?`<button class="btn sm" data-act="ord" data-id="${o.id}" data-v="picked">Confirm pickup</button>`:
   o.status==="picked"?`<form class="row" data-otp="${o.id}"><input name="otp" placeholder="Customer OTP (demo ${o.otp})" style="max-width:220px"><button class="btn sm">Deliver</button></form>`:"")).join("")
   ||'<p class="mut">No requests. Restaurant must mark an order ready, admin assigns you — or accept a ready order here.</p>'}</div>`;
 if(ui.delTab==="earnings")body=`<div class="stats">${[["Total earnings (demo)",INR(me.earnings)],["Trips",me.trips],["Rating","★ "+me.rating],["Incentive","₹200 / 15 trips"]].map(s=>`<div class="stat"><b>${s[1]}</b><span>${s[0]}</span></div>`).join("")}</div>
  <section class="panel mt"><h3>History</h3>${mine.slice().reverse().map(o=>`<p class="mt">${o.id} · ${esc(R(o.rid)?.name||"")} → ${o.area} · <b>${o.status}</b> · earning ${INR(o.del+30)}</p>`).join("")||'<p class="mut">No trips yet.</p>'}</section>`;
 return `<div class="row between"><div><h2>Vanakkam, ${me.name}</h2><p class="mut">Delivery partner · ${me.vehicle} · ${me.area} · verified (demo)</p></div>
 <button class="chip ${me.online?"on":""}" data-act="toggleOnline">${me.online?"● Online":"○ Offline"}</button></div>
 <div class="tabs">${[["requests","Requests"],["earnings","Earnings & history"]].map(t=>`<button class="${ui.delTab===t[0]?"on":""}" data-act="dtab" data-v="${t[0]}">${t[1]}</button>`).join("")}</div>${body}`;
}
/* ---------- admin ---------- */
function adminView(){
 const o=DB.orders,del=o.filter(x=>x.status==="delivered"),gmv=del.reduce((a,x)=>a+x.total,0),
 comm=DB.ledger.filter(l=>l.type==="Platform commission").reduce((a,l)=>a+l.amt,0),
 repeat=DB.customers.filter(c=>c.orders>3).length;
 const tabs=[["overview","Overview"],["ops","Live ops"],["people","Customers & riders"],["catalog","Restaurants & coupons"],["finance","Finance"],["settings","Settings"]];
 let body="";
 if(ui.adminTab==="overview")body=`<div class="stats">${[["Orders",o.length],["GMV (delivered)",INR(gmv)],["Platform commission",INR(comm)],["Avg order",INR(del.length?gmv/del.length:0)],["Customers",DB.customers.length],["Repeat customers",repeat],["Retention (demo)",Math.round(repeat/DB.customers.length*100)+"%"],["Referral signups",DB.customers.filter(c=>c.source==="Referral").length]].map(s=>`<div class="stat"><b>${s[1]}</b><span>${s[0]}</span></div>`).join("")}</div>
  <section class="panel mt"><h3>Acquisition sources (demo)</h3>${["Organic","Referral","Campaign","Search"].map(s=>{const n=DB.customers.filter(c=>c.source===s).length;return `<p class="mt">${s} · ${n}</p><div class="bar"><i style="width:${n/DB.customers.length*100}%"></i></div>`}).join("")}
  <h3 class="mt">Campaigns</h3>${DB.campaigns.map(c=>`<p class="mt"><b>${esc(c.name)}</b> · ${c.type} · ${c.area} · budget ${INR(c.budget)} · ${c.conv} conversions · ${c.active?"active":"paused"}</p>`).join("")}</section>`;
 if(ui.adminTab==="ops")body=`<div class="form">${o.filter(x=>!["delivered","rejected"].includes(x.status)).slice().reverse().map(x=>orderCard(x,
   ["ready","preparing","accepted","placed"].includes(x.status)?`<select id="assign-${x.id}" style="max-width:220px">${DB.riders.filter(d=>d.online).map(d=>`<option value="${d.id}">${d.name} · ${d.area}</option>`).join("")}</select><button class="btn sm" data-act="assign" data-id="${x.id}">Assign rider</button>`:`<span class="mut">Rider: ${esc(D(x.riderId)?.name||"—")}</span>`)).join("")||'<p class="mut">No live orders. Place one as customer.</p>'}</div>`;
 if(ui.adminTab==="people")body=`<section class="panel scroll"><h3>Customers (${DB.customers.length})</h3><table><tr><th>Name</th><th>Area</th><th>Orders</th><th>Points</th><th>Source</th></tr>
  ${DB.customers.map(c=>`<tr><td>${esc(c.name)}<br><span class="mut">${c.email}</span></td><td>${c.area}</td><td>${c.orders}</td><td>${c.points}</td><td>${c.source}</td></tr>`).join("")}</table></section>
  <section class="panel scroll mt"><h3>Delivery partners</h3><table><tr><th>Name</th><th>Zone</th><th>Vehicle</th><th>Trips</th><th>Status</th></tr>
  ${DB.riders.map(d=>`<tr><td>${d.name}</td><td>${d.area}</td><td>${d.vehicle}</td><td>${d.trips}</td><td>${d.online?"Online":"Offline"}</td></tr>`).join("")}</table></section>`;
 if(ui.adminTab==="catalog")body=`<section class="panel scroll"><h3>Restaurants</h3><table><tr><th>Name</th><th>Area</th><th>Cuisine</th><th>Commission</th><th></th></tr>
  ${DB.restaurants.map(r=>`<tr><td>${esc(r.name)}</td><td>${r.area}</td><td>${r.cuisine}</td><td>${r.commission}%</td><td><button class="btn o sm" data-act="toggleRest" data-id="${r.id}">${r.open?"Close":"Open"}</button></td></tr>`).join("")}</table></section>
  <section class="panel mt"><h3>Coupons</h3>${DB.coupons.map(c=>`<p class="mt"><b>${c.code}</b> ${esc(c.desc)} <button class="chip" data-act="toggleCoupon" data-v="${c.code}">${c.active?"Active":"Paused"}</button></p>`).join("")}
  <form class="row mt" id="couponAdd"><input name="code" placeholder="NEWCODE" required style="flex:1"><input name="desc" placeholder="Description" required style="flex:2"><button class="btn g">Add coupon</button></form></section>`;
 if(ui.adminTab==="finance")body=`<div class="stats">${["Customer collection","Platform commission","Restaurant settlement","Rider earning"].map(t=>`<div class="stat"><b>${INR(DB.ledger.filter(l=>l.type===t).reduce((a,l)=>a+l.amt,0))}</b><span>${t.toUpperCase()}</span></div>`).join("")}</div>
  <section class="panel scroll mt"><h3>Auditable ledger (demo)</h3><table><tr><th>Order</th><th>Type</th><th>Amount</th></tr>
  ${DB.ledger.slice(-20).reverse().map(l=>`<tr><td>${l.order}</td><td>${l.type}</td><td>${INR(l.amt)}</td></tr>`).join("")}</table>
  <p class="mut mt">Customer collections are never counted as platform revenue — commission is separate.</p></section>`;
 if(ui.adminTab==="settings")body=`<form class="form panel" id="cfgForm"><h3>Referral & loyalty config</h3>
  <div class="form2"><label>Referral reward ₹<input name="refReward" type="number" value="${DB.config.refReward}"></label>
  <label>Referral min order ₹<input name="refMin" type="number" value="${DB.config.refMin}"></label>
  <label>Points per ₹100<input name="pointsPer100" type="number" value="${DB.config.pointsPer100}"></label></div>
  <button class="btn g">Save settings</button></form>`;
 return `<h2>Super Admin</h2><p class="mut">Chennai operations · all figures computed live from shared demo state</p>
 <div class="tabs">${tabs.map(t=>`<button class="${ui.adminTab===t[0]?"on":""}" data-act="atab" data-v="${t[0]}">${t[1]}</button>`).join("")}</div>${body}`;
}
/* ---------- demo roles + guided tour ---------- */
const ROLES=[["customer","customer@demo.in","👤 Customer"],["restaurant","restaurant@demo.in","🍽 Restaurant"],["delivery","rider@demo.in","🛵 Rider"],["admin","admin@demo.in","🛠 Admin"]];
function demoBar(){return `<div class="demobar"><b>DEMO ROLES</b>
 ${ROLES.map(r=>`<button class="${session&&session.role===r[0]?"on":""}" data-act="login" data-role="${r[0]}" data-email="${r[1]}" title="${r[1]} / demo123">${r[2]}</button>`).join("")}
 <button class="tourbtn" data-act="tourStart">▶ Guided Tour</button>
 <span class="mut">One-tap demo login · password demo123 · simulated payments/delivery</span></div>`}
let tour=JSON.parse(sessionStorage.getItem("suvai-tour")||"null");
function setTour(t){tour=t;t?sessionStorage.setItem("suvai-tour",JSON.stringify(t)):sessionStorage.removeItem("suvai-tour")}
function loginAs(role,email){session={role,email};localStorage.setItem("suvai-session",JSON.stringify(session));location.hash="#/"+role;render()}
function tourOrder(){return tour&&DB.orders.find(o=>o.id===tour.orderId)}
const TOUR=[
 {role:"customer",tab:"home",title:"Welcome to Suvai (Demo)",text:"This guided tour walks one real demo order through all 4 portals: customer → restaurant → admin → rider → delivered. Everything is simulated, state is shared live. Tap Next and watch the role switch automatically."},
 {role:"customer",tab:"cart",title:"Customer places an order",text:"We added Chicken Dum Biryani from Ambur Star Biryani House with coupon FIRST50. The bill is fully transparent — subtotal, delivery, platform fee, GST, discount. Next places the simulated UPI order.",act(){DB.cart={rid:"r1",items:{r1m0:1,r1m4:1}};ui.coupon=DB.coupons[0]}},
 {role:"customer",tab:"orders",title:"Order placed — live tracking",text:"The customer sees the tracking timeline and delivery OTP. The same order just appeared in the restaurant portal. Next switches you to the restaurant.",act(){placeOrder(true)}},
 {role:"restaurant",rtab:"orders",title:"Restaurant accepts & prepares",text:"You are now the restaurant partner. The incoming order is highlighted. Next accepts it and starts preparing.",act(){const o=tourOrder();if(o&&o.status==="placed")transition(o,"preparing")}},
 {role:"restaurant",rtab:"orders",title:"Ready for pickup",text:"Food is preparing. Next marks it ready for handover — admin and rider portals update instantly.",act(){const o=tourOrder();if(o)transition(o,"ready")}},
 {role:"admin",atab:"ops",title:"Admin assigns a rider",text:"You are now Super Admin in Live Ops. Next assigns Murugan (online, Anna Nagar) using zone + availability logic.",act(){const o=tourOrder();if(o){o.riderId="d1";transition(o,"assigned")}}},
 {role:"delivery",dtab:"requests",title:"Rider picks up",text:"You are now the delivery partner. Next confirms pickup from the restaurant.",act(){const o=tourOrder();if(o)transition(o,"picked")}},
 {role:"delivery",dtab:"requests",title:"OTP delivery",text:"Rider enters the customer's OTP to complete delivery. Next delivers it — loyalty points, restaurant settlement, rider earnings and admin analytics all update from the same state.",act(){const o=tourOrder();if(o)transition(o,"delivered")}},
 {role:"customer",tab:"profile",title:"Delivered — loyalty & referral",text:"Customer earned loyalty points and can reorder, rate, or refer friends for ₹100. Switch roles anytime with the Demo Roles bar above, or restart this tour."},
 {role:"admin",atab:"overview",title:"Admin analytics updated",text:"GMV, commission, retention and acquisition are computed from the shared state — including the order you just delivered. Tour complete. Explore freely in any demo role!"}];
function tourOverlay(){
 if(!tour)return"";
 const s=TOUR[tour.step];
 return `<div class="tourbox" role="dialog" aria-label="Guided tour"><span class="step">GUIDED TOUR · STEP ${tour.step+1} OF ${TOUR.length} · ${s.role.toUpperCase()} ROLE · DEMO</span>
 <h3 class="serif" style="font-size:23px;margin-top:6px">${s.title}</h3><p>${s.text}</p>
 <div class="row between"><button class="btn o sm" data-act="tourSkip">Skip tour</button>
 <span class="row">${tour.step?`<button class="btn o sm" data-act="tourBack">← Back</button>`:""}
 <button class="btn sm" data-act="tourNext">${tour.step===TOUR.length-1?"Finish ✓":"Next →"}</button></span></div></div>`;
}
function tourGo(step){
 const s=TOUR[step];if(!s){setTour(null);render();return}
 if(s.act&&step>tour.step)s.act();
 setTour({...tour,step});
 const email=ROLES.find(r=>r[0]===s.role)[1];
 session={role:s.role,email};localStorage.setItem("suvai-session",JSON.stringify(session));
 if(s.tab)ui.tab=s.tab;if(s.rtab)ui.restTab=s.rtab;if(s.dtab)ui.delTab=s.dtab;if(s.atab)ui.adminTab=s.atab;
 ui.rest=null;location.hash="#/"+s.role;render();
 setTimeout(()=>{const el=document.querySelector(".panel,.card,.hero,.stats");if(el){el.classList.add("spot");el.scrollIntoView({behavior:"smooth",block:"center"})}},80);
}
/* ---------- order engine ---------- */
function placeOrder(fromTour){
 const t=cartTotals();if(!t.items.length){toast("Cart is empty");return null}
 const o={id:"SV"+(++DB.seq),cid:"c1",rid:DB.cart.rid,items:t.items.map(i=>({name:i.name,qty:i.qty,price:i.price})),
  sub:t.sub,del:t.del,tax:t.tax,disc:t.disc,total:t.total,status:"placed",pay:ui.pay,at:new Date().toISOString().slice(0,10),
  area:ui.area,otp:String(1000+Math.floor(Math.random()*9000)),riderId:null,points:Math.floor(t.total/10),rated:0};
 DB.orders.push(o);DB.cart={rid:null,items:{}};ui.coupon=null;
 if(fromTour&&tour)setTour({...tour,orderId:o.id});
 save();toast("Order "+o.id+" placed (simulated "+o.pay+")");return o;
}
function transition(o,status){
 o.status=status;
 if(status==="rejected")o.reason="Kitchen busy (demo)";
 if(status==="delivered"&&!o.settled){o.settled=true;const r=R(o.rid),comm=Math.round(o.sub*(r?r.commission:18)/100);
  DB.ledger.push({id:"L"+Date.now(),order:o.id,type:"Customer collection",amt:o.total},
   {id:"Lc"+Date.now(),order:o.id,type:"Platform commission",amt:comm},
   {id:"Lr"+Date.now(),order:o.id,type:"Restaurant settlement",amt:o.sub-comm},
   {id:"Ld"+Date.now(),order:o.id,type:"Rider earning",amt:o.del+30});
  const c=C(o.cid);if(c){c.points+=o.points;c.orders++}
  const d=D(o.riderId);if(d){d.earnings+=o.del+30;d.trips++}}
 save();
}
/* ---------- render + actions ---------- */
function render(){
 const rt=route();
 if(!session||session.role!==rt){$("#app").innerHTML=loginView(rt);bind();return}
 const view={customer:customerView,restaurant:restaurantView,delivery:deliveryView,admin:adminView}[rt]||customerView;
 $("#app").innerHTML=shell(view());bind();
}
function bind(){
 const lf=$("#loginForm");if(lf)lf.onsubmit=e=>{e.preventDefault();const f=new FormData(lf);
  if(f.get("pw")!=="demo123"){toast("Demo password is demo123");return}
  loginAs(route(),f.get("email"))};
 const s=$("#search");if(s)s.oninput=()=>{ui.q=s.value;const p=s.selectionStart;render();const n=$("#search");n.focus();n.setSelectionRange(p,p)};
 const ar=$("#areaSel");if(ar)ar.onchange=()=>{ui.area=ar.value;render()};
 const so=$("#sort");if(so)so.onchange=()=>{ui.sort=so.value;render()};
 const cf=$("#couponForm");if(cf)cf.onsubmit=e=>{e.preventDefault();applyCoupon(new FormData(cf).get("code"))};
 const ca=$("#couponAdd");if(ca)ca.onsubmit=e=>{e.preventDefault();const f=new FormData(ca);
  DB.coupons.push({code:String(f.get("code")).toUpperCase(),desc:f.get("desc"),pct:10,cap:80,min:199,active:true});save();render();toast("Coupon added")};
 const mf=$("#menuForm");if(mf)mf.onsubmit=e=>{e.preventDefault();const f=new FormData(mf);
  DB.menu.push({id:"r1m"+Date.now(),rid:"r1",name:f.get("name"),price:+f.get("price"),veg:!!f.get("veg"),best:false,avail:true,img:"assets/food/f1.jpg",desc:"New dish · demo",kcal:350});save();render();toast("Dish added — visible to customers")};
 const af=$("#addrForm");if(af)af.onsubmit=e=>{e.preventDefault();DB.addresses.push({label:"Saved",text:new FormData(af).get("text")});save();render()};
 const cg=$("#cfgForm");if(cg)cg.onsubmit=e=>{e.preventDefault();const f=new FormData(cg);
  DB.config={refReward:+f.get("refReward"),refMin:+f.get("refMin"),pointsPer100:+f.get("pointsPer100")};save();toast("Settings saved")};
 $$("form[data-otp]").forEach(f=>f.onsubmit=e=>{e.preventDefault();const o=DB.orders.find(x=>x.id===f.dataset.otp);
  if(new FormData(f).get("otp")===o.otp){transition(o,"delivered");toast("Delivered ✓ points & settlement updated")}else toast("Wrong OTP — demo OTP is "+o.otp);render()});
}
function applyCoupon(code){const c=DB.coupons.find(x=>x.code===String(code).trim().toUpperCase()&&x.active);
 if(!c){toast("Invalid coupon");return}if(cartTotals().sub<c.min){toast("Min order "+INR(c.min)+" for "+c.code);return}
 ui.coupon=c;toast(c.code+" applied");render()}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act,id=b.dataset.id,v=b.dataset.v;
 if(a==="login"){e.preventDefault();loginAs(b.dataset.role,b.dataset.email);toast("Demo login: "+b.dataset.email)}
 if(a==="logout"){e.preventDefault();session=null;localStorage.removeItem("suvai-session");render()}
 if(a==="tourStart"){setTour({step:-1});tourGo(0)}
 if(a==="tourNext"){tour.step===TOUR.length-1?(setTour(null),render(),toast("Tour complete — explore any demo role")):tourGo(tour.step+1)}
 if(a==="tourBack")tourGo(Math.max(0,tour.step-1));
 if(a==="tourSkip"){setTour(null);render()}
 if(a==="ctab"){e.preventDefault();ui.tab=v;ui.rest=null;render()}
 if(a==="cat"){ui.cat=v;render()} if(a==="veg"){ui.veg=!ui.veg;render()}
 if(a==="openRest"){e.preventDefault();ui.rest=id;render();scrollTo(0,0)}
 if(a==="back"){ui.rest=null;render()}
 if(a==="wish"){DB.wishlist=DB.wishlist.includes(id)?DB.wishlist.filter(x=>x!==id):[...DB.wishlist,id];save();render()}
 if(a==="add"){const m=M(id);if(DB.cart.rid&&DB.cart.rid!==m.rid){DB.cart={rid:m.rid,items:{}};toast("Cart switched to "+R(m.rid).name)}
  DB.cart.rid=m.rid;DB.cart.items[id]=(DB.cart.items[id]||0)+1;save();render()}
 if(a==="qty"){DB.cart.items[id]=(DB.cart.items[id]||0)+(+b.dataset.d);if(DB.cart.items[id]<=0)delete DB.cart.items[id];save();render()}
 if(a==="useCoupon"){ui.tab="cart";render();setTimeout(()=>applyCoupon(v),0)}
 if(a==="checkout"){ui.pay=$("#pay")?.value||"UPI";const o=placeOrder(false);if(o){ui.tab="orders";render()}}
 if(a==="reorder"){const o=DB.orders.find(x=>x.id===id);DB.cart={rid:o.rid,items:{}};
  o.items.forEach(i=>{const m=DB.menu.find(x=>x.rid===o.rid&&x.name===i.name);if(m&&m.avail)DB.cart.items[m.id]=i.qty});
  ui.tab="cart";save();render();toast("Reorder added at current prices")}
 if(a==="rate"){const o=DB.orders.find(x=>x.id===id);o.rated=+v;DB.reviews.push({rid:o.rid,by:"Priya S.",stars:+v,text:"Rated via demo app."});save();render();toast("Thanks for rating ★"+v)}
 if(a==="member"){C("c1").member=v;save();render();toast(v+" membership (demo)")}
 if(a==="copy"){navigator.clipboard?.writeText(v);toast("Referral link copied")}
 if(a==="reset"){DB=seed();save();ui.coupon=null;render();toast("Demo data reset")}
 if(a==="rtab"){ui.restTab=v;render()} if(a==="dtab"){ui.delTab=v;render()} if(a==="atab"){ui.adminTab=v;render()}
 if(a==="toggleOpen"){R("r1").open=!R("r1").open;save();render()}
 if(a==="toggleOnline"){D("d1").online=!D("d1").online;save();render()}
 if(a==="toggleDish"){M(id).avail=!M(id).avail;save();render()}
 if(a==="delDish"){DB.menu=DB.menu.filter(m=>m.id!==id);save();render()}
 if(a==="toggleRest"){R(id).open=!R(id).open;save();render()}
 if(a==="toggleCoupon"){const c=DB.coupons.find(x=>x.code===v);c.active=!c.active;save();render()}
 if(a==="ord"){const o=DB.orders.find(x=>x.id===id);transition(o,v);render();toast(o.id+" → "+v)}
 if(a==="assign"){const o=DB.orders.find(x=>x.id===id);o.riderId=$("#assign-"+id).value;transition(o,"assigned");render();toast("Assigned to "+D(o.riderId).name)}
 if(a==="riderAccept"){const o=DB.orders.find(x=>x.id===id);o.riderId="d1";transition(o,"assigned");render();toast("Delivery accepted")}
});
window.addEventListener("hashchange",render);
if(!location.hash)location.hash="#/customer";
save();render();
