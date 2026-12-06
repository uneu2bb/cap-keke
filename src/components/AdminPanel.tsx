"use client";
import { useState, useEffect } from "react";
import { X, Plus, Trash2, Image as ImageIcon, Phone, EyeOff, Eye, Key, Save, Upload, Package, Tag, MapPin, FileText, Edit2, Check } from "lucide-react";
import { products as initP, categories as initC, storeSettings as initS } from "@/lib/mock-data";
import { Product, Category } from "@/types";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

interface Branch { id: string; name: string; mapUrl: string; phone: string; }
interface Props { isOpen: boolean; onClose: () => void; }
const DEFAULT_PASS = "0000";

async function compressImage(file: File, maxW = 1200, q = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const c = document.createElement("canvas");
      let w = img.width, h = img.height;
      if (w > maxW) { h = Math.round((h * maxW) / w); w = maxW; }
      c.width = w; c.height = h;
      const ctx = c.getContext("2d");
      if (!ctx) return reject();
      ctx.drawImage(img, 0, 0, w, h);
      resolve(c.toDataURL("image/jpeg", q));
    };
    img.onerror = reject;
    img.src = url;
  });
}

export default function AdminPanel({ isOpen, onClose }: Props) {
  const [auth, setAuth] = useState(false);
  const [pass, setPass] = useState("");
  const [products, setProducts] = useState<Product[]>(initP);
  const [categories, setCategories] = useState<Category[]>(initC);
  const [settings, setSettings] = useState(initS);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [footer, setFooter] = useState(initS.about_text || "");
  const [logo, setLogo] = useState(initS.logo_url || "");
  const [tab, setTab] = useState<"products"|"categories"|"settings"|"branches"|"password">("products");
  const [np, setNp] = useState(""); const [cp, setCp] = useState("");
  const [editP, setEditP] = useState<Product|null>(null);
  const [eName, setEName] = useState(""); const [eDesc, setEDesc] = useState("");
  const [eSyp, setESyp] = useState(""); const [eTry, setETry] = useState(""); const [eUsd, setEUsd] = useState("");
  const [editCat, setEditCat] = useState<{id:string;name:string}|null>(null);

  useEffect(() => {
    if (isOpen) { document.body.style.overflow = "hidden"; document.body.style.touchAction = "none"; }
    else { document.body.style.overflow = ""; document.body.style.touchAction = ""; }
    return () => { document.body.style.overflow = ""; document.body.style.touchAction = ""; };
  }, [isOpen]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const sp = localStorage.getItem("rc_products"); if (sp) setProducts(JSON.parse(sp));
      const sc = localStorage.getItem("rc_categories"); if (sc) setCategories(JSON.parse(sc));
      const ss = localStorage.getItem("rc_settings"); if (ss) setSettings(JSON.parse(ss));
      const sb = localStorage.getItem("rc_branches"); if (sb) setBranches(JSON.parse(sb));
      const sf = localStorage.getItem("rc_footer"); if (sf) setFooter(sf);
      const sl = localStorage.getItem("rc_logo"); if (sl) setLogo(sl);
      if (sessionStorage.getItem("rc_admin_auth") === "true") setAuth(true);
    } catch {}
  }, []);

  const curPass = typeof window !== "undefined" ? (localStorage.getItem("rc_admin_pass") || DEFAULT_PASS) : DEFAULT_PASS;
  const login = () => {
    if (pass === curPass) { setAuth(true); sessionStorage.setItem("rc_admin_auth","true"); setPass(""); toast.success("تم الدخول"); }
    else toast.error("كلمة المرور خاطئة");
  };
  const logout = () => { setAuth(false); sessionStorage.removeItem("rc_admin_auth"); onClose(); };

  const saveP = (l: Product[]) => { setProducts(l); localStorage.setItem("rc_products", JSON.stringify(l)); };
  const saveC = (l: Category[]) => { setCategories(l); localStorage.setItem("rc_categories", JSON.stringify(l)); };
  const saveS = (s: typeof settings) => { setSettings(s); localStorage.setItem("rc_settings", JSON.stringify(s)); };
  const saveB = (l: Branch[]) => { setBranches(l); localStorage.setItem("rc_branches", JSON.stringify(l)); };

  const openEdit = (p: Product) => {
    setEditP(p); setEName(p.name); setEDesc(p.description||"");
    setESyp(String(p.price)); setETry(String(p.price_try||Math.round(p.price/100))); setEUsd(String(p.price_usd||+(p.price/10000).toFixed(1)));
  };
  const saveEdit = () => {
    if (!editP) return;
    saveP(products.map(p => p.id===editP.id ? {...p, name:eName.trim()||p.name, description:eDesc.trim(), price:Number(eSyp)||p.price, price_try:Number(eTry)||p.price_try, price_usd:Number(eUsd)||p.price_usd, updated_at:new Date().toISOString()} : p));
    setEditP(null); toast.success("تم الحفظ");
  };
  const toggleVis = (id: string) => { saveP(products.map(p => p.id===id ? {...p, is_available:!p.is_available} : p)); toast.success("تم التحديث"); };
  const delP = (id: string) => { if (!confirm("حذف المنتج؟")) return; saveP(products.filter(p=>p.id!==id)); toast.success("تم الحذف"); };
  const addP = () => {
    const name = prompt("اسم المنتج:"); if (!name?.trim()) return;
    const price = Number(prompt("السعر ل.س:")||"100000");
    const np: Product = { id:`p${Date.now()}`, name:name.trim(), slug:name.trim().toLowerCase().replace(/\s+/g,"-"), description:"", price, price_try:Math.round(price/100), price_usd:+(price/10000).toFixed(1), images:["https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"], category_id:categories[0]?.id||"1", size:"وسط", servings:10, flavors:["فانيليا"], fillings:["كريمة"], colors:["أبيض"], is_available:true, is_featured:false, is_bestseller:false, has_custom_text:true, sort_order:products.length+1, created_at:new Date().toISOString(), updated_at:new Date().toISOString() };
    saveP([...products, np]); toast.success("تمت الإضافة");
  };
  const imgP = async (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const f = e.target.files?.[0]; if (!f) return;
    try { const d = await compressImage(f); saveP(products.map(p => p.id===id ? {...p, images:[d,...p.images.slice(0,4)]} : p)); toast.success("تم رفع الصورة (مضغوطة)"); } catch { toast.error("فشل الرفع"); }
  };

  const addCat = () => {
    const name = prompt("اسم القسم:"); if (!name?.trim()) return;
    const c: Category = { id:`c${Date.now()}`, name:name.trim(), slug:name.trim().toLowerCase().replace(/\s+/g,"-"), sort_order:categories.length+1, is_active:true, created_at:new Date().toISOString(), image_url:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80" };
    saveC([...categories, c]); toast.success("تم إضافة القسم");
  };
  const saveCatN = () => { if (!editCat) return; saveC(categories.map(c => c.id===editCat.id ? {...c, name:editCat.name.trim()||c.name} : c)); setEditCat(null); toast.success("تم التعديل"); };
  const delCat = (id: string) => { if (!confirm("حذف القسم؟")) return; saveC(categories.filter(c=>c.id!==id)); toast.success("تم الحذف"); };

  const imgHL = async (e: React.ChangeEvent<HTMLInputElement>, t: "hero"|"logo") => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      const d = await compressImage(f, t==="logo"?400:1600, 0.85);
      if (t==="hero") { saveS({...settings, hero_image:d}); toast.success("تم تغيير صورة الموقع"); }
      else { setLogo(d); localStorage.setItem("rc_logo",d); saveS({...settings, logo_url:d}); toast.success("تم تغيير اللوجو"); }
    } catch { toast.error("فشل الرفع"); }
  };

  const addBr = () => {
    const name = prompt("اسم الفرع:"); if (!name?.trim()) return;
    const mapUrl = prompt("رابط الموقع (Google Maps):")||"";
    const phone = prompt("رقم هاتف الفرع:")||"";
    saveB([...branches, { id:`b${Date.now()}`, name:name.trim(), mapUrl, phone }]); toast.success("تم إضافة الفرع");
  };
  const delBr = (id: string) => { if (!confirm("حذف الفرع؟")) return; saveB(branches.filter(b=>b.id!==id)); toast.success("تم الحذف"); };

  const saveFt = () => { localStorage.setItem("rc_footer", footer); saveS({...settings, about_text:footer}); toast.success("تم حفظ الوصف"); };
  const chPass = () => {
    if (np.length<4) { toast.error("4 أحرف على الأقل"); return; }
    if (np!==cp) { toast.error("غير متطابقتين"); return; }
    localStorage.setItem("rc_admin_pass", np); setNp(""); setCp(""); toast.success("تم تغيير كلمة المرور");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 bg-black/70" style={{touchAction:"none"}} onClick={e=>{if(e.target===e.currentTarget)logout();}}>
      <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-hidden shadow-2xl flex flex-col" style={{touchAction:"auto"}} onClick={e=>e.stopPropagation()}>
        <div className="bg-gradient-to-l from-[#2C2420] to-[#3D2C2E] text-white px-5 py-4 flex items-center justify-between shrink-0">
          <div><h2 className="text-lg font-bold">لوحة تحكم Rukn Al Chocolate</h2><p className="text-xs text-white/60">إدارة المنتجات والأقسام والفروع</p></div>
          <button onClick={logout} className="p-2 hover:bg-white/10 rounded-full"><X className="w-5 h-5"/></button>
        </div>

        {!auth ? (
          <div className="p-8 flex flex-col items-center justify-center min-h-[280px]">
            <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mb-6"><Key className="w-8 h-8 text-gold"/></div>
            <h3 className="text-xl font-bold text-dark mb-2">أدخل كلمة المرور</h3>
            <p className="text-sm text-muted mb-6">للدخول إلى لوحة التحكم</p>
            <input type="password" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&login()} className="input-luxury text-center text-lg tracking-widest max-w-[220px] mb-4" placeholder="••••" autoFocus/>
            <button onClick={login} className="btn-primary px-10">دخول</button>
          </div>
        ) : (
          <>
            <div className="flex border-b border-gold-light/40 px-2 overflow-x-auto shrink-0">
              {([["products","المنتجات",Package],["categories","الأقسام",Tag],["settings","الموقع",ImageIcon],["branches","الفروع",MapPin],["password","كلمة المرور",Key]] as const).map(([id,label,Icon])=>(
                <button key={id} onClick={()=>setTab(id)} className={`flex items-center gap-1.5 px-3 py-3 text-xs sm:text-sm font-medium border-b-2 whitespace-nowrap ${tab===id?"border-gold text-gold":"border-transparent text-muted hover:text-dark"}`}>
                  <Icon className="w-4 h-4"/>{label}
                </button>
              ))}
            </div>
            <div className="overflow-y-auto p-4 sm:p-5 flex-1" style={{WebkitOverflowScrolling:"touch"}}>
              {tab==="products" && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-dark">المنتجات ({products.length})</h3>
                    <button onClick={addP} className="btn-primary text-sm py-2 px-4"><Plus className="w-4 h-4"/> إضافة</button>
                  </div>
                  {editP && (
                    <div className="mb-5 p-4 rounded-2xl border-2 border-gold/40 bg-gold/5 space-y-3">
                      <h4 className="font-bold text-dark flex items-center gap-2"><Edit2 className="w-4 h-4 text-gold"/> تعديل المنتج</h4>
                      <div><label className="block text-xs text-muted mb-1">الاسم</label><input value={eName} onChange={e=>setEName(e.target.value)} className="input-luxury"/></div>
                      <div><label className="block text-xs text-muted mb-1">الوصف</label><textarea value={eDesc} onChange={e=>setEDesc(e.target.value)} className="input-luxury min-h-[70px]" placeholder="وصف المنتج..."/></div>
                      <div className="grid grid-cols-3 gap-2">
                        <div><label className="block text-xs text-muted mb-1">ل.س</label><input type="number" value={eSyp} onChange={e=>setESyp(e.target.value)} className="input-luxury"/></div>
                        <div><label className="block text-xs text-muted mb-1">₺ تركي</label><input type="number" value={eTry} onChange={e=>setETry(e.target.value)} className="input-luxury"/></div>
                        <div><label className="block text-xs text-muted mb-1">$ دولار</label><input type="number" step="0.1" value={eUsd} onChange={e=>setEUsd(e.target.value)} className="input-luxury"/></div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={saveEdit} className="btn-primary text-sm py-2 flex-1"><Check className="w-4 h-4"/> حفظ</button>
                        <button onClick={()=>setEditP(null)} className="btn-ghost border border-gold-light text-sm py-2 px-4">إلغاء</button>
                      </div>
                    </div>
                  )}
                  <div className="space-y-3">
                    {products.map(p=>(
                      <div key={p.id} className={`flex items-center gap-3 p-3 rounded-2xl border ${p.is_available?"bg-white border-gold-light/40":"bg-gray-50 border-gray-200 opacity-70"}`}>
                        <img src={p.images[0]} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0"/>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-dark truncate">{p.name}</p>
                          <p className="text-xs text-gold">{formatPrice(p.price)} · ₺{p.price_try||"—"} · ${p.price_usd||"—"}</p>
                        </div>
                        <div className="flex items-center gap-0.5 shrink-0">
                          <button onClick={()=>openEdit(p)} className="p-2 rounded-lg hover:bg-cream"><Edit2 className="w-4 h-4 text-gold"/></button>
                          <label className="p-2 rounded-lg hover:bg-cream cursor-pointer"><Upload className="w-4 h-4 text-gold"/><input type="file" accept="image/*" className="hidden" onChange={e=>imgP(e,p.id)}/></label>
                          <button onClick={()=>toggleVis(p.id)} className="p-2 rounded-lg hover:bg-cream">{p.is_available?<Eye className="w-4 h-4 text-green-600"/>:<EyeOff className="w-4 h-4 text-muted"/>}</button>
                          <button onClick={()=>delP(p.id)} className="p-2 rounded-lg hover:bg-red-50"><Trash2 className="w-4 h-4 text-red-500"/></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab==="categories" && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-dark">الأقسام ({categories.length})</h3>
                    <button onClick={addCat} className="btn-primary text-sm py-2 px-4"><Plus className="w-4 h-4"/> إضافة قسم</button>
                  </div>
                  <div className="space-y-3">
                    {categories.sort((a,b)=>a.sort_order-b.sort_order).map(cat=>(
                      <div key={cat.id} className="flex items-center gap-3 p-3 rounded-2xl border border-gold-light/40 bg-white">
                        <img src={cat.image_url} alt="" className="w-12 h-12 rounded-xl object-cover"/>
                        <div className="flex-1 min-w-0">
                          {editCat?.id===cat.id ? (
                            <div className="flex gap-2">
                              <input value={editCat.name} onChange={e=>setEditCat({...editCat,name:e.target.value})} className="input-luxury text-sm py-2" autoFocus/>
                              <button onClick={saveCatN} className="btn-primary text-sm py-2 px-3"><Check className="w-4 h-4"/></button>
                            </div>
                          ) : <p className="font-medium text-dark">{cat.name}</p>}
                        </div>
                        <button onClick={()=>setEditCat({id:cat.id,name:cat.name})} className="p-2 rounded-lg hover:bg-cream"><Edit2 className="w-4 h-4 text-gold"/></button>
                        <button onClick={()=>delCat(cat.id)} className="p-2 rounded-lg hover:bg-red-50"><Trash2 className="w-4 h-4 text-red-500"/></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab==="settings" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-dark mb-3 flex items-center gap-2"><ImageIcon className="w-5 h-5 text-gold"/> لوجو الموقع</h3>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center overflow-hidden">
                        {logo?.startsWith("data:") ? <img src={logo} alt="Logo" className="w-full h-full object-cover"/> : <span className="text-white font-bold text-xl">RC</span>}
                      </div>
                      <label className="btn-secondary text-sm py-2 px-4 cursor-pointer inline-flex"><Upload className="w-4 h-4"/> تغيير اللوجو<input type="file" accept="image/*" className="hidden" onChange={e=>imgHL(e,"logo")}/></label>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-dark mb-3 flex items-center gap-2"><ImageIcon className="w-5 h-5 text-gold"/> صورة Hero</h3>
                    <div className="flex items-center gap-4">
                      <img src={settings.hero_image} alt="Hero" className="w-32 h-20 object-cover rounded-xl border"/>
                      <label className="btn-secondary text-sm py-2 px-4 cursor-pointer inline-flex"><Upload className="w-4 h-4"/> تغيير الصورة<input type="file" accept="image/*" className="hidden" onChange={e=>imgHL(e,"hero")}/></label>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-dark mb-3 flex items-center gap-2"><Phone className="w-5 h-5 text-gold"/> أرقام التواصل</h3>
                    <div className="space-y-3">
                      <div><label className="block text-sm mb-1">واتساب</label><input type="text" value={settings.whatsapp_number} onChange={e=>saveS({...settings,whatsapp_number:e.target.value})} className="input-luxury" placeholder="9639xxxxxxxx"/></div>
                      <div><label className="block text-sm mb-1">هاتف</label><input type="text" value={settings.phone_numbers[0]||""} onChange={e=>saveS({...settings,phone_numbers:[e.target.value]})} className="input-luxury" placeholder="+963 ..."/></div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-dark mb-3 flex items-center gap-2"><FileText className="w-5 h-5 text-gold"/> وصف أسفل الموقع</h3>
                    <textarea value={footer} onChange={e=>setFooter(e.target.value)} className="input-luxury min-h-[100px]" placeholder="النص الذي يظهر في أسفل الموقع..."/>
                    <div className="flex gap-2 mt-2">
                      <button onClick={saveFt} className="btn-primary text-sm py-2 px-4"><Save className="w-4 h-4"/> حفظ الوصف</button>
                      <button onClick={()=>{setFooter("");localStorage.setItem("rc_footer","");saveS({...settings,about_text:""});toast.success("تم الحذف");}} className="btn-ghost border border-red-200 text-red-500 text-sm py-2 px-4"><Trash2 className="w-4 h-4"/> حذف</button>
                    </div>
                  </div>
                </div>
              )}

              {tab==="branches" && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-dark">فروعنا ({branches.length})</h3>
                    <button onClick={addBr} className="btn-primary text-sm py-2 px-4"><Plus className="w-4 h-4"/> إضافة فرع</button>
                  </div>
                  {branches.length===0 && <p className="text-center text-muted py-8">لا توجد فروع بعد</p>}
                  <div className="space-y-3">
                    {branches.map(b=>(
                      <div key={b.id} className="p-4 rounded-2xl border border-gold-light/40 bg-white">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-dark">{b.name}</p>
                            {b.phone && <p className="text-sm text-muted flex items-center gap-1 mt-1"><Phone className="w-3.5 h-3.5"/>{b.phone}</p>}
                            {b.mapUrl && <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-gold flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5"/> رابط الموقع</a>}
                          </div>
                          <button onClick={()=>delBr(b.id)} className="p-2 rounded-lg hover:bg-red-50"><Trash2 className="w-4 h-4 text-red-500"/></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab==="password" && (
                <div className="max-w-sm space-y-4">
                  <h3 className="font-bold text-dark mb-2">تغيير كلمة مرور اللوحة</h3>
                  <div><label className="block text-sm mb-1">كلمة المرور الجديدة</label><input type="password" value={np} onChange={e=>setNp(e.target.value)} className="input-luxury" placeholder="••••"/></div>
                  <div><label className="block text-sm mb-1">تأكيد كلمة المرور</label><input type="password" value={cp} onChange={e=>setCp(e.target.value)} className="input-luxury" placeholder="••••"/></div>
                  <button onClick={chPass} className="btn-primary"><Key className="w-4 h-4"/> تغيير كلمة المرور</button>
                  <p className="text-xs text-muted mt-4">الافتراضية: <strong>0000</strong></p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
