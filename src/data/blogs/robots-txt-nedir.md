---
tag: 'SEO Rehberi'
author: 'Çağatay Güney'
authorImage: '/images/ns-avatar-9.png'
publishDate: '10 Mart 2026'
title: 'Robots.txt Nedir - tanitimx.com'
description: 'Robots.txt nedir, web sitenizin tarama talimatları nasıl düzenlenir? Robots.txt kullanımı, komutları ve SEO için kritik önemi hakkında rehber.'
thumbnail: '/images/ns-img-435.png'
readTime: '10 dk okuma'
---

<h2>Robots.txt Nedir: Arama Motoru Botlarına Yol Gösteren Kapı Tabelası</h2>
<p>Web siteniz yayınlandığı andan itibaren arama motoru botları (crawlerlar) tarafından ziyaret edilmeye başlar. Ancak sitenizdeki her sayfanın taranmasını veya her bölümün arama sonuçlarında görünmesini istemeyebilirsiniz. İşte bu noktada botlarla iletişim kurmanızı sağlayan en temel araç devreye girer. Peki, <strong>Robots.txt nedir</strong>? Robots.txt, bir web sitesinin kök dizininde (root) bulunan ve arama motoru robotlarına web sitesinin hangi bölümlerini tarayıp hangilerini taramayacaklarını söyleyen basit bir metin dosyasıdır.</p>

<p>Robots.txt dosyası, botlara yönelik bir "davet" veya "kısıtlama" listesi gibidir. Botlar sitenize geldiğinde ilk olarak bu dosyayı ararlar ve oradaki kurallara göre hareket ederler. Özellikle <strong>İstanbul</strong> gibi rekabetin çok yüksek olduğu bir pazarda, tarama bütçenizi (crawl budget) doğru kullanmak ve botları yanlış yerlerde vakit kaybetmekten kurtarmak, <a href="https://www.tanitimx.com/istanbul-seo">İstanbul SEO</a> başarınızın teknik temelini oluşturur. Doğru yapılandırılmış bir robots.txt dosyası, botların sitenizde daha verimli gezmesini sağlar.</p>

<h3>Robots.txt Dosyası Nasıl Çalışır?</h3>
<p>Robots.txt dosyası, "Robot Engelleme Protokolü" (Robots Exclusion Protocol) standartlarına göre çalışır. Dosya içindeki komutlar sayesinde botların bazı dizinlere girmesi engellenir. Ancak unutulmamalıdır ki, robots.txt bir emirden ziyade bir "istektir". Kötü niyetli botlar bu dosyayı görmezden gelebilir, fakat Google gibi saygın arama motorları bu kurallara harfiyen uyar.</p>

<h3>En Çok Kullanılan Robots.txt Komutları</h3>
<p>Dosyanın içinde genellikle şu üç ana komut yer alır:</p>
<ul>
  <li><strong>User-agent:</strong> Kuralın hangi bot (Googlebot, Bingbot vb.) için geçerli olduğunu belirtir. `*` işareti tüm botları kapsar.</li>
  <li><strong>Disallow:</strong> Botların girmesini istemediğiniz dizin veya sayfaları belirtir.</li>
  <li><strong>Allow:</strong> Disallow edilen bir klasörün içindeki belirli bir dosyaya izin vermek için kullanılır.</li>
  <li><strong>Sitemap:</strong> Site haritanızın (sitemap.xml) URL'sini botlara gösterir.</li>
</ul>

<h3>Örnek Bir Robots.txt Yapısı</h3>
<code>
User-agent: *<br>
Disallow: /admin/<br>
Disallow: /tmp/<br>
Sitemap: https://tanitimx.com/sitemap.xml
</code>
<p>Bu örnekte, tüm botların `/admin/` ve `/tmp/` klasörlerine girmesi engellenmiş ve sitemap yolu gösterilmiştir.</p>

<h3>Neden Robots.txt Kullanmalıyız?</h3>
<ol>
  <li><strong>Tarama Bütçesini Yönetmek:</strong> Googlebot'un gereksiz sayfalarla (sepet sayfaları, filtre sonuçları vb.) vakit kaybetmesini engelleyerek önemli sayfalarınızı daha sık taramasını sağlarsınız.</li>
  <li><strong>Gizli Bölümleri Korumak:</strong> Yönetici paneli (admin) veya test aşamasındaki sayfaların arama sonuçlarında çıkmasını engeller.</li>
  <li><strong>İndeksleme Çakışmalarını Önlemek:</strong> Benzer içerikli sayfalar arasında botların kafasının karışmasını engeller.</li>
</ol>

<h3>Robots.txt Kullanırken Yapılan Hatalar</h3>
<ul>
  <li><strong>Tüm Siteyi Engellemek:</strong> Yanlışlıkla `Disallow: /` komutu kullanmak, sitenizin Google'dan tamamen silinmesine neden olur.</li>
  <li><strong>Hassas Verileri Buraya Yazmak:</strong> Robots.txt dosyası herkese açıktır. Buraya gizli klasörleri yazmak, hacker'lara "burada ilginç bir şeyler var" mesajı verebilir. Güvenlik için şifreleme veya sunucu taraflı engelleme kullanılmalıdır.</li>
  <li><strong>Sadece Robots.txt ile Şifreleme Beklemek:</strong> Robots.txt sayfayı şifrelemez, sadece botlara "girme" der. Kullanıcılar hala o sayfaya ulaşabilir.</li>
</ul>

<h3>Sonuç</h3>
<p>Robots.txt nedir sorusu aslında web sitenizin trafik polisidir. Botların sitenizde nereye gideceğini, nerede duracağını ve nerede hızlanacağını bu dosya belirler. Teknik SEO'nun en basit ama en kritik parçalarından biri olan bu metin dosyasını doğru yapılandırarak, arama motorlarıyla aranızı iyi tutabilir ve sıralamalardaki yerinizi sağlamlaştırabilirsiniz. Unutmayın, botların vaktini boşa harcamayın!</p>
