import React,{useState} from 'react';
import{createRoot}from'react-dom/client';
import{ArrowUpRight,ShoppingBag,Menu,X,Instagram}from'lucide-react';
import'./style.css';

const products=[
{id:1,name:'The Everyday Tote',category:'BAGS · CANVAS',price:1890,tag:'BESTSELLER',img:'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85'},
{id:2,name:'Sculpted Timepiece',category:'ACCESSORIES',price:3490,tag:'NEW ARRIVAL',img:'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85'},
{id:3,name:'The Minimal Sneaker',category:'FOOTWEAR',price:4290,tag:'POPULAR',img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85'},
{id:4,name:'Everyday Carryall',category:'BAGS · LEATHER',price:5290,tag:'LIMITED',img:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85'}
];
function App(){
const[bag,setBag]=useState([]),[menu,setMenu]=useState(false),[message,setMessage]=useState('');
const add=p=>{setBag([...bag,p]);setMessage(p.name+' added to bag');setTimeout(()=>setMessage(''),2000)};
return <><div className="topline">COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹3,000</div>
<header><button className="hamb" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button><a className="logo" href="#home">LUXORA<span>®</span></a><nav className={menu?'open':''}><a href="#shop">SHOP</a><a href="#about">OUR PHILOSOPHY</a><a href="#journal">JOURNAL</a></nav><button className="bag" onClick={()=>setMessage(bag.length?`Your bag contains ${bag.length} item(s)`:'Your bag is empty')}>BAG ({bag.length}) <ShoppingBag size={17}/></button></header>
<main><section className="hero" id="home"><div className="heroText"><p className="kicker">THE NEW EVERYDAY</p><h1>Made for<br/><i>your kind</i><br/>of everyday.</h1><p className="sub">Thoughtful essentials. Modern silhouettes. Pieces that make getting dressed feel effortless.</p><a className="cta" href="#shop">EXPLORE THE EDIT <ArrowUpRight size={17}/></a><span className="serial">COLLECTION NO. 01 — 2026</span></div><div className="heroPic"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=90" alt="Modern fashion editorial"/></div></section>
<section className="statement" id="about"><p className="kicker">LESS NOISE. MORE YOU.</p><h2>Style is personal.<br/><i>Make it yours.</i></h2><p>We curate considered pieces for people who value simplicity, quality and the details that make a difference.</p></section>
<section className="shop" id="shop"><div className="sectionTitle"><div><p className="kicker">THE LUXORA EDIT</p><h2>Everyday favourites</h2></div><a href="#shop">SHOP ALL <ArrowUpRight size={16}/></a></div><div className="products">{products.map(p=><article className="product" key={p.id}><div className="photo"><img src={p.img} alt={p.name}/><span>{p.tag}</span><button onClick={()=>add(p)}>ADD TO BAG +</button></div><div className="pdetails"><div><h3>{p.name}</h3><p>{p.category}</p></div><b>₹{p.price.toLocaleString('en-IN')}</b></div></article>)}</div></section>
<section className="editorial" id="journal"><img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1200&q=85" alt="Fashion editorial"/><div><p className="kicker">A MORE CONSIDERED WARDROBE</p><h2>Good design.<br/><i>Longer stories.</i></h2><p>Our approach is simple: choose well, wear often, and let your personal style do the talking.</p><a href="mailto:hello@luxora.example">DISCOVER OUR PHILOSOPHY <ArrowUpRight size={16}/></a></div></section>
<section className="newsletter"><p className="kicker">THE LUXORA LETTER</p><h2>A little inspiration,<br/>straight to your inbox.</h2><form onSubmit={e=>{e.preventDefault();setMessage('Thanks for subscribing!');e.target.reset()}}><input type="email" placeholder="Email address" required/><button>SUBSCRIBE ↗</button></form></section></main>
<footer><a className="logo" href="#home">LUXORA<span>®</span></a><p>MODERN ESSENTIALS, MADE PERSONAL.</p><div><a href="#shop">SHOP</a><a href="#about">ABOUT</a><a href="mailto:hello@luxora.example">CONTACT</a><a href="#journal"><Instagram size={17}/></a></div><small>© 2026 LUXORA. ALL RIGHTS RESERVED.</small></footer>
{message&&<aside className="toast">{message}</aside>}</>}
createRoot(document.getElementById('root')).render(<App/>);