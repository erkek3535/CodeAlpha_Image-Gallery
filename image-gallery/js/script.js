// Global değişkenler
let currentImageIndex = 0;
let filteredImages = [];
let allImages = [];
let isLightboxOpen = false;

// DOM yüklendiğinde çalışacak fonksiyonlar
document.addEventListener('DOMContentLoaded', function() {
    initializeGallery();
    setupEventListeners();
    setupLightbox();
    setupFilters();
    setupSearch();
    setupLoadMore();
});

// Galeriyi başlat
function initializeGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    allImages = Array.from(galleryItems);
    filteredImages = [...allImages];
    
    // Başlangıçta tüm resimleri göster
    showImages(filteredImages);
    
    // Lazy loading için intersection observer
    setupLazyLoading();
}

// Event listener'ları ayarla
function setupEventListeners() {
    // Galeri öğelerine tıklama eventi
    document.addEventListener('click', function(e) {
        if (e.target.closest('.view-btn') || e.target.closest('.gallery-item img')) {
            e.preventDefault();
            const galleryItem = e.target.closest('.gallery-item');
            const imageSrc = galleryItem.querySelector('img').src;
            openLightbox(imageSrc);
        }
    });

    // Klavye navigasyonu
    document.addEventListener('keydown', function(e) {
        if (isLightboxOpen) {
            switch(e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    previousImage();
                    break;
                case 'ArrowRight':
                    nextImage();
                    break;
            }
        }
    });

    // Scroll eventi için header efekti
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Lightbox kurulumu
function setupLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    // Kapatma butonları
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Navigasyon butonları
    lightboxPrev.addEventListener('click', previousImage);
    lightboxNext.addEventListener('click', nextImage);

    // Touch/swipe desteği
    setupTouchNavigation();
}

// Touch navigasyonu
function setupTouchNavigation() {
    const lightboxContent = document.querySelector('.lightbox-content');
    let startX = 0;
    let startY = 0;

    lightboxContent.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });

    lightboxContent.addEventListener('touchend', function(e) {
        if (!startX || !startY) return;

        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        
        const diffX = startX - endX;
        const diffY = startY - endY;

        // Yatay kaydırma daha büyükse
        if (Math.abs(diffX) > Math.abs(diffY)) {
            if (Math.abs(diffX) > 50) { // Minimum kaydırma mesafesi
                if (diffX > 0) {
                    nextImage(); // Sola kaydır = sonraki resim
                } else {
                    previousImage(); // Sağa kaydır = önceki resim
                }
            }
        }

        startX = 0;
        startY = 0;
    });
}

// Lightbox'ı aç
function openLightbox(imageSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    // Mevcut görünür resimler arasından index bul
    const visibleImages = filteredImages.filter(item => !item.classList.contains('hidden'));
    currentImageIndex = visibleImages.findIndex(item => {
        const img = item.querySelector('img');
        return img.src === imageSrc;
    });

    if (currentImageIndex === -1) currentImageIndex = 0;

    updateLightboxContent(visibleImages[currentImageIndex]);
    lightbox.classList.add('active');
    isLightboxOpen = true;
    document.body.style.overflow = 'hidden';

    // Animasyon için küçük gecikme
    setTimeout(() => {
        lightboxImage.style.opacity = '1';
    }, 100);
}

// Lightbox'ı kapat
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    lightboxImage.style.opacity = '0';
    
    setTimeout(() => {
        lightbox.classList.remove('active');
        isLightboxOpen = false;
        document.body.style.overflow = 'auto';
    }, 200);
}

