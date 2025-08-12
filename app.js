 // Array of bag objects
    var bags = [
        {
            name: "Classic Leather Tote",
            price: 6500,
            discount: 15,
            material: "Genuine Leather",
            size: "Medium",
            brand: "Urban Luxe",
            image: "https://i.pinimg.com/1200x/f7/0f/dd/f70fdd1d75ecdc7904a43f4f4e8b97ce.jpg",
            getFinalPrice: function () {
                return this.price - (this.price * this.discount / 100);
            }
        },
        {
            name: "Canvas Travel Bag",
            price: 4200,
            discount: 10,
            material: "Durable Canvas",
            size: "Large",
            brand: "Adventure Gear",
            image: "https://i.pinimg.com/736x/9b/a7/4c/9ba74ce20c7a845504a342a23f60e724.jpg",
            getFinalPrice: function () {
                return this.price - (this.price * this.discount / 100);
            }
        },
        {
            name: "Luxury Handbag",
            price: 9500,
            discount: 20,
            material: "Premium Leather",
            size: "Small",
            brand: "Elegance Co.",
            image: "https://i.pinimg.com/736x/ae/ae/cb/aeaecb27daef88a392f32ff90f0de9c5.jpg",
            getFinalPrice: function () {
                return this.price - (this.price * this.discount / 100);
            }
        },
        {
            name: "Sport Duffel Bag",
            price: 3800,
            discount: 5,
            material: "Polyester",
            size: "Large",
            brand: "Sportify",
            image: "https://i.pinimg.com/736x/ad/64/a9/ad64a935e3026a59ed6b47ff35077a4b.jpg",
            getFinalPrice: function () {
                return this.price - (this.price * this.discount / 100);
            }
        },
        {
            name: "Eco-Friendly Tote",
            price: 2500,
            discount: 12,
            material: "Organic Cotton",
            size: "Medium",
            brand: "Green Earth",
            image: "https://i.pinimg.com/1200x/3a/c1/07/3ac107a7da639192a9d2028c3ee142df.jpg",
            getFinalPrice: function () {
                return this.price - (this.price * this.discount / 100);
            }
        },
        {
            name: "Designer Clutch",
            price: 7200,
            discount: 18,
            material: "Silk & Leather",
            size: "Small",
            brand: "Glamour House",
            image: "https://i.pinimg.com/736x/dd/5b/94/dd5b94074e4d6bae49b124605d14c4c7.jpg",
            getFinalPrice: function () {
                return this.price - (this.price * this.discount / 100);
            }
        }
    ];

    // Display bags dynamically
    const bagContainer = document.getElementById("bag-list");

    bags.forEach(bag => {
        const card = document.createElement("div");
        card.classList.add("bag-card");

        card.innerHTML = `
            <img src="${bag.image}" alt="${bag.name}">
            <h3>${bag.name}</h3>
            <p><strong>Material:</strong> ${bag.material}</p>
            <p><strong>Size:</strong> ${bag.size}</p>
            <p><strong>Brand:</strong> ${bag.brand}</p>
            <p>Original Price: <del>Rs ${bag.price}</del></p>
            <p>Discount: ${bag.discount}%</p>
            <p><strong>Final Price: Rs ${bag.getFinalPrice()}</strong></p>
            
        `;
        
        bagContainer.appendChild(card);
    });


