// Tailwind Configuration moved to tailwind-config.js

/* --- Mobile Menu Logic --- */
function toggleMobileMenu() {
    const mm = document.getElementById('mobile-menu');
    const drawer = document.getElementById('mobile-menu-drawer');
    const overlay = document.getElementById('mobile-menu-overlay');
    const content = document.getElementById('mobile-menu-content');

    // Scenario A: Fullscreen menu (index.html, blog.html) - checks for 'mobile-menu'
    if (mm) {
        mm.classList.toggle('translate-x-full');
        mm.classList.toggle('invisible');
    }

    // Scenario B: Drawer menu (blog-detail.html, hubspot-gids.html) - checks for 'mobile-menu-drawer'
    if (drawer && overlay && content) {
        if (drawer.classList.contains('hidden')) {
            // Open
            drawer.classList.remove('hidden');
            // Small timeout to allow transition
            setTimeout(() => {
                overlay.classList.remove('opacity-0');
                content.classList.remove('translate-y-full');
            }, 10);
        } else {
            // Close
            overlay.classList.add('opacity-0');
            content.classList.add('translate-y-full');
            setTimeout(() => {
                drawer.classList.add('hidden');
            }, 300);
        }
    }
}

/* --- Accordion Logic --- */
function toggleAccordion(id, btn) {
    const content = document.getElementById(id);
    const icon = btn.querySelector('.fa-chevron-down');

    if (content && icon) {
        if (content.classList.contains('hidden')) {
            // Open
            content.classList.remove('hidden');
            icon.style.transform = 'rotate(180deg)';
        } else {
            // Close
            content.classList.add('hidden');
            icon.style.transform = 'rotate(0deg)';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {

    /* --- Scroll Spy Logic (Sidebar Navigation) --- */
    const navLinks = document.querySelectorAll('.sidebar-link');
    if (navLinks.length > 0) {
        // Map links to their corresponding sections
        const sections = Array.from(navLinks).map(link => {
            const id = link.getAttribute('href').substring(1);
            return document.getElementById(id);
        }).filter(section => section !== null);

        function onScroll() {
            // Use 25% of viewport height, minimum 150px
            const triggerPoint = Math.max(150, window.innerHeight * 0.25);
            let currentId = '';
            let maxTop = -Infinity;

            sections.forEach(section => {
                const rect = section.getBoundingClientRect();
                // Find the section that enters the "reading zone" (top is above the trigger point)
                if (rect.top <= triggerPoint && rect.top > maxTop) {
                    maxTop = rect.top;
                    currentId = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                // Reset to Inactive State
                link.classList.add('text-text-body', 'hover:text-primary', 'hover:bg-white', 'font-medium');
                link.classList.remove('bg-white', 'shadow-sm', 'border-l-4', 'border-primary', 'text-navy-900', 'font-bold');

                if (currentId && link.getAttribute('href') === `#${currentId}`) {
                    // Set to Active State
                    link.classList.remove('text-text-body', 'hover:text-primary', 'hover:bg-white', 'font-medium');
                    link.classList.add('bg-white', 'shadow-sm', 'border-l-4', 'border-primary', 'text-navy-900', 'font-bold');
                }
            });
        }

        // Listen for scroll, resize, and initial load on window and document
        window.addEventListener('scroll', onScroll, { passive: true, capture: true });
        window.addEventListener('resize', onScroll, { passive: true });
        onScroll();
    }

    /* --- Portfolio Slider Logic --- */
    const stackContainer = document.getElementById('slider-stack');
    if (stackContainer) {
        const projects = [
            {
                title: "Robusta - Nieuwe website",
                link: "#",
                image: "assets/site3.jpg"
            },
            {
                title: "RVM - Nieuwe website",
                link: "#",
                image: "assets/site2.jpg"
            },
            {
                title: "Ockto - Nieuwe website",
                link: "#",
                image: "assets/site1.jpg"
            }
        ];

        let activeIndex = 0;
        const bgElement = document.getElementById('portfolio-bg');
        const titleElement = document.getElementById('project-title');
        const linkElement = document.getElementById('project-link');

        function renderStack() {
            if (!stackContainer) return;

            stackContainer.innerHTML = '';

            // Create cards (reverse order for z-index stacking)
            for (let i = projects.length - 1; i >= 0; i--) {
                const project = projects[i];
                const diff = (i - activeIndex + projects.length) % projects.length;

                const card = document.createElement('div');
                // Updated width to responsive (90% mobile, 960px desktop) and height (300px mobile, 540px desktop)
                card.className = 'absolute w-[90%] md:w-[960px] h-[300px] md:h-[540px] rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] border border-white/10 origin-bottom bg-gray-900';

                // Stack Logic
                if (diff === 0) {
                    // Active Card
                    card.style.transform = 'translateY(100px) scale(1)'; // Push down slightly to center in container
                    card.style.zIndex = 50;
                    card.style.opacity = 1;
                    card.style.filter = 'brightness(1)';
                } else if (diff <= 3) {
                    // Visible Stack Cards (1, 2, 3)
                    const offset = diff * -40; // -40px, -80px, -120px
                    const scale = 1 - (diff * 0.05); // 0.95, 0.90, 0.85

                    card.style.transform = `translateY(${100 + offset}px) scale(${scale})`;
                    card.style.zIndex = 50 - diff;
                    card.style.opacity = 1 - (diff * 0.2); // 0.8, 0.6, 0.4
                    card.style.filter = 'brightness(0.5)'; // Darken inactive cards
                } else {
                    // Hidden Cards (Waiting in the "back")
                    card.style.transform = 'translateY(-100px) scale(0.8)';
                    card.style.zIndex = 0;
                    card.style.opacity = 0;
                }

                card.innerHTML = `<img src="${project.image}" class="w-full h-full object-cover">`;
                stackContainer.appendChild(card);
            }

            // Update Background and Info
            const activeProject = projects[activeIndex];
            if (bgElement) bgElement.style.backgroundImage = `url(${activeProject.image})`;
            if (titleElement) {
                titleElement.innerText = activeProject.title;
                titleElement.style.opacity = 0;
                setTimeout(() => { titleElement.style.opacity = 1; }, 100);
            }
            if (linkElement) {
                linkElement.style.opacity = 0;
                setTimeout(() => { linkElement.style.opacity = 1; }, 100);
            }
        }

        const nextBtn = document.getElementById('slide-next');
        const prevBtn = document.getElementById('slide-prev');

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                activeIndex = (activeIndex + 1) % projects.length;
                renderStack();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                activeIndex = (activeIndex - 1 + projects.length) % projects.length;
                renderStack();
            });
        }

        // Initialize
        renderStack();
    }

    /* --- Quote Slider Logic --- */
    const quoteSlider = document.getElementById('quote-slider');
    if (quoteSlider) {
        const quotes = [
            {
                text: "Ascend the mountain not to plant your flag, but to embrace the challenge, savour the journey, and marvel at the view. Climb to experience the world, not for the world to notice you. This is why they stand out with exceptional service.",
                author: "Jacob Jones",
                role: "Business Owner",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                text: "Working with One4growth has been a game-changer for our marketing strategy. Their insights are razor-sharp and the results speak for themselves.",
                author: "Sarah Jenkins",
                role: "Marketing Director",
                image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            }
        ];

        let currentQuoteIndex = 0;
        const quoteTextEl = document.querySelector('#quote-slider p');
        const quoteAuthorEl = document.querySelector('#quote-slider h4');
        const quoteRoleEl = document.querySelector('#quote-slider span');
        const quoteImageEl = document.querySelector('#quote-slider img');
        const quoteSlideEl = document.querySelector('.quote-slide');

        function updateQuote(index) {
            if (!quoteSlideEl) return;
            // Fade out
            quoteSlideEl.style.opacity = '0';
            quoteSlideEl.style.transform = 'translateX(20px)';

            setTimeout(() => {
                const quote = quotes[index];
                if (quoteTextEl) quoteTextEl.innerText = `"${quote.text}"`;
                if (quoteAuthorEl) quoteAuthorEl.innerText = quote.author;
                if (quoteRoleEl) quoteRoleEl.innerText = quote.role;
                if (quoteImageEl) quoteImageEl.src = quote.image;

                // Fade in
                quoteSlideEl.style.opacity = '1';
                quoteSlideEl.style.transform = 'translateX(0)';
            }, 300);
        }

        const quoteNext = document.querySelector('.quote-next');
        const quotePrev = document.querySelector('.quote-prev');

        if (quoteNext) {
            quoteNext.addEventListener('click', () => {
                currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
                updateQuote(currentQuoteIndex);
            });
        }

        if (quotePrev) {
            quotePrev.addEventListener('click', () => {
                currentQuoteIndex = (currentQuoteIndex - 1 + quotes.length) % quotes.length;
                updateQuote(currentQuoteIndex);
            });
        }
    }

    /* --- Hero Image Slider Logic (Index & Hubspot Gids) --- */
    const heroSliderDesktop = document.getElementById('hero-slider-desktop');
    if (heroSliderDesktop || document.getElementById('hero-slider-mobile')) {
        const heroImages = [
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", // Meeting/Collaboration
            "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", // Corporate/Team
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"  // Celebrating/Success
        ];

        // Fisher-Yates Shuffle
        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
        }

        function initHeroSlider(containerId) {
            const container = document.getElementById(containerId);
            if (!container) return;

            const images = [...heroImages];
            shuffleArray(images);

            // Create Image Elements
            images.forEach((src, index) => {
                const img = document.createElement('img');
                img.src = src;
                img.className = `absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === 0 ? 'opacity-100' : 'opacity-0'}`;
                img.style.zIndex = index === 0 ? 1 : 0;
                container.appendChild(img);
            });

            let currentIndex = 0;
            const imgElements = container.querySelectorAll('img');

            if (imgElements.length > 0) {
                setInterval(() => {
                    const nextIndex = (currentIndex + 1) % imgElements.length;

                    // Current fade out
                    imgElements[currentIndex].classList.remove('opacity-100');
                    imgElements[currentIndex].classList.add('opacity-0');
                    imgElements[currentIndex].style.zIndex = 0;

                    // Next fade in
                    imgElements[nextIndex].classList.remove('opacity-0');
                    imgElements[nextIndex].classList.add('opacity-100');
                    imgElements[nextIndex].style.zIndex = 1;

                    currentIndex = nextIndex;
                }, 5000);
            }
        }

        // Initialize for both containers
        initHeroSlider('hero-slider-desktop');
        initHeroSlider('hero-slider-mobile');
    }

    /* --- Hubspot Guide Specific Slider --- */
    const sliderMainImage = document.getElementById('slider-main-image');
    if (sliderMainImage) {
        const sliderImages = [
            "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        ];

        // This function needs to be global or accessible if called from HTML onclick?
        // Actually, better to attach listeners if elements exist
        window.updateSlider = function (index) {
            const mainImage = document.getElementById('slider-main-image');
            const thumbs = document.querySelectorAll('.slider-thumb');

            if (!mainImage) return;

            // Update Main Image with fade effect
            mainImage.style.opacity = '0';
            setTimeout(() => {
                mainImage.src = sliderImages[index];
                mainImage.style.opacity = '1';
            }, 200);

            // Update Active State of Thumbnails
            thumbs.forEach((thumb, i) => {
                if (i === index) {
                    thumb.classList.remove('border-transparent', 'opacity-70');
                    thumb.classList.add('border-primary', 'ring-2', 'ring-primary/20', 'opacity-100');
                } else {
                    thumb.classList.add('border-transparent', 'opacity-70');
                    thumb.classList.remove('border-primary', 'ring-2', 'ring-primary/20', 'opacity-100');
                }
            });
        }
    }

    /* --- Blog Filtering Logic --- */
    const blogGrid = document.getElementById('blog-grid');
    // Or check for specific elements
    const searchInput = document.getElementById('blog-search');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const blogItems = document.querySelectorAll('.blog-item');

    if (searchInput && filterButtons.length > 0 && blogItems.length > 0) {
        const activeFiltersContainer = document.getElementById('active-filters-container');
        const clearFiltersBtn = document.getElementById('clear-filters');

        let activeCategory = null;
        let searchTerm = '';

        // Initialize Sidebar Filters
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.getAttribute('data-filter');

                // Toggle Category
                if (activeCategory === category) {
                    activeCategory = null; // Deselect
                } else {
                    activeCategory = category;

                    // Scroll to top of grid on mobile
                    if (window.innerWidth < 1024 && document.getElementById('blog-grid')) {
                        document.getElementById('blog-grid').scrollIntoView({ behavior: 'smooth' });
                    }
                }

                updateFilters();
            });
        });

        // Search Input
        searchInput.addEventListener('input', (e) => {
            searchTerm = e.target.value.toLowerCase();
            updateFilters();
        });

        // Clear All
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', () => {
                activeCategory = null;
                searchTerm = '';
                searchInput.value = '';
                updateFilters();
            });
        }

        function updateFilters() {
            // 1. Update Sidebar Visuals
            filterButtons.forEach(btn => {
                // Reset to base state
                btn.classList.remove('text-navy-900', 'bg-white', 'shadow-sm', 'border-l-4', 'border-primary', 'font-bold');
                btn.classList.add('text-text-body', 'border-transparent');

                if (btn.getAttribute('data-filter') === activeCategory) {
                    // Apply active state
                    btn.classList.remove('text-text-body', 'border-transparent');
                    btn.classList.add('text-navy-900', 'bg-white', 'shadow-sm', 'border-l-4', 'border-primary', 'font-bold');
                }
            });

            // 2. Filter Blog Items
            let visibleCount = 0;
            blogItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                const itemTerms = item.getAttribute('data-search-terms') ? item.getAttribute('data-search-terms').toLowerCase() : '';
                const itemTitle = item.querySelector('h3') ? item.querySelector('h3').textContent.toLowerCase() : '';
                const itemContent = item.querySelector('p') ? item.querySelector('p').textContent.toLowerCase() : '';

                const matchesCategory = !activeCategory || itemCategory === activeCategory;
                const matchesSearch = !searchTerm || itemTerms.includes(searchTerm) || itemTitle.includes(searchTerm) || itemContent.includes(searchTerm);

                if (matchesCategory && matchesSearch) {
                    item.classList.remove('hidden');
                    visibleCount++;
                } else {
                    item.classList.add('hidden');
                }
            });

            // 3. Update Active Filters UI
            renderActiveChips();
        }

        function renderActiveChips() {
            if (!activeFiltersContainer) return;

            // Hide container if no filters
            if (!activeCategory && !searchTerm) {
                activeFiltersContainer.classList.add('hidden');
                return;
            }

            activeFiltersContainer.classList.remove('hidden');

            // Remove old chips
            const oldChips = activeFiltersContainer.querySelectorAll('.filter-chip');
            oldChips.forEach(chip => chip.remove());

            // Helper to create chip
            const createChip = (text, type) => {
                const chip = document.createElement('div');
                chip.className = 'filter-chip flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full';
                chip.innerHTML = `
                            ${text}
                            <button class="hover:text-navy-900 transition-colors"><i class="fa-solid fa-xmark"></i></button>
                        `;

                chip.querySelector('button').addEventListener('click', () => {
                    if (type === 'category') activeCategory = null;
                    if (type === 'search') {
                        searchTerm = '';
                        searchInput.value = '';
                    }
                    updateFilters();
                });

                // Insert before the Clear button
                if (clearFiltersBtn) activeFiltersContainer.insertBefore(chip, clearFiltersBtn);
            };

            if (activeCategory) createChip(activeCategory, 'category');
            if (searchTerm) createChip(`"${searchTerm}"`, 'search');
        }
    }
});