// Lightbox içeriğini güncelle
function updateLightboxContent(galleryItem) {
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDescription = document.getElementById('lightboxDescription');
    const lightboxCounter = document.getElementById('lightboxCounter');

    const img = galleryItem.querySelector('img');
    const title = galleryItem.dataset.title;
    const description = galleryItem.dataset.description;

    // Loading animasyonu
    lightboxImage.style.opacity = '0';
    
    // Resim yüklendikten sonra göster
    const newImage = new Image();
    newImage.onload = function() {
        lightboxImage.src = this.src;
        lightboxImage.alt = title;
        lightboxTitle.textContent = title;
        lightboxDescription.textContent = description;
        
        const visibleImages = filteredImages.filter(item => !item.classList.contains('hidden'));
        lightboxCounter.textContent = `${currentImageIndex + 1} / ${visibleImages.length}`;
        
        setTimeout(() => {
            lightboxImage.style.opacity = '1';
        }, 100);
    };
    newImage.src = img.src;
}

// Önceki resim
function previousImage() {
    const visibleImages = filteredImages.filter(item => !item.classList.contains('hidden'));
    currentImageIndex = currentImageIndex > 0 ? currentImageIndex - 1 : visibleImages.length - 1;
    updateLightboxContent(visibleImages[currentImageIndex]);
}

// Sonraki resim
function nextImage() {
    const visibleImages = filteredImages.filter(item => !item.classList.contains('hidden'));
    currentImageIndex = currentImageIndex < visibleImages.length - 1 ? currentImageIndex + 1 : 0;
    updateLightboxContent(visibleImages[currentImageIndex]);
}

// Filtreleri ayarla
function setupFilters() {
    const filterLinks = document.querySelectorAll('.nav-link');
    
    filterLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Aktif sınıfı güncelle
            filterLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            filterImages(filter);
        });
    });
}

// Resimleri filtrele
function filterImages(category) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Fade out animasyonu
    galleryItems.forEach(item => {
        item.classList.add('fade-out');
    });
    
    setTimeout(() => {
        if (category === 'all') {
            filteredImages = [...allImages];
        } else {
            filteredImages = allImages.filter(item => 
                item.dataset.category === category
            );
        }
        
        showImages(filteredImages);
        
        // Fade in animasyonu
        setTimeout(() => {
            const visibleItems = document.querySelectorAll('.gallery-item:not(.hidden)');
            visibleItems.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.remove('fade-out');
                    item.classList.add('fade-in');
                }, index * 100);
            });
        }, 50);
    }, 300);
}

// Resimleri göster/gizle
function showImages(imagesToShow) {
    allImages.forEach(item => {
        if (imagesToShow.includes(item)) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

// Arama fonksiyonu
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = this.value.toLowerCase().trim();
            searchImages(searchTerm);
        }, 300);
    });
}

// Resimlerde arama yap
function searchImages(searchTerm) {
    if (searchTerm === '') {
        // Arama boşsa, mevcut filtreyi uygula
        const activeFilter = document.querySelector('.nav-link.active').dataset.filter;
        filterImages(activeFilter);
        return;
    }
    
    const searchResults = allImages.filter(item => {
        const title = item.dataset.title.toLowerCase();
        const description = item.dataset.description.toLowerCase();
        const category = item.dataset.category.toLowerCase();
        
        return title.includes(searchTerm) || 
               description.includes(searchTerm) || 
               category.includes(searchTerm);
    });
    
    // Arama sonuçlarını göster
    filteredImages = searchResults;
    showImages(filteredImages);
    
    // Animasyon efekti
    const visibleItems = document.querySelectorAll('.gallery-item:not(.hidden)');
    visibleItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('fade-in');
    });
}

// Daha fazla yükle butonu
function setupLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    loadMoreBtn.addEventListener('click', function() {
        // Simüle edilmiş yükleme
        const originalText = this.innerHTML;
        this.innerHTML = '<div class="loading"></div> Yükleniyor...';
        this.disabled = true;
        
        setTimeout(() => {
            // Yeni resimler eklenebilir (şimdilik mevcut resimleri tekrar göster)
            addMoreImages();
            this.innerHTML = originalText;
            this.disabled = false;
        }, 1500);
    });
}

