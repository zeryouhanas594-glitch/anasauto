# AutoMarket - Modern Car Marketplace Website

A fully functional, realistic car marketplace website built with HTML, CSS, and JavaScript. Features a modern, responsive design with real-world functionality similar to AutoTrader or Cars.com.

## 🎯 Features

### 1. **Navbar & Navigation**
- Logo: "AutoMarket" with car icon
- Navigation links: Home, Cars, Sell Your Car, About, Contact
- Search bar with live functionality
- Dark/Light theme toggle
- User account icon
- Mobile hamburger menu

### 2. **Hero Section**
- Eye-catching gradient background
- "Find Your Dream Car" headline
- Advanced search form with:
  - Brand dropdown (Toyota, BMW, Mercedes, Audi, Honda, Volkswagen)
  - Price range slider ($5,000 - $100,000)
  - Year selection dropdown
  - Fuel type filter (Petrol, Diesel, Electric, Hybrid)

### 3. **Featured Cars Carousel**
- Auto-scrolling carousel showing featured vehicles
- Smooth navigation with left/right arrow buttons
- Quick preview of each car

### 4. **Car Listings Section**
- Grid layout with responsive columns
- Sidebar filters:
  - Brand checkboxes
  - Price range slider with real-time display
  - Fuel type selection
  - Year range filters
- Main display:
  - Sort by: Featured, Price (Low/High), Newest, Lowest Mileage
  - Car cards with:
    - High-quality images
    - Car name and model
    - Mileage with tachometer icon
    - Year badge
    - Fuel type
    - Transmission
    - Price in bold
    - "View Details" button
- Smooth animations on hover
- "No results" message when filters match nothing

### 5. **Car Details Page**
- **Image Gallery**
  - Large main image display
  - Thumbnail gallery for additional images
  - Click thumbnails to change main image
  - Featured badge

- **Car Information**
  - Full specifications:
    - Engine displacement
    - Power (bhp)
    - Torque (Nm)
    - 0-100 acceleration time
    - Transmission type
    - Fuel tank capacity
    - Fuel efficiency (km/l)
    - Dimensions (length, width, height)
    - Curb weight
  
  - **Quick Info Section**
    - Mileage
    - Year
    - Fuel type
    - Transmission

  - **Contact Options**
    - Call Seller button
    - WhatsApp button (integrates with WhatsApp Web)
  
  - **Seller Information**
    - Seller profile picture
    - Name and member status
    - Rating and review count
  
  - **Features & Equipment**
    - Touchscreen Infotainment
    - 360° Camera
    - Climate Control
    - Leather Seats
    - Panoramic Sunroof
    - Adaptive Suspension
    - Blind Spot Detection
    - Apple CarPlay & Android Auto
  
  - **Service History Timeline**
    - Visual timeline of maintenance records
    - Dates and service descriptions
  
  - **Similar Cars**
    - Recommendations based on brand and price
    - Easy navigation to other listings

### 6. **Customer Reviews Section**
- Verified buyer testimonials
- Star ratings (5-star system)
- Reviewer avatars and names
- Timestamps

### 7. **FAQ Section**
- Expandable accordion format
- 6 common questions covered:
  - How to search for a car
  - Price negotiation information
  - Payment methods
  - Selling a car
  - Vehicle inspection process
  - Return policy

### 8. **Footer**
- Company information
- Quick navigation links
- Contact details
- Social media links
- Newsletter subscription form
- Privacy, Terms, and Cookie policy links

### 9. **Dark/Light Mode**
- Toggle button in navbar
- Smooth transitions
- Persists across page reloads using localStorage
- Optimized color schemes for both modes

### 10. **Responsive Design**
- **Desktop**: Full grid layout with sidebars
- **Tablet**: Adjusted grid and spacing
- **Mobile**: Single column layout, hamburger menu
- Touch-friendly buttons and navigation

## 📊 Sample Car Data (12 Vehicles)

1. **Toyota Corolla 2020** - $18,000
   - 50,000 km | Petrol | Automatic

2. **BMW 3 Series 2019** - $28,500
   - 40,000 km | Diesel | Automatic

3. **Mercedes C-Class 2021** - $35,000
   - 25,000 km | Petrol | Automatic

4. **Audi A4 2018** - $24,000
   - 60,000 km | Diesel | Automatic

5. **Honda Civic 2022** - $22,000
   - 15,000 km | Petrol | Manual

6. **Volkswagen Jetta 2020** - $19,500
   - 35,000 km | Petrol | Automatic

7. **Toyota Camry 2021** - $32,000
   - 20,000 km | Hybrid | Automatic

8. **BMW 5 Series 2020** - $45,000
   - 30,000 km | Diesel | Automatic

