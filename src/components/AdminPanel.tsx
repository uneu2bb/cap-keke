"use client";
import { useState, useEffect } from "react";
import {
  X, Plus, Trash2, Phone, EyeOff, Eye, Key, Save, Upload,
  Package, Tag, MapPin, Image as ImageIcon, Edit2,
} from "lucide-react";
import { products as initP, categories as initC, storeSettings as initS } from "@/lib/mock-data";
import { Product, Category } from "@/types";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";
import LuxuryModal from "./LuxuryModal";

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
  const [settings, setSettings] = useState({ ...initS, whatsapp_number: "", instagram_url: "", facebook_url: "" });
  const [branches, setBranches] = useState<Branch[]>([]);
  const [footer, setFooter] = useState("");
  const [topText, setTopText] = useState("");
  const [storeOpen, setStoreOpen] = useState(true);
  const [storeName, setStoreName] = useState("ركن الشوكولاتة");
  const [tab, setTab] = useState<"products" | "categories" | "settings" | "branches" | "password">("products");
  const [selectedProductCategory, setSelectedProductCategory] = useState("");
  const [np, setNp] = useState(""); const [cp, setCp] = useState("");
  const [editP, setEditP] = useState<Product | null>(null);
  const [eName, setEName] = useState(""); const [eDesc, setEDesc] = useState("");
  const [eTry, setETry] = useState(""); const [eCat, setECat] = useState("");
  const [modal, setModal] = useState<"addProduct" | "addCat" | "addBranch" | "editCat" | "editBranch" | "confirmDelete" | null>(null);
  const [mName, setMName] = useState(""); const [mPrice, setMPrice] = useState("");
  const [mCat, setMCat] = useState(""); const [mMap, setMMap] = useState(""); const [mPhone, setMPhone] = useState("");
  const [editCatId, setEditCatId] = useState(""); const [editBranchId, setEditBranchId] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<{ type: "product" | "category" | "branch"; id: string; name: string } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    try {
      const a = (k: string) => localStorage.getItem(k);
      if (a("rc_products")) setProducts(JSON.parse(a("rc_products")!));
      if (a("rc_categories")) {
        const savedCategories = JSON.parse(a("rc_categories")!) as Category[];
        setCategories(savedCategories);
        setSelectedProductCategory(savedCategories[0]?.id || "__uncategorized");
      } else {
        setSelectedProductCategory(initC[0]?.id || "__uncategorized");
      }
      if (a("rc_branches")) setBranches(JSON.parse(a("rc_branches")!));
      if (a("rc_settings")) {
        const s = JSON.parse(a("rc_settings")!);
        if (s.whatsapp_number === "963900000000") s.whatsapp_number = "";
        setSettings({ ...initS, instagram_url: "", facebook_url: "", ...s });
        if (s.store_name) setStoreName(s.store_name);
      }
      if (a("rc_store_name")) setStoreName(a("rc_store_name")!);
      if (a("rc_store_open")) setStoreOpen(a("rc_store_open") === "true");
      if (a("rc_top_text")) setTopText(a("rc_top_text")!);
      if (a("rc_footer")) setFooter(a("rc_footer")!);
      if (sessionStorage.getItem("rc_admin_auth") === "true") setAuth(true);
    } catch {}
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const filteredProducts = products.filter((p) => selectedProductCategory === "__uncategorized" ? !categories.some((c) => c.id === p.category_id) : p.category_id === selectedProductCategory);
  const selectedCategoryName = selectedProductCategory === "__uncategorized" ? "منتجات غير مصنفة" : categories.find((c) => c.id === selectedProductCategory)?.name || "اختر القسم";

  const notify = () => { try { window.dispatchEvent(new Event("rc_settings_updated")); } catch {} };
  const saveP = (l: Product[]) => { setProducts(l); localStorage.setItem("rc_products", JSON.stringify(l)); notify(); };
  const saveC = (l: Category[]) => { setCategories(l); localStorage.setItem("rc_categories", JSON.stringify(l)); notify(); };
  const saveS = (s: typeof settings) => { setSettings(s); localStorage.setItem("rc_settings", JSON.stringify(s)); notify(); };
  const saveB = (l: Branch[]) => { setBranches(l); localStorage.setItem("rc_branches", JSON.stringify(l)); notify(); };

  const login = () => {
    const cur = localStorage.getItem("rc_admin_pass") || DEFAULT_PASS;
    if (pass === cur) { setAuth(true); sessionStorage.setItem("rc_admin_auth", "true"); toast.success("تم الدخول"); }
    else toast.error("كلمة المرور خاطئة");
  };
  const logout = () => { setAuth(false); sessionStorage.removeItem("rc_admin_auth"); onClose(); };

  const openEdit = (p: Product) => {
    setEditP(p); setEName(p.name); setEDesc(p.description || "");
    setETry(String(p.price_try || p.price)); setECat(p.category_id);
  };
  const saveEdit = () => {
    if (!editP) return;
    saveP(products.map((p) => p.id === editP.id ? {
      ...p, name: eName.trim() || p.name, description: eDesc.trim(),
      price: Number(eTry) || p.price, price_try: Number(eTry) || p.price_try,
      category_id: eCat || p.category_id, updated_at: new Date().toISOString(),
    } : p));
    setEditP(null); toast.success("تم الحفظ");
  };
  const toggleVis = (id: string) => { saveP(products.map((p) => p.id === id ? { ...p, is_available: !p.is_available } : p)); toast.success("تم"); };

  const askDelete = (type: "product" | "category" | "branch", id: string, name: string) => {
    setDeleteTarget({ type, id, name }); setModal("confirmDelete");
  };
  const confirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === "product") saveP(products.filter((p) => p.id !== deleteTarget.id));
    else if (deleteTarget.type === "category") saveC(categories.filter((c) => c.id !== deleteTarget.id));
    else saveB(branches.filter((b) => b.id !== deleteTarget.id));
    setModal(null); setDeleteTarget(null); toast.success("تم الحذف");
  };

  const confirmAddProduct = () => {
    if (!mName.trim()) { toast.error("أدخل اسم المنتج"); return; }
    const price = Number(mPrice) || 100;
    const catId = mCat || categories[0]?.id || "1";
    const np: Product = {
      id: `p${Date.now()}`, name: mName.trim(), slug: mName.trim().toLowerCase().replace(/\s+/g, "-"),
      description: "", price, price_try: price, price_usd: +(price / 33).toFixed(1),
      images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"],
      category_id: catId, size: "وسط", servings: 1, flavors: [], fillings: [], colors: [],
      is_available: true, is_featured: false, is_bestseller: false, has_custom_text: false,
      sort_order: products.length + 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    };
    saveP([...products, np]); setModal(null); setMName(""); setMPrice(""); setMCat(""); toast.success("تمت الإضافة");
  };

  const imgP = async (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      const d = await compressImage(f);
      saveP(products.map((p) => p.id === id ? { ...p, images: [d, ...p.images.slice(0, 4)] } : p));
      toast.success("تم تغيير الصورة");
    } catch { toast.error("فشل الرفع"); }
  };

  const confirmAddCat = () => {
    if (!mName.trim()) { toast.error("أدخل اسم القسم"); return; }
    const c: Category = {
      id: `c${Date.now()}`, name: mName.trim(), slug: mName.trim().toLowerCase().replace(/\s+/g, "-"),
      sort_order: categories.length + 1, is_active: true, created_at: new Date().toISOString(),
      image_url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    };
    saveC([...categories, c]); setModal(null); setMName(""); toast.success("تم إضافة القسم");
  };
  const confirmEditCat = () => {
    if (!mName.trim()) return;
    saveC(categories.map((c) => c.id === editCatId ? { ...c, name: mName.trim() } : c));
    setModal(null); setMName(""); toast.success("تم تعديل الاسم");
  };

  const imgHL = async (e: React.ChangeEvent<HTMLInputElement>, t: "hero" | "logo") => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      const d = await compressImage(f, t === "logo" ? 400 : 1600, 0.85);
      if (t === "hero") { saveS({ ...settings, hero_image: d }); toast.success("تم تغيير الغلاف"); }
      else { localStorage.setItem("rc_logo", d); saveS({ ...settings, logo_url: d }); toast.success("تم تغيير اللوجو"); }
    } catch { toast.error("فشل الرفع"); }
  };

  const confirmAddBranch = () => {
    if (!mName.trim()) { toast.error("أدخل اسم الفرع"); return; }
    saveB([...branches, { id: `b${Date.now()}`, name: mName.trim(), mapUrl: mMap.trim(), phone: mPhone.trim() }]);
    setModal(null); setMName(""); setMMap(""); setMPhone(""); toast.success("تم إضافة الفرع — يظهر مباشرة");
  };
  const openEditBranch = (b: Branch) => {
    setEditBranchId(b.id); setMName(b.name); setMMap(b.mapUrl); setMPhone(b.phone); setModal("editBranch");
  };
  const confirmEditBranch = () => {
    if (!mName.trim()) return;
    saveB(branches.map((b) => b.id === editBranchId ? { ...b, name: mName.trim(), mapUrl: mMap.trim(), phone: mPhone.trim() } : b));
    setModal(null); toast.success("تم تعديل الفرع");
  };

  const saveTexts = () => {
    localStorage.setItem("rc_footer", footer);
    localStorage.setItem("rc_bottom_text", footer);
    localStorage.setItem("rc_top_text", topText);
    localStorage.setItem("rc_store_name", storeName);
    saveS({ ...settings, about_text: footer, store_name: storeName });
    toast.success("تم حفظ الإعدادات");
  };

  const chPass = () => {
    if (np.length < 4) { toast.error("4 أحرف على الأقل"); return; }
    if (np !== cp) { toast.error("غير متطابقتين"); return; }
    localStorage.setItem("rc_admin_pass", np); setNp(""); setCp(""); toast.success("تم تغيير كلمة المرور");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 bg-black/70" onClick={(e) => { if (e.target === e.currentTarget) logout(); }}>
      <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-hidden shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="bg-gradient-to-l from-[#004D50] to-[#115D60] text-white px-5 py-4 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-lg font-bold">لوحة تحكم {storeName}</h2>
            <p className="text-xs text-white/60">إدارة المنتجات والأقسام والفروع</p>
          </div>
          <button onClick={logout} className="p-2 hover:bg-white/10 rounded-full"><X className="w-5 h-5" /></button>
        </div>

        {!auth ? (
          <div className="p-8 flex flex-col items-center justify-center min-h-[280px]">
            <div className="w-16 h-16 rounded-full bg-[#009B9E]/20 flex items-center justify-center mb-6"><Key className="w-8 h-8 text-[#009B9E]" /></div>
            <h3 className="text-xl font-bold text-[#004D50] mb-2">أدخل كلمة المرور</h3>
            <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} onKeyDown={(e) => e.key === "Enter" && login()} className="input-luxury text-center text-lg tracking-widest max-w-[220px] mb-4" placeholder="••••" autoFocus />
            <button onClick={login} className="btn-primary px-10">دخول</button>
          </div>
        ) : (
          <>
            <div className="flex border-b border-[#C2ECEB]/40 px-2 overflow-x-auto shrink-0">
              {([["products", "المنتجات", Package], ["categories", "الأقسام", Tag], ["settings", "الموقع", ImageIcon], ["branches", "الفروع", MapPin], ["password", "كلمة المرور", Key]] as const).map(([id, label, Icon]) => (
                <button key={id} onClick={() => setTab(id)} className={`flex items-center gap-1.5 px-3 py-3 text-xs sm:text-sm font-medium border-b-2 whitespace-nowrap ${tab === id ? "border-[#009B9E] text-[#009B9E]" : "border-transparent text-[#537577]"}`}>
                  <Icon className="w-4 h-4" />{label}
                </button>
              ))}
            </div>
            <div className="overflow-y-auto p-4 sm:p-5 flex-1">
              {tab === "products" && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h3 className="font-bold text-[#004D50]">إدارة المنتجات</h3>
                      <p className="text-xs text-[#537577] mt-1">اختر القسم لعرض منتجاته وتعديلها فقط</p>
                    </div>
                    <button onClick={() => { setMName(""); setMPrice(""); setMCat(selectedProductCategory === "__uncategorized" ? (categories[0]?.id || "") : (selectedProductCategory || categories[0]?.id || "")); setModal("addProduct"); }} className="btn-primary text-sm py-2 px-4 whitespace-nowrap"><Plus className="w-4 h-4" /> إضافة منتج</button>
                  </div>
                  <div className="mb-4 rounded-2xl border border-[#C2ECEB] bg-gradient-to-l from-[#F0FAF9] to-white p-3">
                    <label className="mb-2 block text-sm font-bold text-[#004D50]">القسم المحدد</label>
                    <select value={selectedProductCategory} onChange={(e) => { setSelectedProductCategory(e.target.value); setEditP(null); }} className="input-luxury font-semibold">
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.name} ({products.filter((p) => p.category_id === c.id).length})</option>)}
                      <option value="__uncategorized">منتجات غير مصنفة ({products.filter((p) => !categories.some((c) => c.id === p.category_id)).length})</option>
                    </select>
                    <p className="mt-2 text-xs text-[#537577]">يعرض الآن: {selectedCategoryName} — {filteredProducts.length} منتج</p>
                  </div>
                  {editP && (
                    <div className="mb-5 p-4 rounded-2xl border-2 border-[#009B9E]/40 bg-[#009B9E]/5 space-y-3">
                      <h4 className="font-bold text-[#004D50] flex items-center gap-2"><Edit2 className="w-4 h-4 text-[#009B9E]" /> تعديل المنتج</h4>
                      <input value={eName} onChange={(e) => setEName(e.target.value)} className="input-luxury" placeholder="الاسم" />
                      <textarea value={eDesc} onChange={(e) => setEDesc(e.target.value)} className="input-luxury min-h-[60px]" placeholder="الوصف" />
                      <select value={eCat} onChange={(e) => setECat(e.target.value)} className="input-luxury">
                        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                      <input type="number" value={eTry} onChange={(e) => setETry(e.target.value)} className="input-luxury" placeholder="السعر ₺" />
                      <div className="flex gap-2">
                        <button onClick={saveEdit} className="btn-primary flex-1 text-sm">حفظ</button>
                        <button onClick={() => setEditP(null)} className="btn-ghost border text-sm px-4">إلغاء</button>
                      </div>
                    </div>
                  )}
                  <div className="space-y-2">
                    {filteredProducts.map((p) => (
                      <div key={p.id} className="flex items-center gap-2 p-2.5 rounded-2xl border border-[#C2ECEB]/40 bg-white">
                        <img src={p.images[0]} alt="" className="w-12 h-12 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[#004D50] truncate text-sm">{p.name}</p>
                          <p className="text-xs text-[#B8942D]">{formatPrice(p.price_try || p.price, "TRY")}</p>
                        </div>
                        <button onClick={() => openEdit(p)} className="p-2 rounded-lg hover:bg-[#F5EDE4]"><Edit2 className="w-4 h-4 text-[#009B9E]" /></button>
                        <label className="p-2 rounded-lg hover:bg-[#F5EDE4] cursor-pointer"><Upload className="w-4 h-4 text-[#009B9E]" /><input type="file" accept="image/*" className="hidden" onChange={(e) => imgP(e, p.id)} /></label>
                        <button onClick={() => toggleVis(p.id)} className="p-2 rounded-lg hover:bg-[#F5EDE4]">{p.is_available ? <Eye className="w-4 h-4 text-green-600" /> : <EyeOff className="w-4 h-4 text-[#537577]" />}</button>
                        <button onClick={() => askDelete("product", p.id, p.name)} className="p-2 rounded-lg hover:bg-red-50"><Trash2 className="w-4 h-4 text-red-500" /></button>
                      </div>
                    ))}
                    {filteredProducts.length === 0 && <div className="rounded-2xl border border-dashed border-[#B9DEDC] bg-[#F5FBFA] px-4 py-10 text-center"><Package className="mx-auto mb-3 h-8 w-8 text-[#7BAEAC]" /><p className="font-semibold text-[#115D60]">لا توجد منتجات ضمن هذا القسم</p><p className="mt-1 text-xs text-[#537577]">يمكنك إضافة منتج جديد لهذا القسم من زر «إضافة منتج»</p></div>}
                  </div>
                </div>
              )}

              {tab === "categories" && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-[#004D50]">الأقسام ({categories.length})</h3>
                    <button onClick={() => { setMName(""); setModal("addCat"); }} className="btn-primary text-sm py-2 px-4"><Plus className="w-4 h-4" /> إضافة قسم</button>
                  </div>
                  <div className="space-y-2">
                    {categories.sort((a, b) => a.sort_order - b.sort_order).map((cat) => (
                      <div key={cat.id} className="flex items-center gap-3 p-3 rounded-2xl border border-[#C2ECEB]/40 bg-white">
                        <p className="flex-1 font-medium text-[#004D50]">{cat.name}</p>
                        <button onClick={() => { setEditCatId(cat.id); setMName(cat.name); setModal("editCat"); }} className="p-2 rounded-lg hover:bg-[#F5EDE4]"><Edit2 className="w-4 h-4 text-[#009B9E]" /></button>
                        <button onClick={() => askDelete("category", cat.id, cat.name)} className="p-2 rounded-lg hover:bg-red-50"><Trash2 className="w-4 h-4 text-red-500" /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === "settings" && (
                <div className="space-y-4 max-w-lg">
                  <div className="flex justify-between items-center p-4 rounded-2xl bg-[#004D50] text-white">
                    <span className="font-medium">حالة المقهى</span>
                    <button onClick={() => { const v = !storeOpen; setStoreOpen(v); localStorage.setItem("rc_store_open", String(v)); notify(); toast.success(v ? "مفتوح" : "مغلق"); }} className={`px-4 py-1.5 rounded-full text-sm font-bold ${storeOpen ? "bg-green-500" : "bg-red-500"}`}>{storeOpen ? "مفتوح" : "مغلق"}</button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">اسم الموقع بالكامل</label>
                    <input value={storeName} onChange={(e) => setStoreName(e.target.value)} className="input-luxury" placeholder="ركن الشوكولاتة" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">رقم واتساب</label>
                    <input value={settings.whatsapp_number} onChange={(e) => saveS({ ...settings, whatsapp_number: e.target.value.replace(/[^\d]/g, "") })} className="input-luxury" placeholder="9639..." dir="ltr" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">رابط فيسبوك</label>
                    <input value={settings.facebook_url || ""} onChange={(e) => saveS({ ...settings, facebook_url: e.target.value })} className="input-luxury" placeholder="https://facebook.com/..." dir="ltr" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">رابط انستغرام</label>
                    <input value={settings.instagram_url || ""} onChange={(e) => saveS({ ...settings, instagram_url: e.target.value })} className="input-luxury" placeholder="https://instagram.com/..." dir="ltr" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">نص أعلى الموقع</label>
                    <textarea value={topText} onChange={(e) => setTopText(e.target.value)} className="input-luxury min-h-[50px]" placeholder="عرض خاص..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">نص أسفل / وصف</label>
                    <input value={footer} onChange={(e) => setFooter(e.target.value)} className="input-luxury" placeholder="وصف اختياري" />
                  </div>
                  <div className="flex gap-3">
                    <label className="flex-1 btn-ghost border border-[#C2ECEB] text-center cursor-pointer py-3 rounded-2xl">
                      تغيير اللوجو
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => imgHL(e, "logo")} />
                    </label>
                    <label className="flex-1 btn-ghost border border-[#C2ECEB] text-center cursor-pointer py-3 rounded-2xl">
                      صورة الغلاف
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => imgHL(e, "hero")} />
                    </label>
                  </div>
                  <button onClick={saveTexts} className="btn-primary w-full"><Save className="w-4 h-4" /> حفظ كل الإعدادات</button>
                </div>
              )}

              {tab === "branches" && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-[#004D50]">الفروع ({branches.length})</h3>
                    <button onClick={() => { setMName(""); setMMap(""); setMPhone(""); setModal("addBranch"); }} className="btn-primary text-sm py-2 px-4"><Plus className="w-4 h-4" /> إضافة فرع</button>
                  </div>
                  <div className="space-y-2">
                    {branches.map((b) => (
                      <div key={b.id} className="p-3 rounded-2xl border border-[#C2ECEB]/40 bg-white flex justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-semibold text-[#004D50]">{b.name}</p>
                          {b.phone && <p className="text-sm text-[#537577] flex items-center gap-1 mt-1"><Phone className="w-3.5 h-3.5" />{b.phone}</p>}
                          {b.mapUrl && <p className="text-xs text-[#B8942D] truncate mt-1">{b.mapUrl}</p>}
                        </div>
                        <div className="flex shrink-0">
                          <button onClick={() => openEditBranch(b)} className="p-2 rounded-lg hover:bg-[#F5EDE4]"><Edit2 className="w-4 h-4 text-[#009B9E]" /></button>
                          <button onClick={() => askDelete("branch", b.id, b.name)} className="p-2 rounded-lg hover:bg-red-50"><Trash2 className="w-4 h-4 text-red-500" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === "password" && (
                <div className="max-w-sm space-y-4">
                  <h3 className="font-bold text-[#004D50] mb-2">تغيير كلمة مرور اللوحة</h3>
                  <input type="password" value={np} onChange={(e) => setNp(e.target.value)} className="input-luxury" placeholder="كلمة المرور الجديدة" />
                  <input type="password" value={cp} onChange={(e) => setCp(e.target.value)} className="input-luxury" placeholder="تأكيد" />
                  <button onClick={chPass} className="btn-primary"><Key className="w-4 h-4" /> تغيير</button>
                  <p className="text-xs text-[#537577]">الافتراضية: <strong>0000</strong></p>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      <LuxuryModal open={modal === "addProduct"} title="إضافة منتج" onClose={() => setModal(null)}
        footer={<><button onClick={confirmAddProduct} className="btn-primary flex-1">إضافة</button><button onClick={() => setModal(null)} className="btn-ghost border border-[#C2ECEB] px-4">إلغاء</button></>}>
        <div><label className="block text-sm mb-1 font-medium">اسم المنتج</label><input value={mName} onChange={(e) => setMName(e.target.value)} className="input-luxury" autoFocus placeholder="مثال: كيكة شوكولاتة" /></div>
        <div><label className="block text-sm mb-1 font-medium">القسم</label>
          <select value={mCat} onChange={(e) => setMCat(e.target.value)} className="input-luxury">
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div><label className="block text-sm mb-1 font-medium">السعر (₺)</label><input type="number" value={mPrice} onChange={(e) => setMPrice(e.target.value)} className="input-luxury" placeholder="100" /></div>
      </LuxuryModal>

      <LuxuryModal open={modal === "addCat"} title="إضافة قسم" onClose={() => setModal(null)}
        footer={<><button onClick={confirmAddCat} className="btn-primary flex-1">إضافة</button><button onClick={() => setModal(null)} className="btn-ghost border border-[#C2ECEB] px-4">إلغاء</button></>}>
        <div><label className="block text-sm mb-1 font-medium">اسم القسم</label><input value={mName} onChange={(e) => setMName(e.target.value)} className="input-luxury" autoFocus placeholder="مثال: القهوة الساخنة" /></div>
      </LuxuryModal>

      <LuxuryModal open={modal === "editCat"} title="تعديل اسم القسم" onClose={() => setModal(null)}
        footer={<><button onClick={confirmEditCat} className="btn-primary flex-1">حفظ</button><button onClick={() => setModal(null)} className="btn-ghost border border-[#C2ECEB] px-4">إلغاء</button></>}>
        <div><label className="block text-sm mb-1 font-medium">الاسم</label><input value={mName} onChange={(e) => setMName(e.target.value)} className="input-luxury" autoFocus /></div>
      </LuxuryModal>

      <LuxuryModal open={modal === "addBranch"} title="إضافة فرع" onClose={() => setModal(null)}
        footer={<><button onClick={confirmAddBranch} className="btn-primary flex-1">إضافة</button><button onClick={() => setModal(null)} className="btn-ghost border border-[#C2ECEB] px-4">إلغاء</button></>}>
        <div><label className="block text-sm mb-1 font-medium">اسم الفرع</label><input value={mName} onChange={(e) => setMName(e.target.value)} className="input-luxury" autoFocus placeholder="فرع القصور" /></div>
        <div><label className="block text-sm mb-1 font-medium">رقم الهاتف</label><input value={mPhone} onChange={(e) => setMPhone(e.target.value)} className="input-luxury" placeholder="+963..." dir="ltr" /></div>
        <div><label className="block text-sm mb-1 font-medium">رابط الخريطة</label><input value={mMap} onChange={(e) => setMMap(e.target.value)} className="input-luxury" placeholder="https://maps.app.goo.gl/..." dir="ltr" /></div>
      </LuxuryModal>

      <LuxuryModal open={modal === "editBranch"} title="تعديل الفرع" onClose={() => setModal(null)}
        footer={<><button onClick={confirmEditBranch} className="btn-primary flex-1">حفظ</button><button onClick={() => setModal(null)} className="btn-ghost border border-[#C2ECEB] px-4">إلغاء</button></>}>
        <div><label className="block text-sm mb-1 font-medium">اسم الفرع</label><input value={mName} onChange={(e) => setMName(e.target.value)} className="input-luxury" autoFocus /></div>
        <div><label className="block text-sm mb-1 font-medium">رقم الهاتف</label><input value={mPhone} onChange={(e) => setMPhone(e.target.value)} className="input-luxury" dir="ltr" /></div>
        <div><label className="block text-sm mb-1 font-medium">رابط الخريطة</label><input value={mMap} onChange={(e) => setMMap(e.target.value)} className="input-luxury" dir="ltr" /></div>
      </LuxuryModal>

      <LuxuryModal open={modal === "confirmDelete"} title="تأكيد الحذف" onClose={() => { setModal(null); setDeleteTarget(null); }}
        footer={
          <>
            <button onClick={confirmDelete} className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-2xl">حذف</button>
            <button onClick={() => { setModal(null); setDeleteTarget(null); }} className="btn-ghost border border-[#C2ECEB] px-4">إلغاء</button>
          </>
        }>
        <p className="text-[#115D60] text-center py-2">
          هل أنت متأكد من حذف <span className="font-bold">«{deleteTarget?.name}»</span>؟
          <br /><span className="text-sm text-[#537577]">لا يمكن التراجع عن هذا الإجراء.</span>
        </p>
      </LuxuryModal>
    </div>
  );
}
