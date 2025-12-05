// ===== 1. TOGGLE "O MNĚ" OBSAH (Skrytí/Zobrazení) =====
$(document).ready(function() {
    
    // Toggle rozšířených informací o mně
    $('#toggle-about').click(function() {
        $('#about-extra').slideToggle(400, 'swing');
        $(this).text($(this).text() === 'Více informací' ? 'Skrýt' : 'Více informací');
        $(this).toggleClass('active');
    });

    // ===== 2. BACK TO TOP BUTTON =====
    // Zobrazení tlačítka při scrollování
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#back-to-top').addClass('show');
        } else {
            $('#back-to-top').removeClass('show');
        }
    });

    // Klik na tlačítko - návrat na úvod
    $('#back-to-top').click(function() {
        $('html, body').animate({ scrollTop: 0 }, 800, 'easeInOutQuad');
    });

    // ===== 3. HLADKÝ SCROLL NAVIGACE =====
    // Kliknutí na navigační odkaz → hladký scroll na danou sekci
    $('.nav-link').click(function(e) {
        e.preventDefault();
        var target = $(this).attr('href');
        
        // Přeskočit, pokud je tlačítko na změnu motivu
        if ($(this).attr('id') === 'theme-toggle') {
            return;
        }
        
        var offset = $(target).offset();
        if (offset) {
            $('html, body').animate({ scrollTop: offset.top - 70 }, 600, 'easeInOutQuad');
        }
    });

    // ===== 4. FILTROVÁNÍ PORTFOLIA =====
    // Tlačítka pro filtrování (všechny, web, design, interaktivní)
    $('.filter-btn').click(function() {
        var filter = $(this).data('filter');
        
        // Aktivace tlačítka
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        // Filtrování portfoliových karet
        if (filter === 'all') {
            // Zobrazit všechny
            $('.portfolio-card').fadeIn(300).removeClass('hidden');
            $('.project-row').fadeIn(300).removeClass('hidden');
        } else {
            // Filtrovat dle typu
            $('.portfolio-card').each(function() {
                if ($(this).data('type') === filter) {
                    $(this).fadeIn(300).removeClass('hidden');
                } else {
                    $(this).fadeOut(300).addClass('hidden');
                }
            });
            
            // Filtrovat tabulku dle technologií
            $('.project-row').each(function() {
                if ($(this).data('tech') === filter) {
                    $(this).fadeIn(300).removeClass('hidden');
                } else {
                    $(this).fadeOut(300).addClass('hidden');
                }
            });
        }
    });

    // ===== 5. VALIDACE FORMULÁŘE =====
    $('#contact-form').submit(function(e) {
        e.preventDefault();
        
        // Získání hodnot
        var name = $('#name').val().trim();
        var email = $('#email').val().trim();
        var message = $('#message').val().trim();
        
        // Kontrola: všechna pole vyplněna?
        if (name === '' || email === '' || message === '') {
            showFormMessage('❌ Vyplňte prosím všechna pole!', 'error');
            return;
        }
        
        // Kontrola: správný email format?
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('❌ Zadejte prosím platný email!', 'error');
            return;
        }
        
        // Kontrola: zpráva má alespoň 10 znaků?
        if (message.length < 10) {
            showFormMessage('❌ Zpráva musí mít alespoň 10 znaků!', 'error');
            return;
        }
        
        // Všechno je OK - zobraz úspěch
        showFormMessage('✅ Zpráva odeslána! Děkuji za kontakt!', 'success');
        
        // Resetuj formulář
        $('#contact-form')[0].reset();
        
        // Simulace odeslání (v reálném projektu bys poslal data na server)
        console.log('Zpráva:', { name, email, message });
    });

    // Funkce na zobrazení zprávy
    function showFormMessage(text, type) {
        var $msg = $('#form-msg');
        var color = type === 'success' ? '#4CAF50' : '#FF6B6B';
        
        $msg.text(text)
            .css('color', color)
            .css('background', type === 'success' ? '#e8f5e9' : '#ffebee')
            .css('padding', '1rem')
            .css('border-radius', '5px')
            .css('border-left', '4px solid ' + color)
            .fadeIn()
            .delay(4000)
            .fadeOut();
    }

    // ===== 6. DARK MODE / SVĚTLÝ REŽIM =====
    $('#theme-toggle').click(function() {
        $('body').toggleClass('dark-mode');
        
        // Aktualizace ikony
        var isDark = $('body').hasClass('dark-mode');
        $(this).text(isDark ? '☀️' : '🌙');
        
        // Uložení preference do localStorage (aby si pamatoval po refreshi)
        localStorage.setItem('darkMode', isDark);
    });

    // Obnovení motivu při načtení stránky
    if (localStorage.getItem('darkMode') === 'true') {
        $('body').addClass('dark-mode');
        $('#theme-toggle').text('☀️');
    }

    // ===== 7. HOVER EFEKTY NA PORTFOLIO KARTY =====
    $('.portfolio-card').hover(
        function() {
            // Při najetí myši
            $(this).css({
                'box-shadow': '0 12px 24px rgba(102, 126, 234, 0.4)',
                'transform': 'scale(1.02)'
            });
        },
        function() {
            // Při odjití myši
            $(this).css({
                'box-shadow': '0 2px 8px rgba(0, 0, 0, 0.08)',
                'transform': 'scale(1)'
            });
        }
    );

    // ===== 8. HIGHLIGHT ŘÁDKŮ V TABULCE =====
    $('.project-row').hover(
        function() {
            $(this).css('background-color', 'rgba(102, 126, 234, 0.1)');
        },
        function() {
            $(this).css('background-color', 'transparent');
        }
    );

    // ===== 9. ANIMACE PŘI SCROLLOVÁNÍ (FADE-IN EFEKT) =====
    function animateOnScroll() {
        $('.portfolio-card').each(function() {
            var $element = $(this);
            var elementTop = $element.offset().top;
            var elementBottom = elementTop + $element.outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();
            
            // Je element viditelný na obrazovce?
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $element.addClass('animated');
            }
        });
    }

    // Spustit animaci při scrollování
    $(window).on('scroll', animateOnScroll);
    
    // Spustit jednou při načtení
    animateOnScroll();

    // ===== 10. BONUS: SMOOTH SCROLL BEHAVIOR =====
    // Přidat plynulé scrollování pro všechny interakce
    $('html').css('scroll-behavior', 'smooth');

    // ===== 11. KEYBOARD ACCESSIBILITY =====
    // Tlačítko Back to Top - přístupnost klávesnice
    $('#back-to-top').on('keypress', function(e) {
        if (e.which === 13 || e.which === 32) { // Enter nebo Space
            e.preventDefault();
            $(this).click();
        }
    });

    // Tlačítka filtru - přístupnost klávesnice
    $('.filter-btn').on('keypress', function(e) {
        if (e.which === 13 || e.which === 32) {
            e.preventDefault();
            $(this).click();
        }
    });

    // ===== 12. RESPONSIVE NAVIGATION =====
    // Zavřít menu při kliknutí na odkaz (pro mobile)
    $(window).on('resize', function() {
        // Responsive behavior se řeší v CSS media queries
    });

    // ===== CONSOLE LOG PRO DEBUGGING =====
    console.log('✅ Script.js načten a všechny funkce jsou aktivní!');
    console.log('📋 Dostupné funkce:');
    console.log('  • Toggle O mně obsah');
    console.log('  • Back to top button');
    console.log('  • Hladký scroll navigace');
    console.log('  • Filtrování portfolia');
    console.log('  • Validace formuláře');
    console.log('  • Dark mode toggle');
    console.log('  • Hover efekty');
    console.log('  • Scroll animace');

});