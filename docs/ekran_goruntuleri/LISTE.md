# Ekran görüntüleri

Her görüntüde görev çubuğundaki saat ve tarih görünür. Dosya adı:
`SIRA_ASAMA_NEYIN-GORUNTUSU.png`. Yeni görüntü almak için:

```
powershell -ExecutionPolicy Bypass -File docs/ekran_goruntuleri/cek.ps1 P01 vectors_gecti "node tools/vectors.mjs çıktısı"
```

| # | aşama | tarih ve saat | dosya | ne gösteriyor |
|---|---|---|---|---|
| 01 | P00 | 2026-12-19 19:45 | `01_P00_github_yayinlandi.png` | VS Code: "P00: setup" commit'i ve deponun GitHub'a yayınlandığı bildirim |
| 02 | P01 | 2026-12-19 19:52 | `02_P01_vectors_ve_probe.png` | P01 sonrası: vectors geçti, probe 11/12 (yalnız commit sayısı eksik) |
| 03 | P02 | 2026-12-19 20:13 | `03_P02_sayfa_tarayicida.png` | P02: sayfa localhost:5401'de açık, tek şerit sahnesi (yeniden çekildi) |
| 04 | P03 | 2026-12-19 20:14 | `04_P03_reddetme_paylar_bozuk.png` | P03: bir pay 0.15 yapıldı; sayfa sahneyi çizmedi, başlık + soru + bozulan kural göründü |
| 05 | P03 | 2026-12-19 20:15 | `05_P03_probe_12_gecti.png` | P03 sonrası: vectors geçti, probe 12/12 |
