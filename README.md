## Spend Bill Gates' Money

Bu proje, Bill Gates'in servetini harcama konsepti üzerine kurulu, etkileşimli ve eğlenceli bir ön yüz uygulamasıdır. Kullanıcıların hayali olarak ürünleri satın alıp satabildiği ve bakiyedeki değişimi anlık olarak takip edebildiği basit bir React uygulamasıdır.

## Canlı Demoya Ulaşmak İçin

📌 https://charming-beijinho-8e4f40.netlify.app/ 📌

## 🚀 Genel Bakış ve Özellikler

Uygulama, temel React Hook'ları (`useState`) kullanarak state yönetimini gerçekleştirir ve aşağıdaki temel işlevleri sunar:

- **Dinamik Bakiye Takibi:** Kullanıcının güncel bakiyesi (**`money` state'i**), harcama yaptıkça anlık olarak güncellenir.
- **Satın Alma/Satış İşlemleri:**
  - Kullanıcı, listedeki ürünleri alıp satabilir.
  - Yetersiz bakiye durumunda **Satın Al** butonu devre dışı kalır.
  - Sepette ürün yoksa **Satış** butonu devre dışı kalır.
- **Anlık Fiş (Receipt):** Satın alınan ürünler listesi (Fiş), sepet boş olduğu sürece gizli kalır ve bir ürün alındığında görünür hale gelir.
- **Modern Tasarım:** Ürün kartları ve butonlar için şık, yeşil vurgulu bir arayüz sunulur.
- **Duyarlı Ürün Listesi:** Ürünler, büyük ekranlarda **üçlü (3 sütunlu) grid** yapısında sergilenir.

## 🛠️ Kullanılan Teknolojiler

- **React:** Uygulamanın temelini oluşturan JavaScript kütüphanesi.
  - `useState` Hook'u ile bakiye ve sepet durumu yönetimi.
- **JavaScript (ES6+):** Temel bileşen mantığı ve satın alma/satış fonksiyonlarının yazımı.
- **CSS:** Temel stil, düzen ve responsive tasarım için (grid, flexbox).

## 📂 Çalışma Mantığı / Dosya Yapısı

Projenin ana bileşenleri ve görevleri şunlardır:

- **`App.jsx`:** Ana bileşendir. Bakiye (`money`) ve sepet içeriği (`items`) state'lerini tutar ve tüm alt bileşenlere (Header, ProductList, Receipt) gerekli bilgileri (**props**) iletir. Aynı zamanda CSS dosyasını içe aktarır.
- **`Header.jsx`:** Güncel bakiye bilgisini en üstte gösterir.
- **`ProductList.jsx`:** Tüm ürünleri içeren diziyi döngüye sokar ve her ürün için bir **`ProductItem`** bileşeni oluşturur.
- **`ProductItem.jsx`:** Bir ürünü temsil eden karttır. Satın alma/satış butonlarını ve adet sayacını içerir. Satın alma/satış mantığı buradadır.
- **`Receipt.jsx`:** Satın alınan tüm ürünlerin listesini ve toplam harcama tutarını gösteren fiş bileşenidir.
- **`products.jsx`:** Ürün listesi verisini (isim, fiyat, görsel) içeren sabit veri dosyasıdır.
- **`App.css`:** Tüm uygulamanın stil kurallarını (renkler, düzen, buton görünümleri, grid) içerir.

## İletişim

Can BOZ - [LinkedIn](https://www.linkedin.com/in/emrecanboz)
