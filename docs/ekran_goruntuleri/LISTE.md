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
| 06 | P04 | 2026-12-19 20:27 | `06_P04_codex_prompt_hazir.png` | VS Code: Codex paneli açık, P04 promptu yazıldı (IDE kapısı) |
| 07 | P04 | 2026-12-19 20:32 | `07_P04_yeni_yazi_tipi.png` | P04 sonrası: sistem yazı tipi, kalın başlık, tek vurgu rengi (Codex, IDE kapısı) |
| 08 | P04 | 2026-12-19 20:36 | `08_P04_codex_bitti.png` | VS Code: Codex P04 özeti (7 dk 25 sn çalıştı, 12/12, kendi commit'i 9d6d9d2) |
| 09 | P05 | 2026-12-19 20:41 | `09_P05_codex_bitti.png` | VS Code: Codex P05 özeti (1 dk 39 sn, 12/12, commit eb0fd24) |
| 10 | P06 | 2026-12-19 20:53 | `10_P06_codex_bitti.png` | VS Code: Codex P06 özeti (4 dosya, 12 yakalama, 12/12, commit 61f01b3) |
| 11 | P08 | 2026-12-19 21:45 | `11_P08_codex_prompt_hazir.png` | VS Code: P07 commit'i grafikte en üstte; Codex'te P08 promptu yazıldı |
| 12 | P08 | 2026-12-19 21:48 | `12_P08_codex_bitti.png` | VS Code: Codex P08 özeti (42 587 bayt, en uzun görev 13,19 ms, 12/12, commit 83ad3a0) |
| 13 | P09 | 2026-12-19 21:54 | `13_P09_codex_bitti.png` | VS Code: Codex P09 özeti (klavye, kontrast, altın yalnız insan çizgisi; commit 8f0b4ae) |
| 14 | P11 | 2026-12-23 14:01 | `14_P11_son_kontrol_12_12.png` | Elvin incelemesi: vectors ve probe 12/12, saat ve tarih gorunur |
