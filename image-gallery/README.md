# Responsive Image Gallery

Modern ve responsive bir fotoğraf galerisi uygulaması. HTML, CSS ve JavaScript kullanılarak geliştirilmiştir.

## 🌟 Özellikler

### Temel Özellikler
- **Responsive Tasarım**: Tüm cihaz boyutlarında mükemmel görünüm
- **Lightbox Görüntüleme**: Resimleri büyük boyutta görüntüleme
- **Navigasyon**: İleri/geri butonları ve klavye kısayolları
- **Hover Efektleri**: Gelişmiş animasyonlar ve geçişler
- **Smooth Transitions**: Akıcı animasyonlar

### Gelişmiş Özellikler
- **Kategori Filtreleme**: Doğa, Mimari, İnsanlar kategorileri
- **Arama Fonksiyonu**: Başlık, açıklama ve kategoride arama
- **Favori Sistemi**: Beğenilen resimleri favorilere ekleme
- **Sıralama**: Başlık ve kategoriye göre sıralama
- **Tam Ekran Modu**: Lightbox'ta tam ekran görüntüleme
- **Klavye Kısayolları**: Hızlı navigasyon için kısayollar

### Teknik Özellikler
- **Lazy Loading**: Performans optimizasyonu
- **Touch/Swipe Desteği**: Mobil cihazlarda kaydırma
- **Local Storage**: Favori tercihleri kaydetme
- **Dark Mode Desteği**: Sistem tercihine göre otomatik tema
- **Accessibility**: Klavye navigasyonu ve screen reader desteği
- **SEO Optimized**: Arama motorları için optimize edilmiş

## 🚀 Kurulum

1. Projeyi bilgisayarınıza indirin
2. Bir web sunucusu kullanarak çalıştırın (örn: Live Server)
3. `index.html` dosyasını tarayıcınızda açın

```bash
# Basit HTTP sunucusu başlatma (Python 3)
python -m http.server 8000

# Veya Node.js ile
npx serve .
```

## 📁 Proje Yapısı

```
image-gallery/
├── index.html          # Ana HTML dosyası
├── css/
│   └── style.css       # Tüm CSS stilleri
├── js/
│   └── script.js       # JavaScript fonksiyonları
├── images/
│   ├── nature/         # Doğa fotoğrafları
│   ├── architecture/   # Mimari fotoğrafları
│   └── people/         # İnsan portreleri
└── README.md           # Bu dosya
```

## 🎮 Kullanım

### Temel Navigasyon
- **Resim Tıklama**: Lightbox'ta büyük görüntüleme
- **İleri/Geri**: Lightbox'ta navigasyon butonları
- **Kapatma**: ESC tuşu veya X butonu

### Filtreleme ve Arama
- **Kategori Filtreleri**: Üst menüden kategori seçimi
- **Arama**: Arama kutusuna kelime yazma
- **Sıralama**: Dropdown menüden sıralama seçimi

### Favori Sistemi
- **Favori Ekleme**: Resim üzerindeki kalp ikonuna tıklama
- **Favorileri Görüntüleme**: "Favoriler" filtresi
- **Otomatik Kaydetme**: Tercihler tarayıcıda saklanır

### Klavye Kısayolları
- **1-4**: Kategori filtreleri (1: Tümü, 2: Doğa, 3: Mimari, 4: İnsanlar)
- **Ctrl/Cmd + F**: Arama kutusuna odaklanma
- **ESC**: Lightbox'ı kapatma
- **←/→**: Lightbox'ta resim değiştirme
- **F**: Tam ekran modu (lightbox'ta)
- **I**: Resim bilgilerini göster/gizle

## 🎨 Özelleştirme

### Renk Teması Değiştirme
`css/style.css` dosyasında CSS değişkenlerini düzenleyin:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #e74c3c;
}
```

### Yeni Resim Ekleme
1. Resmi uygun kategoriye kopyalayın
2. `index.html` dosyasında yeni gallery-item ekleyin:

```html
<div class="gallery-item" data-category="nature" data-title="Resim Başlığı" data-description="Resim açıklaması">
    <img src="images/nature/yeni-resim.jpg" alt="Resim Başlığı" loading="lazy">
    <!-- Overlay içeriği -->
</div>
```

### Yeni Kategori Ekleme
1. Navigasyon menüsüne yeni link ekleyin
2. CSS'te gerekli stilleri tanımlayın
3. JavaScript'te filtre fonksiyonunu güncelleyin

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: 360px - 479px

## 🌐 Tarayıcı Desteği

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ iOS Safari 12+
- ✅ Android Chrome 60+

## 🔧 Geliştirme

### Yeni Özellik Ekleme
1. HTML yapısını güncelleyin
2. CSS stillerini ekleyin
3. JavaScript fonksiyonlarını implement edin
4. Responsive tasarımı test edin

### Performance Optimizasyonu
- Resimleri WebP formatına çevirin
- CSS ve JS dosyalarını minify edin
- CDN kullanarak Font Awesome yükleyin
- Service Worker ekleyerek offline destek sağlayın

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için LICENSE dosyasına bakın.

## 🤝 Katkıda Bulunma

1. Projeyi fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📞 İletişim

Sorularınız için GitHub Issues kullanabilirsiniz.

---

**Not**: Bu proje eğitim amaçlı geliştirilmiştir ve modern web geliştirme tekniklerini göstermektedir.