9. **Mercedes E-Class 2022** - $55,000
   - 12,000 km | Petrol | Automatic

10. **Audi A6 2021** - $42,000
    - 18,000 km | Diesel | Automatic

11. **Honda Accord 2019** - $21,000
    - 45,000 km | Petrol | Automatic

12. **Volkswagen Passat 2021** - $26,000
    - 22,000 km | Petrol | Automatic

## 🎨 Design Features

- **Modern UI/UX**
  - Clean, minimalist design
  - Consistent color scheme (Primary: Pink, Secondary: Blue)
  - Professional typography
  - Subtle shadows and depth

- **Smooth Animations**
  - Card hover effects (lift and shadow)
  - Fade-in animations on load
  - Smooth scroll behavior
  - Carousel transitions

- **Color Scheme**
  - Primary Color: #e83e8c (Pink)
  - Secondary Color: #007bff (Blue)
  - Success: #28a745 (Green)
  - Warning: #ffc107 (Yellow)
  - Danger: #dc3545 (Red)

- **Accessibility**
  - Semantic HTML structure
  - ARIA labels for icons
  - High contrast text
  - Keyboard navigation support

## 🔧 Functionality

### Working Search & Filters
- Real-time filtering by:
  - Brand
  - Price range
  - Year
  - Fuel type
- Multiple selection support
- Instant results update
- Reset filters button

### Interactive Features
- Image gallery with thumbnail selection
- Carousel with navigation controls
- FAQ accordion expanding/collapsing
- Theme toggle (Dark/Light mode)
- Wishlist functionality
- Contact buttons with alerts

### LocalStorage Integration
- Saves user theme preference
- Remembers selected car for details page
- Preserves filter states

## 📁 File Structure

```
CARSSHOP/
├── index.html          # Main homepage
├── details.html        # Car details page
├── style.css           # Complete styling (responsive + dark mode)
├── script.js           # Main functionality (filtering, search, carousel)
└── details.js          # Car details page functionality
```

## 🚀 How to Use

1. **Open the Website**
   - Open `index.html` in any modern web browser

2. **Browse Cars**
   - Use the hero search form to search by brand, price, year, and fuel type
   - Use sidebar filters for more detailed filtering
   - Sort results by price, newest, or lowest mileage

3. **View Car Details**
   - Click "View Details" on any car card
   - Browse the image gallery
   - View complete specifications
   - Check service history
   - See similar cars

4. **Toggle Theme**
   - Click the moon/sun icon in the navbar
   - Your preference is saved

5. **Contact Seller**
   - Click "Call Seller" for phone contact
   - Click "WhatsApp" to message on WhatsApp

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 💡 Customization

### Adding More Cars
Open `script.js` and add to the `carsData` array:

```javascript
{
    id: 13,
    name: "Your Brand",
    model: "Model Year",
    price: 25000,
    mileage: 30000,
    year: 2021,
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://image-url.com/car.jpg",
    featured: true,
    // ... other specifications
}
```

### Changing Colors
Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #e83e8c;
    --secondary-color: #007bff;
    /* ... other colors */
}
```

### Modifying Filters
Edit the filter categories in `script.js` `setupBrandCheckboxes()`, `setupFuelCheckboxes()`, etc.

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## ✨ Advanced Features Included

✅ Multi-select filtering
✅ Real-time price slider adjustment
✅ Carousel with smooth scrolling
✅ Dark mode with persistence
✅ Image gallery with thumbnails
✅ Service history timeline
✅ Similar cars recommendations
✅ FAQ accordion
✅ Responsive grid layout
✅ Mobile hamburger menu
✅ Social media links
✅ Newsletter subscription form
✅ Contact information
✅ Customer reviews section
✅ Smooth hover animations
✅ Loading states
✅ Empty state handling

## 🔐 Privacy & Security

- No data is stored on external servers
- All data stored locally using localStorage (theme only)
- No cookies are set
- HTTPS recommended for production

## 📞 Contact Information

The website includes dummy contact information for demonstration:
- Phone: +1 (555) 123-4567
- Email: support@automarket.com
- Address: 123 Auto Street, Car City, CC 12345

## 🎓 Learning Resources

This project demonstrates:
- HTML5 semantic structure
- Advanced CSS (Grid, Flexbox, Gradients, Animations)
- Vanilla JavaScript (No frameworks)
- DOM manipulation
- Event handling
- Array methods (filter, map, sort)
- LocalStorage API
- Responsive design techniques
- Accessibility best practices

## 📄 License

This project is free to use and modify for personal and commercial purposes.

---

**Created**: March 2024
**Last Updated**: March 2024

Happy car shopping! 🚗
