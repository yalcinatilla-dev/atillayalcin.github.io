# DESIGN.md — Kit B: Diş & Estetik Sağlık Turizmi Klinikleri (Warm Medical Editorial)
> Kaynak Disiplin: Atilla Yalçın Web Stüdyo — atillayalcin.ai AI-Ready Dönüşüm
> Hedef Altyapı: Cloudflare Pages (0 ₺ hosting), Saf CSS, TR/EN/DE/AR çok dilli hasta triyajı

## 1. Marka & Estetik Kimlik
- **Atmosfer:** Soğuk hastane beyazı yerine sıcak fildişi/taş zemin, geniş editoryal nefes alanı, zarif serif başlıklar ve yüksek medikal otorite.
- **Hedef Kitle:** Diş hekimliği (implant, zirkonyum, Hollywood Smile), saç ekimi ve estetik/medikal turizm klinikleri.

## 2. Renk Tokenları (AAA ≥ 7:1 Kontrast)
- `--bg-base`: `#FAF8F5` (Sıcak Fildişi)
- `--bg-surface`: `#F1EDE6` (Yumuşak Taş)
- `--border-subtle`: `#DDD6CA`
- `--text-primary`: `#16191D`
- `--text-secondary`: `#47505B`
- `--accent-primary`: `#0F766E` (Klinik Zümrüt-Teal, 7:1+ metin uyumlu)
- `--accent-soft`: `#E6F4F1`

## 3. Tipografi Sistemi
- **Başlık:** `Instrument Serif` veya `Playfair Display` (400, normal + italic vurgu, `40px–72px`)
- **Gövde:** `Plus Jakarta Sans` (400/500, `16.5px`, line-height `1.7`)
- **Klinik Metrikler / Sertifikalar:** `IBM Plex Mono` (`12.5px`)

## 4. Bileşen & Mikro-Etkileşim Kuralları
- **Capabilities Hover-Preview Matrisi (Hover-Preview Modeli):** Tedavi başlıklarının (İmplant, Zirkonyum, Laminate Veneer, Gülüş Tasarımı) üzerine gelindiğinde sağ panelde süre, seans sayısı ve süreç özeti anında güncellenir.
- **Doktor & Güven Şeridi:** Sağlık Bakanlığı yetki belgesi, hekim özgeçmişi ve Google Haritalar değerlendirme özeti.
- **Akıllı Hasta Triyaj WhatsApp Formu:** Tedavi seçimi + Dil (TR/EN/DE/AR) + "İstanbul'a geliş ayı" seçimi → ön muayene ve ücretsiz fiyat planı için düzenli WhatsApp mesajı.

## 5. AI-Ready & Performans Barajı
- `/llms.txt` içinde tüm tedaviler, klinik lokasyonu, konuşulan diller ve randevu akışı.
- `MedicalClinic` + `Dentist` + `FAQPage` JSON-LD şeması.
- Ağır 3D kullanılmaz; akıcı CSS geçişleriyle Lighthouse ≥ 97.
