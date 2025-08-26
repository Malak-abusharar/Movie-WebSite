let navText = ["<i class='bx bx-chevron-left'></i>", "<i class='bx bx-chevron-right'></i>"]
    $('#hero-carousel').owlCarousel({
        items: 1,
        loop: true,
        nav:true, // للزر اللي بجانب السليدز لتحريك السليد يدويا
        navText: navText,//للزر اللي بجانب السليدز بدون تحكم فيه
        //في منطقة ال hedar  الصورة بتتغير بدون ما حد يغيرها
        autoplay: true,// شان السليد تبع الهدر يتحرك لحالو
        autoplayHoverPause: true
    })

    $('.movies-slide').owlCarousel({
        items: 2,//ادنى حد من العناصر اللي لازم تظهر
        nav:true,//للزر اللي بجانب السليدز
        navText: navText,//للزر اللي بجانب السليدز
        margin: 10,
    
        responsive: {
            1000: {
                items: 2
            },
            1280: {
                items: 4
            },
            1600: {
                items: 6
            }
        }
    })