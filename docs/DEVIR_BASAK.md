# Başak için devir: P09 denetimi → P10 → P11 → teslim

Yazıldı: 2026-12-19. Durum: P00–P08 bitti, P09'un Codex kısmı bitti.
Kalan işler: **P09 denetimi (elle)**, **P10 harden**, **P11 package**, teslim.
Hepsini bu sırayla, buradaki adımlarla yapabilirsin.

---

## 0. Bir kerelik kurulum (~15 dk)

1. **GitHub davetini kabul et.** Elvin seni repoya ekleyince e-postana davet
   gelir (ya da https://github.com/notifications). **Accept invitation** de.
   Repo: https://github.com/elvinsena47-web/CRP445_SCROLL_01_Gokyurek_2513752_Durmaz_2606598
2. Bilgisayarında yoksa kur: **Git** (git-scm.com), **Node.js LTS**
   (nodejs.org), **VS Code**, VS Code içinde **Codex** eklentisi.
3. VS Code → **Clone Git Repository…** → yukarıdaki adresi yapıştır →
   klasör olarak **Masaüstü**'nü seç.
   ⚠️ Klasörün adını **asla değiştirme**: `CRP445_SCROLL_01_Gokyurek_2513752_Durmaz_2606598`.
   Kontrol 1 bu adı okuyor.
4. VS Code'da **Terminal → New Terminal** aç ve şunları yaz (kendi
   bilgilerinle; e-posta GitHub hesabındaki olsun):
   ```
   git config user.name "Başak Durmaz"
   git config user.email "SENIN_GITHUB_EPOSTAN"
   ```
5. Sayfayı çalıştır: terminale `node tools/serve.mjs` yaz, tarayıcıda
   **http://localhost:5401** aç. Bu terminal açık kalsın.
6. İkinci bir terminal aç (**+** simgesi) ve şunu yaz:
   `node tools/probe.mjs .` → en altta **All checks pass.** görmelisin.

**Her çalışmaya başlarken:** Sol menüde kaynak denetimi (dallanma simgesi)
→ **Sync / Pull**. Böylece Elvin'in son hali sende olur.
**Aynı anda ikiniz çalışmayın**; çakışma çıkar.

---

## 1. P09 denetimi: SEN, ELLE (yapay zekâ YOK) (~30 dk)

Kural: denetimi sayfayı yapmayan kişi yapar ve kendi cümleleriyle yazar.
`docs/AUDIT.md` dosyasını aç. Tablolardaki boş hücreleri **kendin** doldur.

**1. tur: sadece metin.** Sayfanın altındaki **Read as text**'e bas. Oku.
Tablodaki 5 soruyu cevapla: iddia ne, birimi ne, kaynak ne diyor, son bölüm
neye cevap veriyor, karşı görüş var mı (ipucu: "written history").

**2. tur: sadece klavye.** F5 ile yenile, fareye dokunma.
- **Tab** → sol üstte beyaz "Skip…" düğmesi çıkıyor mu?
- **Enter** → metin sayfası açılıyor mu?
- **Esc** → geri dönüyor mu?
- **Page Down / aşağı ok** → bölümler değişiyor mu?
- **Tab**'a defalarca bas → her düğmeye ulaşılıyor mu, nerede olduğun hep
  görünüyor mu, bir yerde takılıyor musun?
Her satıra "Yes" / "No" + bir kısa cümle yaz.

**3. tur: 375 px.** **F12** → **Ctrl+Shift+M** → üstteki genişliği **375**
yap. Sağa kayma var mı, başlık kesiliyor mu, sayılar okunuyor mu, metin
sayfası tek elle kullanılır mı? `docs/screenshots/P06_320_b0…b5.png`
dosyalarına da bak.

**4. tur: sayılar.** Sayfadaki her sayıyı (100 m, 4 540 Ma, 538.8 Ma,
0.30 Ma, 0.0066 %) metin sayfasının altındaki listeyle karşılaştır.
Tabloya satır satır yaz: sayfada ne yazıyor | claim key (listede
yazıyor, ör. `earth.present_share`) | değer aynı mı | birim aynı mı |
kaynak var mı.

**Bulduğun bir sorun olursa** düzeltme, sadece yaz. Codex'e P10'da
düzelttirirsin.

**Kaydet ve gönder:**
- `prompts/PROMPTS.md` dosyasında "P09 accessibility" girdisinin
  `Result:` kısmının sonuna bir satır ekle:
  `Manual audit by Başak on 2026-12-__: docs/AUDIT.md (her şey geçti / şu sorun bulundu: …)`
