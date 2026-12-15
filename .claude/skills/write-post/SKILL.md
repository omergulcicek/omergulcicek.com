---
name: write-post
description: omergulcicek.com için Türkçe bir blog yazısı ya da kişisel site metni (hakkımda, hobi, fotoğraf altyazısı) yazarken veya düzeltirken kullan. Sitenin yazı akışını ve yapısını içerir; ses ve dil kuralları ghostwriter'dan, kaynak doğrulaması verify-sources'tan, İngilizce sürüm localize-post'tan gelir.
---

# Türkçe yazı yazmak

Bu skill sitenin yazı akışını anlatır. Ses, Türkçe yazım ve kişisel metin kuralları `ghostwriter` skill'indedir; yazmadan önce onu oku ve uygula.

## Akış

1. **Kişisel metinse önce sor** (`ghostwriter`, kural 9).
2. **Yaz.** `ghostwriter` kurallarına uy; doğrulanabilir her iddiaya yazdığın anda dipnot ekle (`verify-sources`, 1. bölüm).
3. **Taslağı göstermeden önce kontrol et.** `ghostwriter` kontrol listesini ve aşağıdaki listeyi geç, ardından `verify-sources`'taki temiz subagent doğrulamasını çalıştır.
4. **Onaydan sonra İngilizceye geç.** `localize-post` ile. İngilizce sürüm yazılmayacaksa doğrudan yayına geçilir: kullanıcıya `/publish-post` yazabileceğini söyle.

Akışın tamamı: `write-post` → `localize-post` → `/publish-post`. `verify-sources` bu skill'in içinde çalışır; yayımlanmış yazıları yeniden taramak için ayrıca da çağrılabilir.

## Yapı

- **Tanımla başla.** Bir aracı ya da kavramı anlatan yazı önce onun ne olduğunu söyler, sonra "şunu yaptım" kısmına geçer.
- **Kişisel metinlerde teknik konu yok.** Hakkımda sayfası kodun dışındaki Ömer'i anlatır; kariyer ve teknoloji ana sayfadadır. Bilgisayarla ya da işle açılış yapma.

## Kontrol listesi

- [ ] `ghostwriter` kontrol listesi geçildi mi?
- [ ] Kavram anlatan yazı tanımla mı başlıyor?
- [ ] Doğrulanabilir her iddianın dipnotu var mı, `verify-sources` subagent raporu temiz mi?
- [ ] Kişisel metinse cevaplardan mı yazıldı, teknik içerik dışarıda mı?
