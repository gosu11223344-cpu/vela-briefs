(function ($) {
    "use strict";

    // Spinner off immediately
    setTimeout(function () {
        if ($('#spinner').length > 0) {
            $('#spinner').removeClass('show');
        }
    }, 1);

    // Keep Sticky Navbar smoothly anchored at top: 0 (no awkward -100px hide gap)
    $(window).scroll(function () {
        if ($(this).scrollTop() > 40) {
            $('.sticky-top').addClass('nav-scrolled');
        } else {
            $('.sticky-top').removeClass('nav-scrolled');
        }
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });

    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 700);
        return false;
    });

    // Facts counter
    if ($.fn.counterUp) {
        $('[data-toggle="counter-up"]').counterUp({
            delay: 10,
            time: 1400
        });
    }

    // Header carousel (4 retouched factory & OEM slides with thumbnail dots + nav arrows)
    $(".header-carousel").owlCarousel({
        autoplay: true,
        autoplayTimeout: 6000,
        smartSpeed: 1100,
        loop: true,
        nav: true,
        navText: [
            '<i class="fa fa-chevron-left"></i>',
            '<i class="fa fa-chevron-right"></i>'
        ],
        dots: true,
        items: 1,
        dotsData: true
    });

    // Portfolio isotope and filter (re-layout after images load & on language/font switch)
    var $grid = $('.portfolio-container');
    if ($grid.length && $.fn.isotope) {
        var portfolioIsotope = $grid.isotope({
            itemSelector: '.portfolio-item',
            layoutMode: 'fitRows'
        });
        window.df2RelayoutIsotope = function () {
            portfolioIsotope.isotope('layout');
        };
        $('#portfolio-flters li').on('click', function () {
            $("#portfolio-flters li").removeClass('active');
            $(this).addClass('active');
            portfolioIsotope.isotope({filter: $(this).data('filter')});
        });
        $(window).on('load resize', function () {
            setTimeout(function () { portfolioIsotope.isotope('layout'); }, 120);
        });
    }

})(jQuery);