// Daha fazla resim ekle (demo amaçlı)
function addMoreImages() {
    const gallery = document.getElementById('galleryGrid');
    const existingImages = gallery.querySelectorAll('.gallery-item');
    
    // Mevcut resimlerin kopyalarını oluştur (demo için)
    const imagesToAdd = Math.min(3, existingImages.length);
    
    for (let i = 0; i < imagesToAdd; i++) {
        const originalItem = existingImages[i].cloneNode(true);
        
        // Yeni ID ve animasyon gecikmesi
        originalItem.style.animationDelay = `${i * 0.2}s`;
        originalItem.classList.add('fade-in');
        
        gallery.appendChild(originalItem);
        allImages.push(originalItem);
    }
    
    // Event listener'ları yeniden ayarla
    setupImageClickEvents();
}

// Resim tıklama eventlerini ayarla
function setupImageClickEvents() {
    const newImages = document.querySelectorAll('.gallery-item:not([data-events-added])');
    
    newImages.forEach(item => {
        item.setAttribute('data-events-added', 'true');
        
        const viewBtn = item.querySelector('.view-btn');
        const img = item.querySelector('img');
        
        if (viewBtn) {
            viewBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const imageSrc = item.querySelector('img').src;
                openLightbox(imageSrc);
            });
        }
        
        if (img) {
            img.addEventListener('click', function(e) {
                e.preventDefault();
                openLightbox(this.src);
            });
        }
    });
}

// Lazy loading kurulumu
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // Trigger loading
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Smooth scroll fonksiyonu
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Resize eventi için responsive ayarlamalar
window.addEventListener('resize', function() {
    // Lightbox açıksa yeniden boyutlandır
    if (isLightboxOpen) {
        const lightboxImage = document.getElementById('lightboxImage');
        // Resim boyutlarını yeniden hesapla
        setTimeout(() => {
            lightboxImage.style.maxWidth = '90vw';
            lightboxImage.style.maxHeight = '90vh';
        }, 100);
    }
});

// Performance optimizasyonu için debounce fonksiyonu
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Scroll performansı için throttle
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Sayfa yüklenme performansı
window.addEventListener('load', function() {
    // Tüm resimler yüklendikten sonra animasyonları başlat
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Error handling için resim yükleme hatalarını yakala
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.log('Resim yükleme hatası:', e.target.src);
        // Placeholder resim göster veya hata mesajı
        e.target.style.background = '#f0f0f0';
        e.target.style.display = 'flex';
        e.target.style.alignItems = 'center';
        e.target.style.justifyContent = 'center';
        e.target.innerHTML = '<i class="fas fa-image" style="font-size: 2rem; color: #ccc;"></i>';
    }
}, true);


// Gelişmiş Filtre ve Kategori Özellikleri

// Kategori sayaçları
function updateCategoryCounters() {
    const filterLinks = document.querySelectorAll('.nav-link');
    
    filterLinks.forEach(link => {
        const filter = link.dataset.filter;
        let count = 0;
        
        if (filter === 'all') {
            count = allImages.length;
        } else {
            count = allImages.filter(item => item.dataset.category === filter).length;
        }
        
        // Sayaç badge'i ekle
        let badge = link.querySelector('.category-badge');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'category-badge';
            link.appendChild(badge);
        }
        badge.textContent = count;
    });
}

// Gelişmiş arama fonksiyonu
function advancedSearch(searchTerm) {
    if (searchTerm === '') {
        const activeFilter = document.querySelector('.nav-link.active').dataset.filter;
        filterImages(activeFilter);
        return;
    }
    
    const searchWords = searchTerm.toLowerCase().split(' ').filter(word => word.length > 0);
    
    const searchResults = allImages.filter(item => {
        const title = item.dataset.title.toLowerCase();
        const description = item.dataset.description.toLowerCase();
        const category = item.dataset.category.toLowerCase();
        const searchText = `${title} ${description} ${category}`;
        
        // Tüm arama kelimelerinin bulunması gerekiyor
        return searchWords.every(word => searchText.includes(word));
    });
    
    filteredImages = searchResults;
    showImagesWithAnimation(filteredImages);
    
    // Arama sonucu mesajı
    showSearchResults(searchResults.length, searchTerm);
}

