// Share Dropdown Toggle
document.addEventListener('DOMContentLoaded', function() {
    const shareToggle = document.getElementById('shareToggle');
    const shareDropdown = document.getElementById('shareDropdown');
    
    if (shareToggle && shareDropdown) {
        shareToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            const isOpen = shareDropdown.classList.contains('open');
            
            if (isOpen) {
                shareDropdown.classList.remove('open');
                shareToggle.setAttribute('aria-expanded', 'false');
            } else {
                shareDropdown.classList.add('open');
                shareToggle.setAttribute('aria-expanded', 'true');
            }
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!shareToggle.contains(e.target) && !shareDropdown.contains(e.target)) {
                shareDropdown.classList.remove('open');
                shareToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
    
    // Copy Link Functionality
    const copyLinkBtn = document.getElementById('copyLink');
    
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            navigator.clipboard.writeText(window.location.href).then(function() {
                const originalText = copyLinkBtn.innerHTML;
                copyLinkBtn.innerHTML = '✓ Copied!';
                copyLinkBtn.classList.add('copied');
                
                setTimeout(function() {
                    copyLinkBtn.innerHTML = originalText;
                    copyLinkBtn.classList.remove('copied');
                }, 2000);
            }).catch(function(err) {
                console.error('Failed to copy: ', err);
                alert('Failed to copy link. Please copy manually.');
            });
        });
    }
    
    // Enter Homepage Button - Show fallback if main link fails
    const enterHomepage = document.getElementById('enterHomepage');
    const enterFallback = document.getElementById('enterFallback');
    
    if (enterHomepage && enterFallback) {
        enterHomepage.addEventListener('click', function() {
            // Show fallback message after a short delay
            setTimeout(function() {
                enterFallback.classList.add('visible');
            }, 3000);
        });
    }
    
    // FAQ Accordion Toggle
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-q');
        
        question.addEventListener('click', function() {
            const isOpen = item.classList.contains('open');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('open');
                    otherItem.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
                }
            });
            
            // Toggle current item
            if (isOpen) {
                item.classList.remove('open');
                question.setAttribute('aria-expanded', 'false');
            } else {
                item.classList.add('open');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards and FAQ items
    document.querySelectorAll('.feature-card, .faq-item, .stat-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
