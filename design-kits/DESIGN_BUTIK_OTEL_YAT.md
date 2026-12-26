# DESIGN.md — Kit C: Butik Otel & Lüks Yat Kiralama (Aegean Signature Editorial)
> Kaynak Disiplin: Atilla Yalçın Web Stüdyo — atillayalcin.ai Komisyonsuz Direkt Rezervasyon
> Hedef Altyapı: Cloudflare Pages (0 ₺ hosting), Saf CSS, 10 sn Ambient Video + Direkt WhatsApp

## 1. Marka & Estetik Kimlik
- **Atmosfer:** Gün ışığı alan Akdeniz taş/kum paleti ile derin Ege lacivertinin kontrastı; OTA (Booking/Airbnb) komisyonundan kurtaran lüks dergi hissi.
- **Hedef Kitle:** Bodrum, Göcek, Kaş, Alaçatı, Sapanca butik otelleri, bungalov tesisleri ve özel gulet/motoryat kiralama işletmeleri.

## 2. Renk Tokenları (AAA ≥ 7:1 Kontrast)
- `--bg-base`: `#F7F5F0` (Akdeniz Kumu)
- `--bg-navy`: `#0D1F33` (Ege Laciverti — tam genişlikli imza bandı)
- `--border-subtle`: `#DFD9CE`
- `--text-primary`: `#0F1B29`
- `--text-secondary`: `#445160`
- `--accent-primary`: `#1D4ED8` / `#1E3A8A` (Ege Kobalt)
- `--accent-warm`: `#B45309` (Gün Batımı Kehribar)

## 3. Tipografi Sistemi
- **Başlık:** `Instrument Serif` / `Cormorant Garamond` (400, `44px–80px`, geniş nefesli)
- **Gövde:** `Plus Jakarta Sans` (400/500, `16px`)
- **Tarih / Kabin / Rota Bilgileri:** `IBM Plex Mono` (`13px`)

## 4. Bileşen & Mikro-Etkileşim Kuralları
- **10 Saniyelik Ambient Video / Hero Vitrini:** Sessiz, düşük boyutlu (< 3 MB MP4/WebM) deniz/tekne/suit döngüsü; `prefers-reduced-motion` ve zayıf bağlantıda poster görseline düşer.
- **Kabin / Oda & Rota Seçici:** Yat boyu/kabin sayısı veya oda tipi seçildiğinde sezonsal özellikler ve dahil hizmetler (kaptan, yakıt, kahvaltı) anında görünür.
- **Komisyonsuz Direkt WhatsApp Rezervasyonu:** Giriş–Çıkış tarihi + Kişi sayısı + Oda/Yat seçimi → doğrudan tesis sahibine/kaptana düşen komisyonsuz talep mesajı.

## 5. AI-Ready & Performans Barajı
- `/llms.txt` içinde tesis/yat özellikleri, sezon tarihleri, konum ve direkt rezervasyon avantajı.
- `Hotel` / `BoatTrip` + `Offer` JSON-LD şeması.
- Görseller WebP/AVIF lazy-load, Lighthouse ≥ 95.