// Arama sonuçları mesajı
function showSearchResults(count, searchTerm) {
    let resultMessage = document.getElementById('searchResultMessage');
    
    if (!resultMessage) {
        resultMessage = document.createElement('div');
        resultMessage.id = 'searchResultMessage';
        resultMessage.className = 'search-result-message';
        
        const searchContainer = document.querySelector('.search-container');
        searchContainer.appendChild(resultMessage);
    }
    
    if (count === 0) {
        resultMessage.innerHTML = `
            <i class="fas fa-search"></i>
            "<strong>${searchTerm}</strong>" için sonuç bulunamadı.
        `;
        resultMessage.className = 'search-result-message no-results';
    } else {
        resultMessage.innerHTML = `
            <i class="fas fa-check-circle"></i>
            "<strong>${searchTerm}</strong>" için <strong>${count}</strong> sonuç bulundu.
        `;
        resultMessage.className = 'search-result-message has-results';
    }
    
    // 3 saniye sonra mesajı gizle
    setTimeout(() => {
        if (resultMessage) {
            resultMessage.style.opacity = '0';
            setTimeout(() => {
                if (resultMessage.parentNode) {
                    resultMessage.parentNode.removeChild(resultMessage);
                }
            }, 300);
        }
    }, 3000);
}

// Animasyonlu resim gösterme
function showImagesWithAnimation(imagesToShow) {
    // Önce tüm resimleri gizle
    allImages.forEach(item => {
        item.classList.add('fade-out');
        item.classList.add('hidden');
    });
    
    setTimeout(() => {
        // Gösterilecek resimleri belirle
        imagesToShow.forEach((item, index) => {
            item.classList.remove('hidden');
            
            setTimeout(() => {
                item.classList.remove('fade-out');
                item.classList.add('fade-in');
            }, index * 100);
        });
    }, 300);
}

// Sıralama fonksiyonları
function setupSorting() {
    // Sıralama dropdown'u oluştur
    const sortContainer = document.createElement('div');
    sortContainer.className = 'sort-container';
    sortContainer.innerHTML = `
        <select id="sortSelect" class="sort-select">
            <option value="default">Varsayılan Sıralama</option>
            <option value="title-asc">Başlık (A-Z)</option>
            <option value="title-desc">Başlık (Z-A)</option>
            <option value="category">Kategoriye Göre</option>
        </select>
        <i class="fas fa-sort sort-icon"></i>
    `;
    
    const searchContainer = document.querySelector('.search-container');
    searchContainer.appendChild(sortContainer);
    
    // Sıralama event listener'ı
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', function() {
        sortImages(this.value);
    });
}

// Resimleri sırala
function sortImages(sortType) {
    let sortedImages = [...filteredImages];
    
    switch(sortType) {
        case 'title-asc':
            sortedImages.sort((a, b) => 
                a.dataset.title.localeCompare(b.dataset.title, 'tr')
            );
            break;
        case 'title-desc':
            sortedImages.sort((a, b) => 
                b.dataset.title.localeCompare(a.dataset.title, 'tr')
            );
            break;
        case 'category':
            sortedImages.sort((a, b) => 
                a.dataset.category.localeCompare(b.dataset.category, 'tr')
            );
            break;
        default:
            // Varsayılan sıralama (DOM sırası)
            sortedImages = filteredImages.sort((a, b) => {
                return Array.from(allImages).indexOf(a) - Array.from(allImages).indexOf(b);
            });
    }
    
    // Sıralanmış resimleri yeniden düzenle
    rearrangeGallery(sortedImages);
}

