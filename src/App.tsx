import { useMemo, useState } from 'react';
import { ShoppingBag, Sparkles } from 'lucide-react';
import LuxuryTheme from './themes/luxury';
import FunkyTheme from './themes/funky';
import { demoCategories, demoProducts, demoStore } from './data';
import type { CartLine, ProductItem } from './types';
export default function App(){
 const [theme,setTheme]=useState<'luxury'|'funky'>('luxury'); const [cart,setCart]=useState<CartLine[]>([]);
 const [checkoutMessage,setCheckoutMessage]=useState('');
 const add=(product:ProductItem,variant?:string)=>setCart(old=>{const i=old.findIndex(x=>x.product.id===product.id&&x.variant===variant); if(i<0)return [...old,{product,variant,quantity:1}]; return old.map((x,n)=>n===i?{...x,quantity:x.quantity+1}:x)});
 const update=(id:string,variant:string|undefined,delta:number)=>setCart(old=>old.map(x=>x.product.id===id&&x.variant===variant?{...x,quantity:Math.max(0,x.quantity+delta)}:x).filter(x=>x.quantity>0));
 const remove=(id:string,variant?:string)=>setCart(old=>old.filter(x=>!(x.product.id===id&&x.variant===variant)));
 const props={store:demoStore,products:demoProducts,categories:demoCategories,onAddToCart:add,onCheckout:()=>setCheckoutMessage('Checkout callback triggered. Connect this to your platform checkout.')};
 const count=useMemo(()=>cart.reduce((s,x)=>s+x.quantity,0),[cart]);
 return <div className="app-shell"><header className="demo-toolbar"><div className="toolbar-brand"><span className="brand-mark">P</span><span><b>PURPLE</b><small>STOREFRONT THEMES</small></span></div><div className="theme-switch"><button className={theme==='luxury'?'active':''} onClick={()=>setTheme('luxury')}>Luxury Boutique</button><button className={theme==='funky'?'active':''} onClick={()=>setTheme('funky')}>Funky Pop</button></div><div className="toolbar-count"><ShoppingBag size={16}/>{count}</div></header>
 {theme==='luxury'?<LuxuryTheme {...props} cart={cart} onUpdateQuantity={update} onRemove={remove}/>:<FunkyTheme {...props} cart={cart} onUpdateQuantity={update} onRemove={remove}/>}
 {checkoutMessage&&<div className="toast" role="status">{checkoutMessage}<button onClick={()=>setCheckoutMessage('')}>Dismiss</button></div>}
 <footer className="demo-footer"> Purple theme preview · Switch themes above to compare the two designs.</footer></div>
}