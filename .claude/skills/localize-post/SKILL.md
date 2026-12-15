---
name: localize-post
description: omergulcicek.com'daki Türkçe bir blog yazısının İngilizce sürümünü yazarken kullan. Uyarlama kuralları ghostwriter'dan gelir; bu skill iç linkleri, etiketleri, slug'ı, Supabase'e taslak eklemeyi ve çeviri bağlantısını içerir.
---

# Yazıyı İngilizceye yerelleştirmek

Bu skill, onaylanmış bir Türkçe yazının İngilizce sürümünü yazmak için.

Türkçe yazı onaylanmadan İngilizceye geçme.

Uyarlama ilkeleri, dil ve biçim kuralları `ghostwriter` skill'inin "Türkçeden İngilizceye uyarlama" bölümündedir; önce onu oku ve uygula. Bu skill yalnızca sitenin kendi ayrıntılarını içerir.

## Linkler ve teknik ayrıntılar

- **İç linkler:** Linklenen yazının İngilizcesi varsa ona link ver. Yoksa Türkçe yazıya link ver ve yanına "(in Turkish)" yaz. Linkleri dil öneki olmadan yaz (`/blog/x`); site `/en`'i kendisi ekliyor.
- **MDX bileşenleri:** Aynen kalır. Görselin alt metni sitede altyazı olarak görünüyor; çevir.
- **Etiketler:** Supabase'de Türkçe kalır, İngilizcesi `src/features/blog/constants/blog-tag-labels.constants.ts` dosyasından gelir. Yeni bir etiket gerekirse o dosyaya İngilizcesini, `blog-tag-order.constants.ts` dosyasına sırasını ekle.

## Adres

- **Slug:** İngilizce ve açıklayıcı, örneğin `/react-state-management-architecture`.

## Yayın akışı

1. MDX'i `docs/blog/en/<slug>.mdx` olarak yaz (bu klasör git'te değil, yerel kopya). Ardından kaynaklar için yalnızca fark kontrolü yap; Türkçe yazı zaten `verify-sources` ile doğrulandı, tam taramayı tekrarlama:
   - Dipnot etiketleri ve tanımları iki dilde aynı mı, her dipnot İngilizcede de aynı iddiaya bağlı mı?
   - Yeniden kurulan cümleler kaynağın söylediğinden daha güçlü ya da farklı bir şey söylemiyor mu?
   - Değişen örnekler (Masterpass yerine Apple Pay gibi) ve Türkçe kaynağın yerine konan İngilizce kaynaklar yeni iddiadır; yalnızca bunları `verify-sources`'taki subagent talimatıyla doğrula.
2. Supabase `blog_posts` tablosuna taslak olarak ekle:
   - `locale: "en"`, `published: false`, `published_at: null`
   - `category`, `tags`, `og_image_path` Türkçe yazıdakiyle aynı; `featured_rank` dil başına ayrı (1 ilk sırada, öne çıkmıyorsa `null`), İngilizce öne çıkanlardaki sırayı kullanıcıya sor
   - `translation_slug`: Türkçe yazının slug'ı
   - Taslaklar RLS'yi aştığı için service role anahtarı gerekiyor. `.env.local`'deki `SUPABASE_SERVICE_ROLE_KEY` ile REST üzerinden ekle, anahtarı asla ekrana yazdırma.
3. Kullanıcıya localdeki adresi ver: `/en/blog/<slug>`. Taslaklar yalnızca `pnpm dev`'de görünür.
4. Yayına alma bu skill'in işi değil. Öne çıkan kontrolü, `published` ve `translation_slug` güncellemesi, canlı kontrol ve paylaşım metinleri `publish-post`'ta. İngilizce sürüm onaylanınca kullanıcıya `/publish-post` yazabileceğini söyle.

## Kontrol listesi

Kullanıcıya göstermeden önce:

- [ ] `ghostwriter` kontrol listesi geçildi mi?
- [ ] Dipnotlar iki dilde aynı iddialara bağlı mı, yeni örnek ve kaynaklar doğrulandı mı?
- [ ] İç linkler doğru dile gidiyor mu, "(in Turkish)" notları yerinde mi?
- [ ] Açıklama 155 karakterin altında mı, slug İngilizce mi?
