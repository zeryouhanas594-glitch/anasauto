// Car Details Page Script

document.addEventListener('DOMContentLoaded', function() {
    const carId = localStorage.getItem('selectedCarId');
    
    if (carId) {
        const car = window.carsData.find(c => c.id == carId);
        
        if (car) {
            loadCarDetails(car);
            loadSimilarCars(car);
        }
    }

    // Setup theme
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    document.body.classList.add(savedTheme);
    updateThemeIcon(savedTheme);

    // Setup theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const isDarkMode = document.body.classList.contains('dark-mode');
            const newTheme = isDarkMode ? 'light-mode' : 'dark-mode';
            
            document.body.classList.remove('dark-mode', 'light-mode');
            document.body.classList.add(newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
});

function updateThemeIcon(theme) {
    const icon = document.getElementById('theme-toggle');
    if (icon) {
        icon.innerHTML = theme === 'dark-mode' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
}

function loadCarDetails(car) {
    // Update breadcrumb
    document.getElementById('breadcrumb-car').textContent = `${car.name} ${car.model}`;

    // Main image and thumbnails
    const mainImg = document.getElementById('main-image');
    mainImg.src = car.image;
    mainImg.onerror = function() {
        this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect fill="%23ddd" width="800" height="600"/><text x="50%" y="50%" font-size="32" fill="%23999" text-anchor="middle" dy=".3em">Image Not Available</text></svg>';
    };
    
    const thumbnailGallery = document.getElementById('thumbnail-gallery');
    thumbnailGallery.innerHTML = car.images.map((img, index) => `
        <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${img}', this)">
            <img src="${img}" alt="Car image ${index + 1}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 150%22><rect fill=%22%23ddd%22 width=%22200%22 height=%22150%22/></svg>';this.style.opacity='0.5'" loading="lazy">
        </div>
    `).join('');

    // Car info
    document.getElementById('car-name').textContent = `${car.name} ${car.model}`;
    document.getElementById('car-price').textContent = `$${car.price.toLocaleString()}`;
    document.getElementById('car-mileage').textContent = `${car.mileage.toLocaleString()} km`;
    document.getElementById('car-year').textContent = car.year;
    document.getElementById('car-fuel').textContent = car.fuel;
    document.getElementById('car-transmission').textContent = car.transmission;
    document.getElementById('car-description').textContent = car.description;

    // Specifications
    document.getElementById('spec-engine').textContent = car.engine;
    document.getElementById('spec-power').textContent = car.power + ' bhp';
    document.getElementById('spec-torque').textContent = car.torque + ' Nm';
    document.getElementById('spec-acceleration').textContent = car.acceleration;
    document.getElementById('spec-transmission').textContent = car.transmission;
    document.getElementById('spec-fuel').textContent = car.fuel;
    document.getElementById('spec-tank').textContent = car.tank + 'L';
    document.getElementById('spec-mileage').textContent = car.fuelMileage;
    document.getElementById('spec-length').textContent = car.length;
    document.getElementById('spec-width').textContent = car.width;
    document.getElementById('spec-height').textContent = car.height;
    document.getElementById('spec-weight').textContent = car.weight;

    // Contact buttons
    const callBtn = document.getElementById('call-btn');
    const whatsappBtn = document.getElementById('whatsapp-btn');

    if (callBtn) {
        callBtn.addEventListener('click', () => {
            alert('Contact: +1 (555) 123-4567\n\nSeller: ' + car.seller);
        });
    }

    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', () => {
            const message = `Hi, I'm interested in the ${car.name} ${car.model} (${car.year}) listed for $${car.price.toLocaleString()}. Could you provide more information?`;
            const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }

    // Wishlist button
    const wishlistBtn = document.getElementById('wishlist-btn');
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            if (this.classList.contains('active')) {
                this.innerHTML = '<i class="fas fa-heart"></i>';
                alert('Added to wishlist!');
            } else {
                this.innerHTML = '<i class="far fa-heart"></i>';
                alert('Removed from wishlist!');
            }
        });
    }
}

function changeMainImage(imageSrc, element) {
    const mainImg = document.getElementById('main-image');
    mainImg.src = imageSrc;
    mainImg.onerror = function() {
        this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect fill="%23ddd" width="800" height="600"/><text x="50%" y="50%" font-size="32" fill="%23999" text-anchor="middle" dy=".3em">Image Not Available</text></svg>';
    };
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });
    element.classList.add('active');
}

function loadSimilarCars(currentCar) {
    // Find similar cars (same brand or similar price)
    const similarCars = window.carsData.filter(car => 
        (car.name === currentCar.name || 
         (car.price >= currentCar.price - 10000 && car.price <= currentCar.price + 10000)) &&
        car.id !== currentCar.id
    ).slice(0, 4);

    const similarCarsContainer = document.getElementById('similar-cars');
    
    if (similarCarsContainer) {
        similarCarsContainer.innerHTML = similarCars.map(car => `
            <div class="car-card" onclick="openCarDetails(${car.id})">
                <div class="car-image">
                    <img src="${car.image}" alt="${car.name} ${car.model}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22><rect fill=%22%23ddd%22 width=%22400%22 height=%22300%22/><text x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22%23999%22 text-anchor=%22middle%22 dy=%22.3em%22>Image Not Available</text></svg>'" loading="lazy">
                    ${car.featured ? '<span class="car-badge">Featured</span>' : ''}
                </div>
                <div class="car-card-content">
                    <h3 class="car-card-title">${car.name} ${car.model}</h3>
                    <div class="car-card-meta">
                        <span><i class="fas fa-tachometer-alt"></i> ${car.mileage.toLocaleString()} km</span>
                        <span><i class="fas fa-calendar"></i> ${car.year}</span>
                    </div>
                    <div class="car-card-meta">
                        <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
                        <span><i class="fas fa-cogs"></i> ${car.transmission}</span>
                    </div>
                    <div class="car-price">$${car.price.toLocaleString()}</div>
                    <button class="view-details-btn" onclick="event.stopPropagation()">View Details</button>
                </div>
            </div>
        `).join('');
    }
}

function openCarDetails(carId) {
    localStorage.setItem('selectedCarId', carId);
    window.location.href = 'details.html';
}