// Galeriyi yeniden düzenle
function rearrangeGallery(sortedImages) {
    const gallery = document.getElementById('galleryGrid');
    
    // Mevcut resimleri fade out yap
    const visibleItems = gallery.querySelectorAll('.gallery-item:not(.hidden)');
    visibleItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
    });
    
    setTimeout(() => {
        // Sıralanmış resimleri yeniden ekle
        sortedImages.forEach((item, index) => {
            gallery.appendChild(item);
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }, 300);
}

// Favori sistemi
function setupFavorites() {
    // Favori butonlarını ekle
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        const favoriteBtn = document.createElement('button');
        favoriteBtn.className = 'favorite-btn';
        favoriteBtn.innerHTML = '<i class="far fa-heart"></i>';
        favoriteBtn.title = 'Favorilere Ekle';
        
        const overlay = item.querySelector('.overlay-content');
        overlay.appendChild(favoriteBtn);
        
        favoriteBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleFavorite(item, this);
        });
    });
    
    // Favori filtresi ekle
    const navList = document.querySelector('.nav-list');
    const favoriteLink = document.createElement('li');
    favoriteLink.innerHTML = `
        <a href="#" class="nav-link" data-filter="favorites">
            <i class="fas fa-heart"></i> Favoriler
        </a>
    `;
    navList.appendChild(favoriteLink);
    
    // Favori filtre event listener'ı
    favoriteLink.querySelector('.nav-link').addEventListener('click', function(e) {
        e.preventDefault();
        
        // Aktif sınıfı güncelle
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        showFavorites();
    });
}

// Favori toggle
function toggleFavorite(item, button) {
    const isFavorite = item.classList.contains('favorite');
    const icon = button.querySelector('i');
    
    if (isFavorite) {
        item.classList.remove('favorite');
        icon.className = 'far fa-heart';
        button.title = 'Favorilere Ekle';
        
        // Animasyon
        button.style.transform = 'scale(0.8)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 200);
    } else {
        item.classList.add('favorite');
        icon.className = 'fas fa-heart';
        button.title = 'Favorilerden Çıkar';
        
        // Animasyon
        button.style.transform = 'scale(1.2)';
        button.style.color = '#e74c3c';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Local storage'a kaydet
    saveFavorites();
}

// Favorileri göster
function showFavorites() {
    const favoriteItems = allImages.filter(item => item.classList.contains('favorite'));
    filteredImages = favoriteItems;
    showImagesWithAnimation(filteredImages);
    
    if (favoriteItems.length === 0) {
        showNoFavoritesMessage();
    }
}

// Favori yok mesajı
function showNoFavoritesMessage() {
    const gallery = document.getElementById('galleryGrid');
    
    const noFavoritesDiv = document.createElement('div');
    noFavoritesDiv.className = 'no-favorites-message';
    noFavoritesDiv.innerHTML = `
        <div class="empty-state">
            <i class="far fa-heart"></i>
            <h3>Henüz favori resminiz yok</h3>
            <p>Beğendiğiniz resimleri kalp ikonuna tıklayarak favorilerinize ekleyebilirsiniz.</p>
        </div>
    `;
    
    gallery.appendChild(noFavoritesDiv);
    
    setTimeout(() => {
        noFavoritesDiv.style.opacity = '1';
    }, 100);
}

// Favorileri kaydet
function saveFavorites() {
    const favorites = [];
    allImages.forEach((item, index) => {
        if (item.classList.contains('favorite')) {
            favorites.push(index);
        }
    });
    localStorage.setItem('galleryFavorites', JSON.stringify(favorites));
}

// Favorileri yükle
function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('galleryFavorites') || '[]');
    favorites.forEach(index => {
        if (allImages[index]) {
            allImages[index].classList.add('favorite');
            const favoriteBtn = allImages[index].querySelector('.favorite-btn');
            if (favoriteBtn) {
                const icon = favoriteBtn.querySelector('i');
                icon.className = 'fas fa-heart';
                favoriteBtn.title = 'Favorilerden Çıkar';
                favoriteBtn.style.color = '#e74c3c';
            }
        }
    });
}