- Ekran görüntüsü (saat görünsün): terminalde
  ```
  powershell -ExecutionPolicy Bypass -File docs/ekran_goruntuleri/cek.ps1 P09 denetim_basak "AUDIT.md dolu"
  ```
- Kaynak denetiminde mesaj kutusuna `P09: audit (Başak)` yaz →
  **Commit** → **Sync Changes**.

---

## 2. P10 harden: Codex ile (~20 dk)

**a) Önce kaydı yaz.** `prompts/PROMPTS.md` dosyasında
`<!-- One entry per phase` satırının hemen **üstüne** şunu yapıştır:

```
## 2026-12-__  P10 harden

Prompt:   "Read prompts/P10_harden.md and carry it out exactly. When you
          finish, fill the outcome of the P10 entry in prompts/PROMPTS.md
          and tick P10 in context/PLAN.md."
Door:     IDE (Codex in VS Code), driven by Başak
Asked for: break the page twice on purpose (shares not summing to 1.000; a
          typed number in a caption), restore it, write docs/RECOVERY.md,
          run the five-minute drill from ANTI_AMNESIA alone
Result:   OUTCOME_PENDING
Changed:  OUTCOME_PENDING
Time:     OUTCOME_PENDING
```
(`__` yerine günü yaz.) Kaydet, `P10: prompt kaydi` diye commit et.

**b)** Codex'te **✎ yeni sohbet** aç, şunu gönder:
```
Read prompts/P10_harden.md and carry it out exactly. When you finish, fill the outcome of the P10 entry in prompts/PROMPTS.md and tick P10 in context/PLAN.md.
```
İzin isterse **Allow** de. "Worked for …" özeti çıkana kadar bekle.

**c) Kontrol et:**
- `docs/RECOVERY.md` iki bozulmayla dolu mu? (Neyi bozdu, ne gördü, nasıl
  düzeldi.)
- `node tools/probe.mjs .` → **All checks pass.**
- `story.json` eski haline döndü mü? Kaynak denetiminde `story.json`
  "değişti" görünmemeli. Görünüyorsa Codex geri almamış: Codex'e
  "restore story.json to the committed version" de.
- Sayfa hâlâ açılıyor mu (localhost:5401)?

**d)** Codex özetinin ekran görüntüsü:
```
powershell -ExecutionPolicy Bypass -File docs/ekran_goruntuleri/cek.ps1 P10 codex_bitti "Codex P10 ozeti"
```
`context/ANTI_AMNESIA.md` içindeki "We are on …" ile başlayan cümleyi tamamen silip yerine şunu yaz:
`We are on **P11 package**: P10 harden done.` → commit → **Sync Changes**.

---

## 3. P11 package: Codex ile (~30 dk)

**a) Önce `docs/TEAM.md`'nin alttaki iki tablosunu Elvin'le birlikte
doldurun** (5 dk telefon yeter):
- **The demo:** kim neyi anlatacak. Öneri: argüman (90 sn) Elvin, canlı
  düzenleme Başak, sorular ikiniz.
- **What each of us can explain without notes:** her konu için A ve B
  sütununa "yes" yazın. Ama **sadece gerçekten anlatabiliyorsanız**: jüri
  soracak. (Aşağıdaki "Savunma" kısmına bak.)

**b) Kaydı yaz** (P10'daki gibi, `<!-- One entry per phase` üstüne):
```
## 2026-12-__  P11 package

Prompt:   "Read prompts/P11_package.md and carry it out exactly. When you
          finish, fill the outcome of the P11 entry in prompts/PROMPTS.md
          and tick P11 in context/PLAN.md."
Door:     IDE (Codex in VS Code), driven by Başak
Asked for: final checks in the IDE door, docs/evidence/P11_probe.txt,
          README and TEAM complete, rehearse the six live edits
Result:   OUTCOME_PENDING
Changed:  OUTCOME_PENDING
Time:     OUTCOME_PENDING
```

**c)** Codex'te **✎ yeni sohbet** aç ve şunu gönder:
```
Read prompts/P11_package.md and carry it out exactly. When you finish, fill the outcome of the P11 entry in prompts/PROMPTS.md and tick P11 in context/PLAN.md.
```

