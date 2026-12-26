# DESIGN.md — Kit A: Turizm & VIP Transfer (Obsidian Conversion)
> Kaynak Disiplin: Atilla Yalçın Web Stüdyo — atillayalcin.ai (roundtriptravel.net modeli)
> Hedef Altyapı: Cloudflare Pages (0 ₺ hosting), Saf CSS (0 Tailwind), 24–48 saat teslim

## 1. Marka & Estetik Kimlik
- **Atmosfer:** Yüksek güven veren, gece uçuşu ve lüks havalimanı transferi hissi uyandıran derin obsidyen karanlık tema + ince cam katmanlar + zümrüt aksiyon vurgusu.
- **Hedef Kitle:** İstanbul (IST/SAW), Antalya, Bodrum, Dalaman VIP transfer, özel şoförlü araç kiralama ve havaalanı karşılama firmaları.

## 2. Renk Tokenları (AAA ≥ 7:1 Kontrast)
- `--bg-base`: `#0B0F14` (Derin Obsidyen)
- `--bg-elevated`: `#121821` (Yüzey Katmanı)
- `--border-subtle`: `rgba(255, 255, 255, 0.10)`
- `--text-primary`: `#F8FAFC`
- `--text-secondary`: `#CBD5E1`
- `--accent-primary`: `#10B981` (Zümrüt WhatsApp & CTA)
- `--accent-glow`: `rgba(16, 185, 129, 0.22)`
- `--accent-gold`: `#F59E0B` (VIP Rozet / Yıldız)

## 3. Tipografi Sistemi
- **Başlık:** `Plus Jakarta Sans` (700/800, tracking `-0.03em`, clamp `36px–64px`)
- **Gövde:** `Inter` / `Plus Jakarta Sans` (400/500, `16px`, line-height `1.65`)
- **Rota / Fiyat / Saat Etiketleri:** `IBM Plex Mono` (`13px`, `tabular-nums`)

## 4. Bileşen & Mikro-Etkileşim Kuralları
- **Hero Katmanı:** Arka planda düşük yoğunluklu tek prosedürel `constellation-field` (Hafif WebGL/Canvas) veya hafif Canvas yıldız ağı; `IntersectionObserver` ile görünüm dışında durur, mobilde statik gradyana düşer.
- **Lumen CTA:** Ana "WhatsApp ile Anında Fiyat Al" butonunda hafif metalik/parlak kenar geçişi (`lumen-cta` disiplini).
- **Akıllı WhatsApp Rota Formu:** Alış noktası (IST / SAW / Otel), Bırakış noktası, Tarih, Yolcu/Araç tipi (Vito / Sprinter / Maybach) → tek tıkla yapılandırılmış TR/EN/RU/AR WhatsApp mesajı.
- **Araç Filosu Hover Matrisi:** 3–4 araç kartı, hover anında koltuk/bagaj/Wi-Fi özelliklerini net gösterir.

## 5. AI-Ready & Performans Barajı
- `/llms.txt` içinde sabit havalimanı transfer rotaları, araç tipleri ve 7/24 WhatsApp numarası.
- `LocalBusiness` + `TaxiService` JSON-LD şeması.
- Lighthouse Mobil Performans ≥ 95, FCP < 0.9 sn.
