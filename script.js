document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Logic
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Visuals Interactivity
    const characterVisual = document.getElementById('character-visual');
    const toggleBox = document.getElementById('toggle-box');
    const toggleHealth = document.getElementById('toggle-health');

    // Style Tabs Interactivity
    const styleTabs = document.querySelectorAll('#style-tabs div');
    styleTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            styleTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const style = tab.getAttribute('data-style');
            characterVisual.classList.remove('style-2d', 'style-3d', 'style-corner');
            characterVisual.classList.add(`style-${style}`);
        });
    });

    // Color Picker Interactivity (Simple Cycle)
    const colorTrigger = document.getElementById('color-trigger');
    const colors = ['#00f2ff', '#ff3e3e', '#3eff4a', '#ff9a3e'];
    let colorIndex = 0;

    colorTrigger?.addEventListener('click', () => {
        colorIndex = (colorIndex + 1) % colors.length;
        const newColor = colors[colorIndex];
        document.documentElement.style.setProperty('--accent-primary', newColor);
        colorTrigger.style.background = newColor;
    });

    const updateVisuals = () => {
        if (!characterVisual) return;
        
        if (toggleBox?.classList.contains('active')) characterVisual.classList.add('show-box');
        else characterVisual.classList.remove('show-box');

        if (toggleHealth?.classList.contains('active')) characterVisual.classList.add('show-health');
        else characterVisual.classList.remove('show-health');
    };

    // Initial State
    updateVisuals();

    // Toggle Buttons Click Handler
    const toggles = document.querySelectorAll('.toggle');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            updateVisuals(); // Trigger visual update on every toggle click
        });
    });

    // Tabs
    const tabs = document.querySelectorAll('.tab-group div');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const parent = tab.parentElement;
            parent.querySelectorAll('div').forEach(d => d.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // Scroll Observer for Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation classes
    document.querySelectorAll('.hero-content, .ui-module, .character-container, .product-card').forEach((el, index) => {
        el.classList.add('reveal-item');
        el.style.transitionDelay = `${index * 0.1}s`;
        revealObserver.observe(el);
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Mobile Menu Toggle (Simplified)
    const navToggle = document.querySelector('.nav-toggle');
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            document.querySelector('.nav-links').classList.toggle('active');
        });
    }

    // Cursor Flare Logic
    const cursorFlare = document.getElementById('cursor-flare');
    window.addEventListener('mousemove', (e) => {
        if (cursorFlare) {
            cursorFlare.style.left = `${e.clientX}px`;
            cursorFlare.style.top = `${e.clientY}px`;
        }
    });

    // Magnetic Buttons
    const magneticBtns = document.querySelectorAll('.btn-premium');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });

    // Feedback Toast Logic
    const toast = document.getElementById('feedback-toast');
    const toastUser = toast?.querySelector('.toast-user');
    const toastText = toast?.querySelector('.toast-text');
    const toastAvatar = document.getElementById('toast-avatar');
    
    const toastMessages = [
        { user: "mert_exe", text: "Gayet başarılı, elinize sağlık.", avatar: "https://i.pravatar.cc/150?u=mert" },
        { user: "Elite_1337", text: "Best cheat ever, definitely recommend.", avatar: "https://i.pravatar.cc/150?u=elite" },
        { user: "kerem.vdm", text: "Sorunsuz çalışıyor +rep", avatar: "https://i.pravatar.cc/150?u=kerem" },
        { user: "onuryilmaz", text: "Çalıştı sağolun, çok temiz.", avatar: "https://i.pravatar.cc/150?u=onur" },
        { user: "can_vdm", text: "Silent aim efsane olmuş.", avatar: "https://i.pravatar.cc/150?u=can" },
        { user: "serkan_fox", text: "Uzun süredir kullanıyorum, undetected.", avatar: "https://i.pravatar.cc/150?u=serkan" },
        { user: "atakan.lua", text: "Premium hissini veriyor resmen.", avatar: "https://i.pravatar.cc/150?u=atakan" },
        { user: "lord_exodus", text: "Best choice for FiveM +rep", avatar: "https://i.pravatar.cc/150?u=lord" }
    ];
    let toastIndex = 0;

    const showToast = () => {
        if (!toast || !toastUser || !toastText || !toastAvatar) return;
        
        const data = toastMessages[toastIndex];
        toastUser.textContent = data.user;
        toastText.textContent = data.text;
        toastAvatar.src = data.avatar;
        
        toast.classList.add('active');
        
        setTimeout(() => {
            toast.classList.remove('active');
            toastIndex = (toastIndex + 1) % toastMessages.length;
        }, 3500);
    };

    if (toast) {
        setTimeout(showToast, 2000);
        setInterval(showToast, 10000);
    }
});