**d) Son kontrol, kendin, terminalde:**
```
node tools/vectors.mjs
node tools/probe.mjs .
```
İkisi de "pass" demeli. Ekran görüntüsü al:
```
powershell -ExecutionPolicy Bypass -File docs/ekran_goruntuleri/cek.ps1 P11 probe_12_gecti "son kontrol 12/12"
```
`context/ANTI_AMNESIA.md` → `We are on **done**: P11 package complete.`
→ commit `P11: son kontrol ve ekran` → **Sync Changes**.

**e) GitHub'da kontrol et:** repo sayfasını yenile; en son commit seninki
mi, `docs/evidence/P11_probe.txt` orada mı?

---

## 4. Teslim

Teslimin şekli (repo linki mi, zip mi, LMS'e mi) brief'te
(`CRP445_LongScroll_Brief.pdf`) yazıyor. **Göndermeden önce oradan kontrol edin.**
- Repo linki isteniyorsa: yukarıdaki GitHub adresi. Repo **private** ise
  hocayı da collaborator olarak eklemek gerekebilir.
- Zip isteniyorsa: Masaüstündeki klasöre sağ tık → **Sıkıştır (ZIP)**.
  Zip'in içindeki klasör adı aynen
  `CRP445_SCROLL_01_Gokyurek_2513752_Durmaz_2606598` olmalı.
  Zip'ten önce `node tools/probe.mjs .` bir kez daha geçmeli (6 MB sınırı
  dahil).

---

## 5. Savunma (ikiniz de hazır olmalı)

Jürinin sorabilecekleri ve cevabın nerede olduğu:

| soru | kısa cevap | dosya |
|---|---|---|
| iddia ne? | Homo sapiens Dünya tarihinin %0,0066'sı; 100 m şeritte 6,6 mm | `story.json`, `docs/HANDCHECK.md` |
| hesabı göster | 0,3 ÷ 4540 × 100 = 0,0066 (ya da şerit yoluyla) | `docs/HANDCHECK.md` |
| neden lineer? | logaritmik ölçek vakanın tuzağı; insanı büyük gösterir | `context/LEDGER.md` |
| "insan" ne demek? | Homo sapiens (0,3 Ma), yazılı tarih değil | coda cümlesi, LEDGER |
| altın renk neden sadece çizgide? | açılış çizgisi tüm tarih; aynı renk aynı şey sanılır | LEDGER P09 |
| çizim neden siteden farklı? | çizim P06 planı; renk P09'da değişti, kayıtlı | `docs/storyboard/CIZIM_REHBERI.md` |
| 9. kontrol ne okuyor? | sayfada yazılı her sayının `story.json`'dan gelmesi | `src/engine.js` → `auditClaims` |
| hangi bölümdeyiz nasıl belli? | `engine.js` kaydırma oranından beat'i seçer; `app.js` sadece gösterir | `src/engine.js` |

**Canlı düzenleme provası (6 düzenleme):** jüri "şunu değiştir" diyecek.
Pratik için `story.json`'da şunları dene, her birinde sayfayı yenile, sonra
**geri al** (Ctrl+Z, kaydet):
1. `earth.human_ma` değerini 0.3 → 0.2 yap → 5. bölümün sayısı "0.20 Ma"
   olur. Coda'daki 0.0066 % **değişmez**, çünkü o ayrı bir claim
   (`earth.present_share`). Jüriye bunu söyleyin: tutarlı kalması için
   `earth.present_share` ve `tape.human_mm` de elle yeniden hesaplanmalı.
2. Bir `source` satırını değiştir → metin sayfasında görünür.
3. Bir beat'in `line` cümlesini değiştir → o bölümün cümlesi değişir.
4. Bir beat'in `share`'ini bozup toplamı 1'den saptır → sayfa
   **reddeder** (başlık, soru ve hata mesajı görünür, şerit görünmez). Bu bilerek böyle.
5. Bir `scene`'i değiştir (ör. b3'ün `from`'unu başka bir claim yap) →
   gölge kayar.
6. `node tools/probe.mjs .` ile her şeyin geri geldiğini göster.

Son olarak: `git status` temiz olmalı (değişiklik kalmamalı).

---

## Yapma

- Klasör adını değiştirme, dosya taşıma.
- `index.html`, `src/app.js`, `styles/stage.css` içine sayı yazma.
- AUDIT.md'yi yapay zekâya yazdırma.
- İnternetten font, kütüphane, link ekleme.
- Elvin'le aynı anda commit atma; önce **Pull**.
