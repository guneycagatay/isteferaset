import Link from 'next/link';
import { calculatorSeoEntries, type CalculatorSeoSlug } from '@/data/calculator-seo';

interface CalculatorSeoSectionProps {
  slug: CalculatorSeoSlug;
}

const textReplacements: Array<[RegExp, string]> = [
  [/\bIsletme\b/g, 'İşletme'],
  [/\bisletme\b/g, 'işletme'],
  [/\bIndirim\b/g, 'İndirim'],
  [/\bSatis\b/g, 'Satış'],
  [/\bsatis\b/g, 'satış'],
  [/\bUrun\b/g, 'Ürün'],
  [/\burun\b/g, 'ürün'],
  [/\bKarlilik\b/g, 'Karlılık'],
  [/\bkarlilik\b/g, 'kârlılık'],
  [/\bKar Marji\b/g, 'Kâr Marjı'],
  [/\bkar marji\b/g, 'kâr marjı'],
  [/\bMarji\b/g, 'Marjı'],
  [/\bmarji\b/g, 'marjı'],
  [/\bTutari\b/g, 'Tutarı'],
  [/\btutari\b/g, 'tutarı'],
  [/\bSayaci\b/g, 'Sayacı'],
  [/\bsayaci\b/g, 'sayacı'],
  [/\bOlusturucu\b/g, 'Oluşturucu'],
  [/\bolusturucu\b/g, 'oluşturucu'],
  [/\bDegeri\b/g, 'Değeri'],
  [/\bdegeri\b/g, 'değeri'],
  [/\bHesaplayici\b/g, 'Hesaplayıcı'],
  [/\bhesaplayici\b/g, 'hesaplayıcı'],
  [/\bAraci\b/g, 'Aracı'],
  [/\baraci\b/g, 'aracı'],
  [/\bharic\b/g, 'hariç'],
  [/\bdahil\b/g, 'dahil'],
  [/\borani\b/g, 'oranı'],
  [/\bOrani\b/g, 'Oranı'],
  [/\byoneticileri\b/g, 'yöneticileri'],
  [/\byoneticiler\b/g, 'yöneticiler'],
  [/\byonetimi\b/g, 'yönetimi'],
  [/\byonetirken\b/g, 'yönetirken'],
  [/\byonetici\b/g, 'yönetici'],
  [/\bsureclerini\b/g, 'süreçlerini'],
  [/\bsureclerinde\b/g, 'süreçlerinde'],
  [/\bsurecleri\b/g, 'süreçleri'],
  [/\bhizlandirir\b/g, 'hızlandırır'],
  [/\bhizlandirabilirsiniz\b/g, 'hızlandırabilirsiniz'],
  [/\bhizli\b/g, 'hızlı'],
  [/\bdogru\b/g, 'doğru'],
  [/\bolcerek\b/g, 'ölçerek'],
  [/\bolcer\b/g, 'ölçer'],
  [/\bolcum\b/g, 'ölçüm'],
  [/\burettigi\b/g, 'ürettiği'],
  [/\buretecegi\b/g, 'üreteceği'],
  [/\bgorunur\b/g, 'görünür'],
  [/\bgosterir\b/g, 'gösterir'],
  [/\bgore\b/g, 'göre'],
  [/\byuksek\b/g, 'yüksek'],
  [/\bdusuk\b/g, 'düşük'],
  [/\bogrenin\b/g, 'öğrenin'],
  [/\bongorun\b/g, 'öngörün'],
  [/\bonerilen\b/g, 'önerilen'],
  [/\bolusacak\b/g, 'oluşacak'],
  [/\bolusan\b/g, 'oluşan'],
  [/\bdonusum\b/g, 'dönüşüm'],
  [/\bdonusme\b/g, 'dönüşme'],
  [/\bdonusu\b/g, 'dönüşü'],
  [/\bdonusur\b/g, 'dönüşür'],
  [/\bdagilimini\b/g, 'dağılımını'],
  [/\bdayali\b/g, 'dayalı'],
  [/\bbutce\b/g, 'bütçe'],
  [/\bkalici baglanti\b/g, 'kalıcı bağlantı'],
  [/\bcikar\b/g, 'çıkar'],
  [/\bcikarma\b/g, 'çıkarma'],
  [/\bcikabilir\b/g, 'çıkabilir'],
  [/\bmusteri\b/g, 'müşteri'],
  [/\bomur\b/g, 'ömür'],
  [/\bomru\b/g, 'ömrü'],
  [/\bIcerik\b/g, 'İçerik'],
  [/\bicerik\b/g, 'içerik'],
];

