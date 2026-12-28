import { createHash, randomBytes, timingSafeEqual, randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = url && serviceKey
  ? createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } })
  : null;

const attempts = new Map<string, { count: number; resetAt: number }>();
function rateAllowed(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}
function hashPassword(password: string, saltHex: string) {
  return createHash("sha256").update(Buffer.concat([Buffer.from(saltHex, "hex"), Buffer.from(password, "utf8")])).digest("hex");
}
function safeEqual(a: string, b: string) {
  const aa = Buffer.from(a, "hex");
  const bb = Buffer.from(b, "hex");
  return aa.length === bb.length && aa.length > 0 && timingSafeEqual(aa, bb);
}
async function readAuth() {
  if (!supabase) throw new Error("Server storage credentials are not configured");
  const { data, error } = await supabase.from("ck_admin_auth").select("salt_hex,password_hash_hex").eq("id", "main").maybeSingle();
  if (error || !data) throw new Error("Admin authentication is not initialized");
  return data as { salt_hex: string; password_hash_hex: string };
}
async function verifyPassword(password: string) {
  if (typeof password !== "string" || password.length < 1 || password.length > 200) return false;
  const row = await readAuth();
  return safeEqual(hashPassword(password, row.salt_hex), row.password_hash_hex);
}
function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  try {
    const origin = req.headers.get("origin");
    const host = req.headers.get("host");
    if (!origin || !host || new URL(origin).host !== host) return json({ error: "Origin not allowed" }, 403);
    if (!supabase) return json({ error: "إعداد SUPABASE_SERVICE_ROLE_KEY مفقود أو فارغ في Vercel. يجب ضبطه من إعدادات المشروع ثم إعادة النشر." }, 503);

    const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
    const body = await req.json();
    const action = String(body?.action || "");

    if (action === "verify" || action === "change-password") {
      if (!rateAllowed("auth:" + ip, 8, 10 * 60 * 1000)) return json({ error: "محاولات كثيرة، حاول بعد قليل" }, 429);
    } else if (action === "upload") {
      if (!rateAllowed("upload:" + ip, 45, 60 * 1000)) return json({ error: "طلبات رفع كثيرة، انتظر دقيقة" }, 429);
    } else {
      return json({ error: "Invalid action" }, 400);
    }

    const password = String(body?.password || "");
    if (!(await verifyPassword(password))) {
      if (!rateAllowed("bad-auth:" + ip, 8, 10 * 60 * 1000)) return json({ error: "محاولات كثيرة، حاول بعد قليل" }, 429);
      return json({ error: "كلمة المرور غير صحيحة" }, 401);
    }

    if (action === "verify") return json({ ok: true });

    if (action === "change-password") {
      const nextPassword = String(body?.newPassword || "");
      if (nextPassword.length < 8 || nextPassword.length > 200) {
        return json({ error: "كلمة المرور الجديدة يجب أن تكون 8 أحرف على الأقل" }, 400);
      }
      const saltHex = randomBytes(16).toString("hex");
      const passwordHashHex = hashPassword(nextPassword, saltHex);
      const { error } = await supabase.from("ck_admin_auth").update({
        salt_hex: saltHex,
        password_hash_hex: passwordHashHex,
        updated_at: new Date().toISOString(),
      }).eq("id", "main");
      if (error) return json({ error: "تعذر تحديث كلمة المرور" }, 500);
      return json({ ok: true });
    }

    const dataUrl = String(body?.dataUrl || "");
    const folder = String(body?.folder || "");
    const allowedFolders = new Set(["products", "categories", "branding"]);
    if (!allowedFolders.has(folder)) return json({ error: "Invalid folder" }, 400);
    const match = /^data:(image\/(?:webp|png|jpeg|avif));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!match) return json({ error: "صيغة الصورة غير مدعومة" }, 400);
    const mime = match[1];
    const bytes = Buffer.from(match[2], "base64");
    if (!bytes.length || bytes.length > 6 * 1024 * 1024) return json({ error: "حجم الصورة يجب ألا يتجاوز 6 ميغابايت" }, 413);
    const ext = mime === "image/jpeg" ? "jpg" : mime.split("/")[1];
    const path = folder + "/" + randomUUID() + "." + ext;
    const { error } = await supabase.storage.from("products").upload(path, bytes, {
      contentType: mime,
      cacheControl: "31536000",
      upsert: false,
    });
    if (error) return json({ error: "فشل رفع الصورة إلى التخزين السحابي" }, 502);
    const publicUrl = supabase.storage.from("products").getPublicUrl(path).data.publicUrl;
    return json({ ok: true, path, url: publicUrl });
  } catch (error) {
    console.error("admin secure endpoint error", error);
    return json({ error: "حدث خطأ أثناء تنفيذ الطلب" }, 500);
  }
}