// Tam ekran modu
function setupFullscreenMode() {
    const fullscreenBtn = document.createElement('button');
    fullscreenBtn.className = 'fullscreen-btn';
    fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
    fullscreenBtn.title = 'Tam Ekran';
    
    const lightboxContent = document.querySelector('.lightbox-content');
    lightboxContent.appendChild(fullscreenBtn);
    
    fullscreenBtn.addEventListener('click', function() {
        toggleFullscreen();
    });
    
    // Tam ekran değişikliklerini dinle
    document.addEventListener('fullscreenchange', function() {
        const icon = fullscreenBtn.querySelector('i');
        if (document.fullscreenElement) {
            icon.className = 'fas fa-compress';
            fullscreenBtn.title = 'Tam Ekrandan Çık';
        } else {
            icon.className = 'fas fa-expand';
            fullscreenBtn.title = 'Tam Ekran';
        }
    });
}

// Tam ekran toggle
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

// Gelişmiş klavye kısayolları
function setupAdvancedKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Sadece lightbox açık değilken çalışsın
        if (!isLightboxOpen) {
            switch(e.key) {
                case '1':
                    filterImages('all');
                    updateActiveFilter('all');
                    break;
                case '2':
                    filterImages('nature');
                    updateActiveFilter('nature');
                    break;
                case '3':
                    filterImages('architecture');
                    updateActiveFilter('architecture');
                    break;
                case '4':
                    filterImages('people');
                    updateActiveFilter('people');
                    break;
                case 'f':
                case 'F':
                    if (e.ctrlKey || e.metaKey) {
                        e.preventDefault();
                        document.getElementById('searchInput').focus();
                    }
                    break;
            }
        } else {
            // Lightbox açıkken ek kısayollar
            switch(e.key) {
                case 'f':
                case 'F':
                    if (!e.ctrlKey && !e.metaKey) {
                        toggleFullscreen();
                    }
                    break;
                case 'i':
                case 'I':
                    toggleImageInfo();
                    break;
            }
        }
    });
}

// Aktif filtreyi güncelle
function updateActiveFilter(filter) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.filter === filter) {
            link.classList.add('active');
        }
    });
}

// Resim bilgilerini toggle
function toggleImageInfo() {
    const lightboxInfo = document.querySelector('.lightbox-info');
    if (lightboxInfo.style.display === 'none') {
        lightboxInfo.style.display = 'block';
        lightboxInfo.style.opacity = '0';
        setTimeout(() => {
            lightboxInfo.style.opacity = '1';
        }, 10);
    } else {
        lightboxInfo.style.opacity = '0';
        setTimeout(() => {
            lightboxInfo.style.display = 'none';
        }, 300);
    }
}

// Gelişmiş özellikler için init fonksiyonu
function initAdvancedFeatures() {
    updateCategoryCounters();
    setupSorting();
    setupFavorites();
    setupFullscreenMode();
    setupAdvancedKeyboardShortcuts();
    loadFavorites();
    
    // Arama fonksiyonunu güncelle
    const searchInput = document.getElementById('searchInput');
    searchInput.removeEventListener('input', searchImages);
    
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = this.value.toLowerCase().trim();
            advancedSearch(searchTerm);
        }, 300);
    });
}

// Ana init fonksiyonunu güncelle
document.addEventListener('DOMContentLoaded', function() {
    initializeGallery();
    setupEventListeners();
    setupLightbox();
    setupFilters();
    setupSearch();
    setupLoadMore();
    
    // Gelişmiş özellikleri başlat
    setTimeout(() => {
        initAdvancedFeatures();
    }, 500);
});
