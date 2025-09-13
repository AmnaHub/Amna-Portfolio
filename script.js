                //  new
                 const scrollRevealOption = {
                distance: "50px",
                 origin: "bottom",
                duration: 1000,
                 };

                ScrollReveal().reveal(".intro-image ", {
                ...scrollRevealOption,
                origin: "right",
                });
                ScrollReveal().reveal(".intro_content .section_subheader", {           
                ...scrollRevealOption,
                delay: 500,
                });
                ScrollReveal().reveal(".intro_content .section_header", {           
                ...scrollRevealOption,
                delay: 1000,
                });
                ScrollReveal().reveal(".intro .intro_description", {           
                ...scrollRevealOption,
                delay: 1500,
                });
                ScrollReveal().reveal(".intro-grid" , {           
                ...scrollRevealOption,
                delay: 2000,
                });  
                ScrollReveal().reveal(".intro_content h4", {           
                ...scrollRevealOption,
                delay: 2500,
                });
                ScrollReveal().reveal(".intro-flex div", {           
                ...scrollRevealOption,
                delay: 3000,
                interval:500,
                });
                
                   ScrollReveal().reveal(".journey__grid div", {           
                ...scrollRevealOption,
                interval:500,
                });
                ScrollReveal().reveal(".journey__grid > div > div", {
                ...scrollRevealOption,
                  interval: 500,
                    });
                
                
        // Simple animation trigger when the page loads
        document.addEventListener('DOMContentLoaded', function() {
            const progressBars = document.querySelectorAll('.choose__progress');
            
            // Reset animation for all progress bars
            progressBars.forEach(bar => {
                bar.style.animation = 'none';
                setTimeout(() => {
                    bar.style.animation = '';
                }, 10);
            });
        });
        
                // Add animation on scroll
        document.addEventListener('DOMContentLoaded', function() {
            const journeyCards = document.querySelectorAll('.journey__card');
            const categories = document.querySelectorAll('.journey_category');
            
            // Animate categories
            categories.forEach((category, index) => {
                category.style.opacity = '0';
                category.style.transform = 'translateX(-20px)';
                category.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                
                setTimeout(() => {
                    category.style.opacity = '1';
                    category.style.transform = 'translateX(0)';
                }, 100 + (index * 200));
            });
            
            // Animate cards
            journeyCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 300 + (index * 100));
            });
        });
