const menuData = {
    pizza: [
        {
            name: "Pizza Margherita",
            desc: "Tomato sauce, mozzarella, basil, olives, capers",
            price: "$12.30",
            img: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Pizza_Margherita_stu_spivack.jpg"
        },
        {
            name: "Pizza Tonno",
            desc: "Tomato sauce, oregano, anchovies, garlic, olives",
            price: "$10.45",
            img: "https://omd-com-files.ams3.digitaloceanspaces.com/wp-content/uploads/2017/09/Pizza-tonno.jpg"
        },
        {
            name: "Pizza Salame",
            desc: "Tomato sauce, mozzarella, salami. olives, capers",
            price: "$10.35",
            img: "https://fotokulinarnie.pl/wp-content/uploads/2021/02/IMG_4407-scaled.jpg"
        }
    ],
    pasta: [
        {
            name: "Spaghetti Bolognese",
            desc: "With homemade tomato and minced meat sauce",
            price: "$9.80",
            img: "https://ichef.bbci.co.uk/food/ic/food_16x9_1600/recipes/easy_spaghetti_bolognese_93639_16x9.jpg"
        },
        {
            name: "Penne al Pesto",
            desc: "With basil pesto and pine nuts",
            price: "$9.35",
            img: "https://image.idntimes.com/post/20230106/nerfee-mirandilla-cbrhiz8xhas-unsplash-e717f2af04facf2f678315c7790d6a7f.jpg"
        }
    ],
    meat: [
        {
            name: "Beef Fillet",
            desc: "With red wine sauce and vegetables",
            price: "$19.70",
            img: "https://themeatandwineco.co.uk/wp-content/uploads/2022/07/pop-img-_0002_Fillet300g_1024x683.jpg"
        }
    ],
    fish: [
        {
            name: "Grilled Salmon",
            desc: "With lemon butter and herbs",
            price: "$17.50",
            img: "https://www.thespruceeats.com/thmb/HgM2h42z1HGEcSWkWk5CgAjDDpQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/how-to-grill-salmon-2216658-hero-01-a9c948f8a238400ebaafc0caf509c7fa.jpg"
        }
    ]
};

    // Render default category
    const container = document.getElementById("menu-container");
    function renderMenu(category) {
        container.classList.add("fade");
        setTimeout(() => {
            container.innerHTML = "";
            menuData[category].forEach(item => {
                const dish = document.createElement("div");
                dish.classList.add("menu-item");
                dish.innerHTML = `
                    <img src="${item.img}" alt="${item.name}">
                    <h3>${item.name}</h3>
                    <p>${item.desc}</p>
                    <div class="price>${item.price}</div>
                `;
                container.appendChild(dish);
            })
            container.classList.remove("fade");
        }, 300);
    }

    // Tab click logic
    const tabs = document.querySelectorAll(".tab");
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderMenu(tab.dataset.category);
        });
    });

    // Default view
    renderMenu("pizza");

    // Scroll animation effect
    const fadeEls = document.querySelectorAll(".fade-in");
    function showOnScroll() {
        const triggerBottom = window.innerHeight * 0.85;
        fadeEls.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < triggerBottom) {
                el.classList.add("show");
            }
        });
    }
    window.addEventListener("scroll", showOnScroll);
    showOnScroll();