function humanize(text: string) {
  return textReplacements.reduce((acc, [pattern, replacement]) => acc.replace(pattern, replacement), text);
}

function sentenceCase(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function trimDot(text: string) {
  return text.replace(/\.\s*$/, '');
}

export default function CalculatorSeoSection({ slug }: CalculatorSeoSectionProps) {
  const entry = calculatorSeoEntries[slug];
  const title = humanize(entry.title);
  const keyword = humanize(entry.keyword);
  const summary = humanize(entry.summary);
  const audience = humanize(entry.audience);
  const inputs = humanize(entry.inputs);
  const outcome = humanize(entry.outcome);
  const decision = humanize(entry.decision);
  const relatedTerms = entry.relatedTerms.map((term) => humanize(term));
  const simpleOutcome = sentenceCase(outcome);
  const shortSummary = trimDot(summary);
  const headingTitle = trimDot(title);

  return (
    <section className="bg-background-3 pb-[100px] dark:bg-background-7">
      <div className="main-container">
        <div className="space-y-6">
          <div className="rounded-[36px] border border-white/60 bg-gradient-to-br from-white/75 to-white/35 p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] backdrop-blur-2xl dark:border-white/10 dark:from-background-6/75 dark:to-background-6/35 dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] md:p-10">
            <h2 className="mb-4 text-heading-4 font-bold text-secondary dark:text-white md:text-heading-3">
              {headingTitle} ne işe yarar?
            </h2>
            <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              {title}, hızlıca hesap yapmanızı sağlar. Ama asıl faydası, çıkan sonucu doğru yorumlamanıza yardım
              etmesidir. Çünkü ekrandaki sayı tek başına yeterli değildir: hangi veriye dayandığını, neyi değiştirdiğini
              ve bir sonraki adımda neye bakmanız gerektiğini bilmek gerekir.
            </p>
            <p className="mt-4 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              Bu araç özellikle {audience} için pratiktir. Hızlı karar gereken anlarda, uzun hesaplarla vakit kaybetmeden
              net bir tablo görmenizi amaçlar.
            </p>
            <p className="mt-4 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              Aracın sağlıklı çalışması için en önemli nokta veriyi doğru girmektir. Çünkü bu hesap {inputs} ile yapılır
              ve sonuçta {outcome} ortaya çıkar. Bilgi doğruysa sonuç da anlamlı olur.
            </p>
            <p className="mt-4 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              Kısaca: {shortSummary}. Buradaki hedef yalnızca rakam üretmek değil, doğru kararı daha kolay vermenizi
              sağlamaktır.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-[32px] border border-white/60 bg-gradient-to-br from-white/70 to-white/30 p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] backdrop-blur-2xl dark:border-white/10 dark:from-background-6/70 dark:to-background-6/30 dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
              <h2 className="mb-4 text-heading-5 font-bold text-secondary dark:text-white md:text-heading-4">
                {headingTitle} kullanırken hangi veriler önemli?
              </h2>
              <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                Sonuç beklediğiniz gibi çıkmadığında sorun çoğu zaman araçta değil, girilen bilgidedir. Eski veri, eksik
                tutar, unutulan maliyet veya yanlış oran sonucu anında değiştirir. Bu yüzden önce verinin kaynağını ve
                güncelliğini kontrol edin.
              </p>
              <h3 className="mt-6 mb-3 text-2xl font-bold text-secondary dark:text-white">
                Önce bunlara bak
              </h3>
              <ul className="space-y-3 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                <li>Veri güncel mi diye kontrol edin.</li>
                <li>Aynı döneme ait sayıları birlikte kullanın.</li>
                <li>Ek gider veya ek katkı varsa atlamayın.</li>
                <li>Oranı tahminle değil, gerçek bilgiyle yazın.</li>
                <li>Sonucu önceki dönemle karşılaştırın.</li>
              </ul>
              <p className="mt-5 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                Küçük farklar büyük sonuç doğurabilir. Bir tutarı eksik yazmak tabloyu olduğundan iyi gösterebilir; bir
                oranı fazla girmek ise gereksiz endişe yaratabilir. Kısa bir kontrol çoğu zaman yeterlidir.
              </p>
            </article>

            <article className="rounded-[32px] border border-white/60 bg-gradient-to-br from-white/70 to-white/30 p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] backdrop-blur-2xl dark:border-white/10 dark:from-background-6/70 dark:to-background-6/30 dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
              <h2 className="mb-4 text-heading-5 font-bold text-secondary dark:text-white md:text-heading-4">
                {headingTitle} sonucu nasıl okunur?
              </h2>
              <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                Sonuç ekranda göründüğünde hemen iyi ya da kötü demek doğru olmaz. Bazı hesaplarda büyük sayı güçlüdür,
                bazılarında ise küçük sayı daha sağlıklıdır. Önemli olan, çıkan sonucun size ne anlattığını bilmektir.
                Bu araç sadece hesap yapmaz; sonucu yorumlamak için de net bir başlangıç noktası verir.
              </p>
              <div className="mt-6 overflow-hidden rounded-[24px] border border-secondary/10 dark:border-white/10">
                <table className="w-full text-left text-sm md:text-base">
                  <thead className="bg-white/60 dark:bg-white/5">
                    <tr>
                      <th className="px-4 py-4 font-bold text-secondary dark:text-white">Bakılacak alan</th>
                      <th className="px-4 py-4 font-bold text-secondary dark:text-white">Ne anlatır?</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white/35 dark:bg-black/10">
                    <tr className="border-t border-secondary/10 dark:border-white/10">
                      <td className="px-4 py-4 text-secondary/80 dark:text-white/75">{relatedTerms[0]}</td>
                      <td className="px-4 py-4 text-secondary/80 dark:text-white/75">Sonucun hangi temel parçadan beslendiğini gösterir.</td>
                    </tr>
                    <tr className="border-t border-secondary/10 dark:border-white/10">
                      <td className="px-4 py-4 text-secondary/80 dark:text-white/75">{relatedTerms[1]}</td>
                      <td className="px-4 py-4 text-secondary/80 dark:text-white/75">Rakamın güçlü mü zayıf mı olduğunu anlamayı kolaylaştırır.</td>
                    </tr>
                    <tr className="border-t border-secondary/10 dark:border-white/10">
                      <td className="px-4 py-4 text-secondary/80 dark:text-white/75">{relatedTerms[2]}</td>
                      <td className="px-4 py-4 text-secondary/80 dark:text-white/75">Bir sonraki adımda nereyi düzeltmen gerektiğini gösterir.</td>
                    </tr>
                    <tr className="border-t border-secondary/10 dark:border-white/10">
                      <td className="px-4 py-4 text-secondary/80 dark:text-white/75">Asıl sonuç</td>
                      <td className="px-4 py-4 text-secondary/80 dark:text-white/75">{simpleOutcome} olarak görünür ve kararı doğrudan etkiler.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-5 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                Bu sonucu tek bir güne bakarak okumak yerine belli aralıklarla tekrar etmek daha faydalıdır. Böylece
                sadece o anı değil, yönü de görürsünüz. Artıyor mu, düşüyor mu, aynı yerde mi kalıyor? Gerçek yorum
                tam burada başlar. Çünkü bir sayı, zaman içindeki hareketiyle daha anlamlı hale gelir.
              </p>
            </article>
          </div>

          <div className="rounded-[32px] border border-white/60 bg-gradient-to-br from-white/70 to-white/30 p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] backdrop-blur-2xl dark:border-white/10 dark:from-background-6/70 dark:to-background-6/30 dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] md:p-10">
            <h2 className="mb-4 text-heading-5 font-bold text-secondary dark:text-white md:text-heading-4">
              {headingTitle} hangi yanlışları önler?
            </h2>
            <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              İnsanların yaptığı en büyük hata, hesabı kafadan tahmin etmektir. Tahmin bazen hız kazandırır ama çoğu
              zaman gereksiz hata üretir. Bu araç burada küçük bir kontrol noktası gibi çalışır. Sizi durdurur, yeniden
              kontrol ettirir ve daha gerçekçi düşünmeye yönlendirir. Özellikle para, kârlılık, teklif, reklam ya da performans
              gibi alanlarda bu çok önemlidir.
            </p>
            <p className="mt-4 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              Bir başka hata da yalnızca tek sonuca bakmaktır. Oysa bu sayı çoğu zaman {relatedTerms[0]},
              {relatedTerms[1]} ve {relatedTerms[2]} gibi başlıklarla birlikte daha doğru okunur. Yani bu araç sadece
              sonuç vermez, düşünme düzeni de kazandırır. Böylece gereksiz rahatlama ya da gereksiz panik azalır.
            </p>
            <h3 className="mt-6 mb-3 text-2xl font-bold text-secondary dark:text-white">
              En sık görülen hatalar
            </h3>
            <ul className="space-y-3 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              <li>Eski veriyle yeni karar vermek</li>
              <li>Ek maliyet ya da ek katkıyı hesaba katmamak</li>
              <li>Tek sonuca bakıp büyük karar almak</li>
              <li>Bir kez iyi çıkan sonucu hep iyi sanmak</li>
              <li>Hesabı düzenli tekrar etmemek</li>
            </ul>
            <p className="mt-5 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              Eğer bir ekip içinde çalışıyorsan bu araç daha da değerli hale gelir. Çünkü herkes aynı hesaba baktığında
              ortak dil kurmak kolaylaşır. “Bence” ile başlayan cümleler azalır, “hesap bunu gösteriyor” ile başlayan
              cümleler artar. Bu da daha kısa toplantı, daha net karar ve daha az kafa karışıklığı demektir.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-[32px] border border-white/60 bg-gradient-to-br from-white/70 to-white/30 p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] backdrop-blur-2xl dark:border-white/10 dark:from-background-6/70 dark:to-background-6/30 dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
              <h2 className="mb-4 text-heading-5 font-bold text-secondary dark:text-white md:text-heading-4">
                {headingTitle} günlük işlerde nerede kullanılır?
              </h2>
              <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                Bu araç yalnızca uzmanların kullanacağı bir alan değildir. Küçük işletmelerde, e-ticaret işlerinde,
                teklif hazırlarken, kampanya yönetirken ya da fiyat belirlerken de çok işe yarar. Çünkü herkesin ortak
                ihtiyacı aynıdır: karışık tabloyu sade görmek. Burada amaç tam olarak budur.
              </p>
              <h3 className="mt-6 mb-3 text-2xl font-bold text-secondary dark:text-white">
                Bu araç genelde şu anlarda işe yarar
              </h3>
              <ul className="space-y-3 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                <li>Yeni bir plan kurarken</li>
                <li>Eski sonucu tekrar kontrol ederken</li>
                <li>Bir kararın güvenli olup olmadığını ölçerken</li>
                <li>Takım içinde aynı veriye bakmak isterken</li>
                <li>Hızlı ama temiz bir karşılaştırma yaparken</li>
              </ul>
              <p className="mt-5 text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                Eğer bu hesap size fayda sağlıyorsa benzer araçları da bir arada görmek için{' '}
                <Link href="/hesaplama-araclari" className="font-semibold text-cyan-600 underline underline-offset-4 dark:text-cyan-400">
                  hesaplama araçları
                </Link>{' '}
                sayfasına da bakabilirsiniz. Böylece yalnızca tek bir sonuca değil, birbirini tamamlayan farklı verilere de
                aynı anda ulaşabilirsiniz.
              </p>
            </article>

            <article className="rounded-[32px] border border-white/60 bg-gradient-to-br from-white/70 to-white/30 p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] backdrop-blur-2xl dark:border-white/10 dark:from-background-6/70 dark:to-background-6/30 dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)]">
              <h2 className="mb-4 text-heading-5 font-bold text-secondary dark:text-white md:text-heading-4">
                {headingTitle} ile daha doğru düşünmek için küçük ipuçları
              </h2>
              <h3 className="mb-3 text-2xl font-bold text-secondary dark:text-white">
                Tek sefer değil, düzenli bak
              </h3>
              <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                Bir kez bakmak fikir verir. Düzenli bakmak ise yön gösterir. Aradaki fark büyüktür. Çünkü bugün iyi
                görünen bir değer başka bir gün zayıflayabilir. Düzenli takip ettiğinde tablo daha gerçek görünür.
              </p>
              <h3 className="mt-6 mb-3 text-2xl font-bold text-secondary dark:text-white">
                Sonucu başka verilerle konuştur
              </h3>
              <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                Sonucu {relatedTerms[0]}, {relatedTerms[1]} ve {relatedTerms[2]} gibi kavramlarla birlikte düşünmek
                daha iyi karar vermeni sağlar. Çünkü tek sayıya bakmak yerine tabloyu bir bütün olarak görmek her zaman
                daha güvenlidir.
              </p>
              <h3 className="mt-6 mb-3 text-2xl font-bold text-secondary dark:text-white">
                Küçük farkları küçümseme
              </h3>
              <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
                Küçük farklar bazen büyük sonuçların başlangıcıdır. Bu araç o küçük değişimleri daha erken fark etmeni
                sağlar. Erken görülen hata, geç görülen büyük sorundan her zaman daha kolay çözülür.
              </p>
            </article>
          </div>

          <div className="rounded-[32px] border border-white/60 bg-gradient-to-br from-white/70 to-white/30 p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,0.8)] backdrop-blur-2xl dark:border-white/10 dark:from-background-6/70 dark:to-background-6/30 dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] md:p-10">
            <h2 className="mb-4 text-heading-5 font-bold text-secondary dark:text-white md:text-heading-4">
              Sık sorulan sorular
            </h2>
            <h3 className="mb-3 text-2xl font-bold text-secondary dark:text-white">
              {headingTitle} neden tek başına yeterli olmayabilir?
            </h3>
            <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              Çünkü her sayı bir bağlam içinde anlam kazanır. Araç size güçlü bir temel verir ama sonucu okurken dönem,
              hedef, maliyet yapısı ve diğer göstergeler de önemlidir.
            </p>
            <h3 className="mt-6 mb-3 text-2xl font-bold text-secondary dark:text-white">
              {headingTitle} ne kadar sık kullanılmalı?
            </h3>
            <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              İşin akışına göre değişir. Ama düzenli kontrol daha sağlıklıdır. Haftalık, kampanya bazlı ya da ürün
              bazlı tekrar yapmak tabloyu daha net görmenizi sağlar.
            </p>
            <h3 className="mt-6 mb-3 text-2xl font-bold text-secondary dark:text-white">
              {headingTitle} yeni başlayanlar için zor mu?
            </h3>
            <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              Hayır. Doğru veriyi girdiğinde araç sonucu sade şekilde verir. Zor olan hesap değil, sonucu hiç
              yorumlamamaktır. Birkaç tekrar sonra bu sayfanın dili çok daha rahat oturur.
            </p>
            <h3 className="mt-6 mb-3 text-2xl font-bold text-secondary dark:text-white">
              {headingTitle} hangi kararları kolaylaştırır?
            </h3>
            <p className="text-[17px] leading-8 text-secondary/80 dark:text-white/75">
              {decision}. Bu yüzden bu araç yalnızca teknik bir yardımcı değil, aynı zamanda günlük karar sürecinin
              pratik bir parçasıdır.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
