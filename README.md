# Clay Hero: Minik Araba

Hamur İstanbul sokaklarında kumandalı oyuncak araba yarışı. Tek sayfalık three.js oyunu (`index.html`), derleme adımı yok.

Oyna: https://adventure-apps.github.io/minik-araba/

- Modlar: Arcade (10 bölüm, 10 araba), Survivor (botlara karşı eleme), Online (8 araba, kahramanlar ve güçleri).
- Online ve en iyiler tablosu Clay Hero'nun sunucusunu kullanır (`wss://159-65-112-171.sslip.io/ws`); sunucu `adventure-apps.github.io` kökenini kabul eder.
- Oyun önce `clay-hero` deposundaki `yaris.html` olarak geliştirildi; 4 Ara 2026'da buraya ayrıldı. Oyuncunun Clay Hero görünüşü ve ilerlemesi aynı kökende olduğu için taşınır.

## Klasörler

| klasör | içerik |
|---|---|
| `oyun/yaris/model/` | 3D modeller (sıkıştırılmış glTF JSON). `rc_*` 10 araba, `kh_*` 10 kahraman arabası, kalanı pist ve sokak |
| `oyun/yaris/kumanda/` | ekrandaki kumanda (panel ve ok tuşları) |
| `oyun/yaris/doku`, `ses` | zemin dokuları, motor ve çarpma sesleri |
| `oyun/kahraman/`, `portre/` | oyuncunun Clay Hero görünüşü (12 görünüş) |
| `oyun/varlik`, `oyun/tirtil/varlik`, `oyun/ses` … | Clay Hero'dan paylaşılan görsel ve sesler |
| `araclar/` | model dönüştürme ve paketleme betikleri |

## Model hattı

Higgsfield (Tripo 3D) GLB, ~1,4 milyon üçgen, ~50 MB → `araclar/model_cevir.mjs` (60.000 üçgen, renk dokusu 2048, normal 1024, JPEG %90) → `araclar/model_paketle.mjs` (konum ve doku koordinatı 16 bit, normal 8 bit). Araba başına ~2 MB (sıkıştırılmış aktarım ~1,3 MB).

```bash
node araclar/model_cevir.mjs <glb_klasoru> <json_klasoru> 60000 2048
node araclar/model_paketle.mjs <json_klasoru> oyun/yaris/model
```

Paketleyici dizinleri 16 bit saklar: tek modelde 65.536'dan fazla köşe olamaz.

Ayrıntılı oyun notları: [yaris_notlar.md](yaris_notlar.md).
