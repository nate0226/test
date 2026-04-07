/* ========================================
   如意楼 Ruyi Lou - 官方网站脚本
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // ==============================
    // 1. Language Switching
    // ==============================
    const langSwitch = document.getElementById('lang-switch');
    const currentLangSpan = langSwitch.querySelector('.current-lang');
    let currentLang = 'zh'; // Default to Chinese
    
    function setLanguage(lang) {
        currentLang = lang;
        document.body.classList.remove('lang-zh', 'lang-en');
        document.body.classList.add('lang-' + lang);
        currentLangSpan.textContent = lang.toUpperCase();
        
        // Update data-en and data-zh attributes
        document.querySelectorAll('[data-en][data-zh]').forEach(el => {
            const text = el.getAttribute('data-' + lang);
            if (text) {
                el.textContent = text;
            }
        });
        
        // Update placeholders
        document.querySelectorAll('[data-en-placeholder][data-zh-placeholder]').forEach(el => {
            const placeholder = el.getAttribute('data-' + lang + '-placeholder');
            if (placeholder) {
                el.placeholder = placeholder;
            }
        });
        
        // Save preference
        localStorage.setItem('ruyilou-lang', lang);
    }
    
    // Check saved language preference
    const savedLang = localStorage.getItem('ruyilou-lang');
    if (savedLang) {
        setLanguage(savedLang);
    } else {
        setLanguage('zh');
    }
    
    langSwitch.addEventListener('click', function() {
        const newLang = currentLang === 'zh' ? 'en' : 'zh';
        setLanguage(newLang);
    });
    
    // ==============================
    // 2. Navigation
    // ==============================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    // Scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navMenu.querySelectorAll('a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    
    // ==============================
    // 3. Hero Slider
    // ==============================
    const sliderWrapper = document.getElementById('slider-wrapper');
    const slides = sliderWrapper.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const sliderDots = document.getElementById('slider-dots');
    let currentSlide = 0;
    let slideInterval;
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        sliderDots.appendChild(dot);
    });
    
    const dots = sliderDots.querySelectorAll('.dot');
    
    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    function nextSlide() {
        goToSlide((currentSlide + 1) % slides.length);
    }
    
    function prevSlide() {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
    }
    
    // Auto play
    function startSlideshow() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    function stopSlideshow() {
        clearInterval(slideInterval);
    }
    
    prevBtn.addEventListener('click', function() {
        prevSlide();
        stopSlideshow();
        startSlideshow();
    });
    
    nextBtn.addEventListener('click', function() {
        nextSlide();
        stopSlideshow();
        startSlideshow();
    });
    
    // Pause on hover
    sliderWrapper.addEventListener('mouseenter', stopSlideshow);
    sliderWrapper.addEventListener('mouseleave', startSlideshow);
    
    startSlideshow();
    
    // ==============================
    // 4. Menu Search
    // ==============================
    const menuSearchInput = document.getElementById('menuSearchInput');
    const searchClear = document.getElementById('searchClear');
    const searchResultsInfo = document.getElementById('searchResultsInfo');
    const allMenuItems = document.querySelectorAll('.menu-item');
    const menuTabsNav = document.querySelector('.menu-tabs-nav');
    const menuContent = document.querySelector('.menu-content');

    // Create search results container
    const searchResultsContainer = document.createElement('div');
    searchResultsContainer.className = 'search-results-container';
    searchResultsContainer.style.display = 'none';
    menuContent.parentNode.insertBefore(searchResultsContainer, menuContent.nextSibling);

    if (menuSearchInput) {
        // Set initial placeholder
        menuSearchInput.placeholder = currentLang === 'zh' ? '搜索菜品（中英文均可）...' : 'Search dishes (Chinese or English)...';

        function performSearch(query) {
            query = query.toLowerCase().trim();
            let totalMatches = 0;
            const matchedItems = [];

            // Show/hide clear button
            if (query.length > 0) {
                searchClear.classList.add('visible');
            } else {
                searchClear.classList.remove('visible');
            }

            // Collect all matching items
            allMenuItems.forEach(item => {
                const nameZh = item.querySelector('[data-zh]')?.getAttribute('data-zh') || '';
                const nameEn = item.querySelector('[data-en]')?.getAttribute('data-en') || '';
                const descZh = item.querySelector('p[data-zh]')?.getAttribute('data-zh') || '';
                const descEn = item.querySelector('p[data-en]')?.getAttribute('data-en') || '';

                const match = nameZh.toLowerCase().includes(query) ||
                             nameEn.toLowerCase().includes(query) ||
                             descZh.toLowerCase().includes(query) ||
                             descEn.toLowerCase().includes(query);

                if (match && query !== '') {
                    // Get category info
                    const parentTab = item.closest('.menu-tab-content');
                    const categoryId = parentTab ? parentTab.id : '';
                    const categoryBtn = document.querySelector(`.tab-btn[data-tab="${categoryId}"]`);
                    const categoryNameZh = categoryBtn ? categoryBtn.getAttribute('data-zh') : '';
                    const categoryNameEn = categoryBtn ? categoryBtn.getAttribute('data-en') : '';

                    matchedItems.push({
                        element: item.cloneNode(true),
                        categoryZh: categoryNameZh,
                        categoryEn: categoryNameEn,
                        nameZh: nameZh,
                        nameEn: nameEn
                    });
                    totalMatches++;
                }
            });

            // Update results info
            if (query !== '') {
                if (totalMatches === 0) {
                    searchResultsInfo.textContent = currentLang === 'zh' ? '未找到匹配的菜品' : 'No dishes found';
                } else {
                    searchResultsInfo.textContent = (currentLang === 'zh' ? '找到 ' : 'Found ') + totalMatches + (currentLang === 'zh' ? ' 道菜品' : ' dishes');
                }

                // Hide tabs and original content, show search results
                menuTabsNav.style.display = 'none';
                menuContent.style.display = 'none';
                searchResultsContainer.style.display = 'block';

                // Build search results HTML
                let resultsHTML = '<div class="menu-grid search-results-grid">';
                matchedItems.forEach(item => {
                    const categoryLabel = currentLang === 'zh' ? item.categoryZh : item.categoryEn;
                    resultsHTML += `
                        <div class="menu-item search-result-item">
                            <div class="menu-item-info">
                                <span class="search-category-label">${categoryLabel}</span>
                                ${item.element.innerHTML}
                            </div>
                        </div>
                    `;
                });
                resultsHTML += '</div>';
                searchResultsContainer.innerHTML = resultsHTML;

            } else {
                // Clear search - restore original view
                searchResultsInfo.textContent = '';
                menuTabsNav.style.display = '';
                menuContent.style.display = '';
                searchResultsContainer.style.display = 'none';
                searchResultsContainer.innerHTML = '';
            }
        }

        menuSearchInput.addEventListener('input', function() {
            performSearch(this.value);
        });

        searchClear.addEventListener('click', function() {
            menuSearchInput.value = '';
            performSearch('');
            menuSearchInput.focus();
        });

        // Update placeholder on language switch
        const originalSetLanguage = setLanguage;
        setLanguage = function(lang) {
            originalSetLanguage(lang);
            menuSearchInput.placeholder = lang === 'zh' ? '搜索菜品（中英文均可）...' : 'Search dishes (Chinese or English)...';
            performSearch(menuSearchInput.value);
        };
    }

    // ==============================
    // 5. Menu Tabs
    // ==============================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.menu-tab-content');
    const tabsWrapper = document.getElementById('menuTabsWrapper');
    const menuTabsEl = tabsWrapper ? tabsWrapper.querySelector('.menu-tabs') : null;
    const arrowLeft = document.getElementById('tabsArrowLeft');
    const arrowRight = document.getElementById('tabsArrowRight');

    // Tab scrolling with center alignment
    let tabOffset = 0;
    const SCROLL_STEP = 220;

    function getMaxOffset() {
        if (!menuTabsEl || !tabsWrapper) return 0;
        return Math.max(0, menuTabsEl.scrollWidth - tabsWrapper.clientWidth);
    }

    function updateArrows() {
        if (arrowLeft) arrowLeft.disabled = tabOffset <= 0;
        if (arrowRight) arrowRight.disabled = tabOffset >= getMaxOffset();
    }

    function scrollTabs(delta) {
        const maxOffset = getMaxOffset();
        tabOffset = Math.max(0, Math.min(tabOffset + delta, maxOffset));
        if (menuTabsEl) {
            menuTabsEl.style.transform = 'translateX(-' + tabOffset + 'px)';
        }
        updateArrows();
    }

    function centerActiveTab(activeBtn) {
        if (!tabsWrapper || !menuTabsEl || !activeBtn) return;

        const wrapperWidth = tabsWrapper.clientWidth;
        const btnLeft = activeBtn.offsetLeft;
        const btnWidth = activeBtn.offsetWidth;
        const btnCenter = btnLeft + btnWidth / 2;

        // Calculate offset to center the active button
        let newOffset = btnCenter - wrapperWidth / 2;

        // Clamp within bounds
        const maxOffset = getMaxOffset();
        newOffset = Math.max(0, Math.min(newOffset, maxOffset));

        tabOffset = newOffset;
        menuTabsEl.style.transform = 'translateX(-' + tabOffset + 'px)';
        updateArrows();
    }

    // Tab click handlers
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');

            // Update buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Update content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                }
            });

            // Center the clicked tab
            centerActiveTab(this);
        });
    });

    // Arrow navigation
    if (arrowLeft && arrowRight) {
        arrowLeft.addEventListener('click', function() {
            scrollTabs(-SCROLL_STEP);
        });

        arrowRight.addEventListener('click', function() {
            scrollTabs(SCROLL_STEP);
        });
    }

    // Initialize and handle resize
    if (tabsWrapper && menuTabsEl) {
        updateArrows();
        window.addEventListener('resize', function() {
            const activeBtn = menuTabsEl.querySelector('.tab-btn.active');
            if (activeBtn) {
                centerActiveTab(activeBtn);
            } else {
                tabOffset = Math.min(tabOffset, getMaxOffset());
                menuTabsEl.style.transform = 'translateX(-' + tabOffset + 'px)';
                updateArrows();
            }
        });

        // Center the initially active tab on load
        const initialActive = menuTabsEl.querySelector('.tab-btn.active');
        if (initialActive) {
            setTimeout(function() {
                centerActiveTab(initialActive);
            }, 100);
        }
    }
    
    // ==============================
    // 5. Video Player
    // ==============================
    const video = document.getElementById('restaurant-video');
    const videoPlayBtn = document.getElementById('video-play-btn');
    
    videoPlayBtn.addEventListener('click', function() {
        if (video.paused) {
            video.play();
            videoPlayBtn.style.display = 'none';
        } else {
            video.pause();
            videoPlayBtn.style.display = 'block';
        }
    });
    
    video.addEventListener('play', function() {
        videoPlayBtn.style.display = 'none';
    });
    
    video.addEventListener('pause', function() {
        videoPlayBtn.style.display = 'block';
    });
    
    video.addEventListener('ended', function() {
        videoPlayBtn.style.display = 'block';
    });
    
    // ==============================
    // 6. Gallery Lightbox
    // ==============================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            lightboxImg.src = img.src.replace('w=400', 'w=1200');
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // ==============================
    // 7. Contact Form
    // ==============================
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        const name = this.querySelector('input[name="name"]').value;
        const email = this.querySelector('input[name="email"]').value;
        const message = this.querySelector('textarea[name="message"]').value;
        
        if (!name || !email || !message) {
            alert(currentLang === 'zh' ? '请填写所有必填字段！' : 'Please fill in all required fields!');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert(currentLang === 'zh' ? '请输入有效的邮箱地址！' : 'Please enter a valid email address!');
            return;
        }
        
        // Simulate form submission
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + (currentLang === 'zh' ? '发送中...' : 'Sending...');
        submitBtn.disabled = true;
        
        setTimeout(function() {
            alert(currentLang === 'zh' ? '消息已发送！我们会尽快与您联系。' : 'Message sent! We will get back to you soon.');
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
    
    // ==============================
    // 8. Reservation Modal
    // ==============================
    const btnReservation = document.getElementById('btnReservation');
    const reservationModal = document.getElementById('reservationModal');
    const modalClose = document.getElementById('modalClose');
    const reservationForm = document.getElementById('reservation-form');

    if (btnReservation && reservationModal) {
        // Open modal
        btnReservation.addEventListener('click', function() {
            reservationModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            // Set min date to today
            const dateInput = reservationForm.querySelector('input[name="date"]');
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.min = today;
            }
        });

        // Close modal - X button
        modalClose.addEventListener('click', closeModal);

        // Close modal - click outside
        reservationModal.addEventListener('click', function(e) {
            if (e.target === reservationModal) {
                closeModal();
            }
        });

        // Close modal - ESC key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && reservationModal.classList.contains('active')) {
                closeModal();
            }
        });

        function closeModal() {
            reservationModal.classList.remove('active');
            document.body.style.overflow = '';
        }

        // Form submission
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const date = formData.get('date');
            const time = formData.get('time');
            const guests = formData.get('guests');

            // Validation
            if (!name || !phone || !date || !time || !guests) {
                alert(currentLang === 'zh' ? '请填写所有必填字段！' : 'Please fill in all required fields!');
                return;
            }

            // Phone validation (basic)
            const phoneRegex = /^[\d\s\-+()]{7,20}$/;
            if (!phoneRegex.test(phone)) {
                alert(currentLang === 'zh' ? '请输入有效的电话号码！' : 'Please enter a valid phone number!');
                return;
            }

            // Simulate submission
            const submitBtn = this.querySelector('.btn-submit-reservation');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + (currentLang === 'zh' ? '提交中...' : 'Submitting...');
            submitBtn.disabled = true;

            setTimeout(function() {
                alert(currentLang === 'zh'
                    ? '预约成功！我们会尽快与您确认。'
                    : 'Reservation successful! We will confirm with you shortly.');
                reservationForm.reset();
                closeModal();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // ==============================
    // 9. Scroll to Top
    // ==============================
    const scrollTopBtn = document.getElementById('scroll-top');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ==============================
    // 9. Fade-in Animations
    // ==============================
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const fadeObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => {
        fadeObserver.observe(el);
    });
    
    // ==============================
    // 10. Lazy Loading for Images
    // ==============================
    if ('IntersectionObserver' in window) {
        const imgObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        imgObserver.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imgObserver.observe(img);
        });
    }
    
    console.log('如意楼 Ruyi Lou - Website initialized successfully!');
});