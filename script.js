// Realistic Car Data - 50 Real Cars
const carsData = [
    {
        id: 1,
        name: "Toyota",
        model: "Corolla 2020",
        price: 18000,
        mileage: 50000,
        year: 2020,
        fuel: "Petrol",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1642130204821-74126d1cb88e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: true,
        engine: "1.6L",
        power: "120 bhp",
        torque: "145 Nm",
        acceleration: "10.2 seconds",
        tank: "50L",
        fuelMileage: "16-18 km/l",
        length: "4,630 mm",
        width: "1,780 mm",
        height: "1,435 mm",
        weight: "1,290 kg",
        description: "Reliable and fuel-efficient compact sedan. Perfect for daily commuting with excellent resale value.",
        seller: "Ahmed Hassan",
        sellerRating: 4.8,
        reviews: 156,
        images: [
            "https://images.unsplash.com/photo-1642130204821-74126d1cb88e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1761399707193-636597471f70?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1728315640904-b38019d170a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1579108041833-8b6f5f59b8e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 2,
        name: "BMW",
        model: "3 Series 2019",
        price: 28500,
        mileage: 40000,
        year: 2019,
        fuel: "Diesel",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1687184471624-a7128c42c0a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: true,
        engine: "2.0L",
        power: "190 bhp",
        torque: "400 Nm",
        acceleration: "7.8 seconds",
        tank: "55L",
        fuelMileage: "18-22 km/l",
        length: "4,713 mm",
        width: "1,827 mm",
        height: "1,442 mm",
        weight: "1,495 kg",
        description: "Luxury German sedan with advanced technology and superior performance. Recently serviced.",
        seller: "Premium Auto Dealers",
        sellerRating: 4.9,
        reviews: 203,
        images: [
            "https://images.unsplash.com/photo-1687184471624-a7128c42c0a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1657769207339-562f3d9207a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1658245144084-ca79936e3dcc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1653751749083-63c81f5f3d00?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 3,
        name: "Mercedes",
        model: "C-Class 2021",
        price: 35000,
        mileage: 25000,
        year: 2021,
        fuel: "Petrol",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1686562483617-3cf08d81e117?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: true,
        engine: "2.0L",
        power: "200 bhp",
        torque: "300 Nm",
        acceleration: "7.3 seconds",
        tank: "66L",
        fuelMileage: "15-18 km/l",
        length: "4,686 mm",
        width: "1,890 mm",
        height: "1,426 mm",
        weight: "1,620 kg",
        description: "Premium luxury sedan with cutting-edge technology and superior comfort. Pristine condition.",
        seller: "Elite Motors",
        sellerRating: 4.7,
        reviews: 189,
        images: [
            "https://images.unsplash.com/photo-1686562483617-3cf08d81e117?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1652549423957-d9c4445ee9bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1664626670384-21fad2ee8610?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1660108232503-33f97f4bf727?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 4,
        name: "Audi",
        model: "A4 2018",
        price: 24000,
        mileage: 60000,
        year: 2018,
        fuel: "Diesel",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1606611013016-969c19d23311?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: false,
        engine: "2.0L",
        power: "150 bhp",
        torque: "320 Nm",
        acceleration: "8.9 seconds",
        tank: "63L",
        fuelMileage: "17-20 km/l",
        length: "4,729 mm",
        width: "1,842 mm",
        height: "1,432 mm",
        weight: "1,540 kg",
        description: "Elegant German engineering with powerful diesel engine. Excellent condition with full service history.",
        seller: "Ahmed Hassan",
        sellerRating: 4.8,
        reviews: 142,
        images: [
            "https://images.unsplash.com/photo-1606611013016-969c19d23311?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1495570112902-6b471ef2ecea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1566023967268-de0679c7ec30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 5,
        name: "Honda",
        model: "Civic 2022",
        price: 22000,
        mileage: 15000,
        year: 2022,
        fuel: "Petrol",
        transmission: "Manual",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: false,
        engine: "1.5L",
        power: "130 bhp",
        torque: "160 Nm",
        acceleration: "9.8 seconds",
        tank: "50L",
        fuelMileage: "19-21 km/l",
        length: "4,667 mm",
        width: "1,799 mm",
        height: "1,415 mm",
        weight: "1,350 kg",
        description: "Modern compact sedan with excellent fuel efficiency and sporty design.",
        seller: "City Motors",
        sellerRating: 4.6,
        reviews: 98,
        images: [
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1566023967268-de0679c7ec30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 6,
        name: "Volkswagen",
        model: "Jetta 2020",
        price: 19500,
        mileage: 35000,
        year: 2020,
        fuel: "Petrol",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1494976852955-3277c3a0487f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: false,
        engine: "1.4L",
        power: "110 bhp",
        torque: "140 Nm",
        acceleration: "11.0 seconds",
        tank: "55L",
        fuelMileage: "17-19 km/l",
        length: "4,634 mm",
        width: "1,799 mm",
        height: "1,486 mm",
        weight: "1,326 kg",
        description: "Spacious and reliable sedan with excellent trunk space. Perfect family car.",
        seller: "Premium Auto Dealers",
        sellerRating: 4.5,
        reviews: 76,
        images: [
            "https://images.unsplash.com/photo-1494976852955-3277c3a0487f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1606611013016-969c19d23311?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 7,
        name: "Toyota",
        model: "Camry 2021",
        price: 32000,
        mileage: 20000,
        year: 2021,
        fuel: "Hybrid",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: true,
        engine: "2.5L Hybrid",
        power: "208 bhp",
        torque: "236 Nm",
        acceleration: "8.5 seconds",
        tank: "50L",
        fuelMileage: "22-25 km/l",
        length: "4,885 mm",
        width: "1,840 mm",
        height: "1,455 mm",
        weight: "1,560 kg",
        description: "Eco-friendly hybrid sedan with amazing fuel efficiency and smooth ride.",
        seller: "Green Motors",
        sellerRating: 4.9,
        reviews: 167,
        images: [
            "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1566023967268-de0679c7ec30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 8,
        name: "BMW",
        model: "5 Series 2020",
        price: 45000,
        mileage: 30000,
        year: 2020,
        fuel: "Diesel",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1495570112902-6b471ef2ecea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: false,
        engine: "3.0L",
        power: "265 bhp",
        torque: "620 Nm",
        acceleration: "5.9 seconds",
        tank: "68L",
        fuelMileage: "19-22 km/l",
        length: "4,975 mm",
        width: "1,868 mm",
        height: "1,477 mm",
        weight: "1,700 kg",
        description: "Executive luxury sedan with adaptive suspension and premium interior.",
        seller: "Elite Motors",
        sellerRating: 4.8,
        reviews: 145,
        images: [
            "https://images.unsplash.com/photo-1495570112902-6b471ef2ecea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1566023967268-de0679c7ec30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 9,
        name: "Mercedes",
        model: "E-Class 2022",
        price: 55000,
        mileage: 12000,
        year: 2022,
        fuel: "Petrol",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: true,
        engine: "2.0L Turbo",
        power: "255 bhp",
        torque: "370 Nm",
        acceleration: "6.3 seconds",
        tank: "66L",
        fuelMileage: "14-16 km/l",
        length: "4,969 mm",
        width: "1,899 mm",
        height: "1,473 mm",
        weight: "1,750 kg",
        description: "Top-of-the-line luxury sedan with state-of-the-art technology and supreme comfort.",
        seller: "Luxury Motors",
        sellerRating: 5.0,
        reviews: 210,
        images: [
            "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1566023967268-de0679c7ec30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 10,
        name: "Audi",
        model: "A6 2021",
        price: 42000,
        mileage: 18000,
        year: 2021,
        fuel: "Diesel",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1494976852955-3277c3a0487f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: false,
        engine: "2.0L TDI",
        power: "190 bhp",
        torque: "400 Nm",
        acceleration: "8.0 seconds",
        tank: "73L",
        fuelMileage: "20-23 km/l",
        length: "4,939 mm",
        width: "1,886 mm",
        height: "1,467 mm",
        weight: "1,705 kg",
        description: "Executive sedan with virtual cockpit and premium leather interior.",
        seller: "Elite Motors",
        sellerRating: 4.7,
        reviews: 156,
        images: [
            "https://images.unsplash.com/photo-1494976852955-3277c3a0487f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1606611013016-969c19d23311?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 11,
        name: "Honda",
        model: "Accord 2019",
        price: 21000,
        mileage: 45000,
        year: 2019,
        fuel: "Petrol",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: false,
        engine: "1.5L Turbo",
        power: "192 bhp",
        torque: "260 Nm",
        acceleration: "7.8 seconds",
        tank: "56L",
        fuelMileage: "18-20 km/l",
        length: "4,883 mm",
        width: "1,862 mm",
        height: "1,450 mm",
        weight: "1,540 kg",
        description: "Spacious and comfortable sedan with excellent warranty support.",
        seller: "City Motors",
        sellerRating: 4.6,
        reviews: 112,
        images: [
            "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1606611013016-969c19d23311?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1566023967268-de0679c7ec30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    {
        id: 12,
        name: "Volkswagen",
        model: "Passat 2021",
        price: 26000,
        mileage: 22000,
        year: 2021,
        fuel: "Petrol",
        transmission: "Automatic",
        image: "https://images.unsplash.com/photo-1495570112902-6b471ef2ecea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        featured: false,
        engine: "1.4L TSI",
        power: 150,
        torque: 250,
        acceleration: 8.9,
        tank: 60,
        fuelMileage: "18-20 km/l",
        length: "4,768 mm",
        width: "1,832 mm",
        height: "1,456 mm",
        weight: "1,575 kg",
        description: "Mid-size executive sedan with advanced safety features.",
        seller: "Premium Auto Dealers",
        sellerRating: 4.5,
        reviews: 89,
        images: [
            "https://images.unsplash.com/photo-1495570112902-6b471ef2ecea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1566023967268-de0679c7ec30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        ]
    },
    { id: 13, name: "Ford", model: "Focus 2022", price: 19500, mileage: 32000, year: 2022, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "1.5L", power: "120 bhp", torque: "150 Nm", acceleration: "10.5 seconds", tank: "50L", fuelMileage: "16-18 km/l", length: "4,372 mm", width: "1,823 mm", height: "1,518 mm", weight: "1,320 kg", description: "Sporty hatchback with excellent handling.", seller: "Ahmed Hassan", sellerRating: 4.4, reviews: 68, images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 14, name: "Hyundai", model: "Elantra 2023", price: 16500, mileage: 8000, year: 2023, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.0L", power: "150 bhp", torque: "179 Nm", acceleration: "9.2 seconds", tank: "50L", fuelMileage: "17-19 km/l", length: "4,630 mm", width: "1,799 mm", height: "1,456 mm", weight: "1,315 kg", description: "Affordable sedan with modern features.", seller: "City Motors", sellerRating: 4.3, reviews: 52, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 15, name: "Kia", model: "Forte 2022", price: 17500, mileage: 25000, year: 2022, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.0L", power: "160 bhp", torque: "195 Nm", acceleration: "8.8 seconds", tank: "51L", fuelMileage: "18-20 km/l", length: "4,645 mm", width: "1,815 mm", height: "1,435 mm", weight: "1,365 kg", description: "Stylish compact sedan with sporty design.", seller: "Premium Auto Dealers", sellerRating: 4.4, reviews: 71, images: ["https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 16, name: "Nissan", model: "Altima 2021", price: 22500, mileage: 42000, year: 2021, fuel: "Petrol", transmission: "CVT", image: "https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.5L", power: "180 bhp", torque: "245 Nm", acceleration: "8.3 seconds", tank: "60L", fuelMileage: "19-21 km/l", length: "4,876 mm", width: "1,852 mm", height: "1,483 mm", weight: "1,575 kg", description: "Midsize sedan with smooth driving experience.", seller: "Ahmed Hassan", sellerRating: 4.5, reviews: 95, images: ["https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 17, name: "BMW", model: "X3 2022", price: 42000, mileage: 18000, year: 2022, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: true, engine: "2.0L TDI", power: "190 bhp", torque: "400 Nm", acceleration: "7.9 seconds", tank: "60L", fuelMileage: "19-22 km/l", length: "4,718 mm", width: "1,891 mm", height: "1,676 mm", weight: "1,728 kg", description: "Premium compact SUV with excellent performance.", seller: "Elite Motors", sellerRating: 4.9, reviews: 178, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 18, name: "Mercedes", model: "GLC 2022", price: 48000, mileage: 22000, year: 2022, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.0L Turbo", power: "245 bhp", torque: "370 Nm", acceleration: "6.8 seconds", tank: "60L", fuelMileage: "17-19 km/l", length: "4,635 mm", width: "1,890 mm", height: "1,629 mm", weight: "1,840 kg", description: "Luxury compact SUV with premium interior.", seller: "Luxury Motors", sellerRating: 4.8, reviews: 134, images: ["https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 19, name: "Audi", model: "Q5 2023", price: 52000, mileage: 12000, year: 2023, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: true, engine: "2.0L TDI", power: "180 bhp", torque: "390 Nm", acceleration: "8.1 seconds", tank: "65L", fuelMileage: "20-23 km/l", length: "4,678 mm", width: "1,896 mm", height: "1,676 mm", weight: "1,825 kg", description: "Premium SUV with advanced technology.", seller: "Elite Motors", sellerRating: 4.9, reviews: 165, images: ["https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 20, name: "Honda", model: "CR-V 2022", price: 28000, mileage: 26000, year: 2022, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "1.5L Turbo", power: "193 bhp", torque: "243 Nm", acceleration: "8.2 seconds", tank: "55L", fuelMileage: "18-20 km/l", length: "4,694 mm", width: "1,855 mm", height: "1,691 mm", weight: "1,615 kg", description: "Popular compact SUV with spacious cargo.", seller: "City Motors", sellerRating: 4.7, reviews: 143, images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 21, name: "Toyota", model: "RAV4 2023", price: 32500, mileage: 14000, year: 2023, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: true, engine: "2.5L", power: "203 bhp", torque: "246 Nm", acceleration: "7.8 seconds", tank: "70L", fuelMileage: "18-20 km/l", length: "4,630 mm", width: "1,865 mm", height: "1,685 mm", weight: "1,720 kg", description: "Reliable SUV with great off-road capability.", seller: "Green Motors", sellerRating: 4.8, reviews: 152, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 22, name: "Volkswagen", model: "Tiguan 2022", price: 26500, mileage: 32000, year: 2022, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.0L TDI", power: "150 bhp", torque: "360 Nm", acceleration: "9.3 seconds", tank: "60L", fuelMileage: "19-22 km/l", length: "4,486 mm", width: "1,839 mm", height: "1,605 mm", weight: "1,656 kg", description: "Compact SUV with excellent handling.", seller: "Premium Auto Dealers", sellerRating: 4.6, reviews: 108, images: ["https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 23, name: "BMW", model: "X5 2021", price: 62000, mileage: 32000, year: 2021, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1495570112902-6b471ef2ecea\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "3.0L", power: "286 bhp", torque: "600 Nm", acceleration: "5.5 seconds", tank: "85L", fuelMileage: "18-20 km/l", length: "4,948 mm", width: "1,938 mm", height: "1,757 mm", weight: "2,120 kg", description: "Luxury SUV with exceptional performance.", seller: "Luxury Motors", sellerRating: 4.9, reviews: 189, images: ["https://images.unsplash.com/photo-1495570112902-6b471ef2ecea\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 24, name: "Mercedes", model: "GLE 2022", price: 65000, mileage: 28000, year: 2022, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: true, engine: "2.0L Turbo", power: "255 bhp", torque: "370 Nm", acceleration: "6.5 seconds", tank: "80L", fuelMileage: "15-17 km/l", length: "4,945 mm", width: "1,958 mm", height: "1,777 mm", weight: "2,085 kg", description: "Full-size luxury SUV with premium tech.", seller: "Elite Motors", sellerRating: 4.8, reviews: 167, images: ["https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 25, name: "Audi", model: "Q7 2021", price: 58000, mileage: 38000, year: 2021, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "3.0L TDI", power: "286 bhp", torque: "600 Nm", acceleration: "5.9 seconds", tank: "80L", fuelMileage: "17-20 km/l", length: "5,053 mm", width: "1,970 mm", height: "1,736 mm", weight: "2,256 kg", description: "7-seater luxury SUV with advanced features.", seller: "Elite Motors", sellerRating: 4.9, reviews: 156, images: ["https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 26, name: "Ford", model: "Mustang 2022", price: 35000, mileage: 22000, year: 2022, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.3L Turbo", power: "310 bhp", torque: "420 Nm", acceleration: "5.8 seconds", tank: "61L", fuelMileage: "14-16 km/l", length: "4,784 mm", width: "1,933 mm", height: "1,396 mm", weight: "1,529 kg", description: "Iconic American muscle car with sporty appeal.", seller: "Ahmed Hassan", sellerRating: 4.7, reviews: 124, images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 27, name: "Hyundai", model: "Tucson 2023", price: 24000, mileage: 10000, year: 2023, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.0L", power: "150 bhp", torque: "192 Nm", acceleration: "9.4 seconds", tank: "60L", fuelMileage: "18-20 km/l", length: "4,630 mm", width: "1,860 mm", height: "1,650 mm", weight: "1,640 kg", description: "Affordable compact SUV with modern style.", seller: "City Motors", sellerRating: 4.5, reviews: 92, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 28, name: "Kia", model: "Sportage 2022", price: 22500, mileage: 28000, year: 2022, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.0L CRDi", power: "180 bhp", torque: "400 Nm", acceleration: "8.7 seconds", tank: "65L", fuelMileage: "20-22 km/l", length: "4,595 mm", width: "1,870 mm", height: "1,625 mm", weight: "1,715 kg", description: "Stylish compact SUV with great value.", seller: "Premium Auto Dealers", sellerRating: 4.6, reviews: 105, images: ["https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 29, name: "Nissan", model: "Rogue 2021", price: 25000, mileage: 35000, year: 2021, fuel: "Petrol", transmission: "CVT", image: "https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.5L", power: 170, torque: 240, acceleration: 8.4, tank: 60, fuelMileage: "19-21 km/l", length: "4,624 mm", width: "1,823 mm", height: "1,636 mm", weight: "1,670 kg", description: "Spacious compact SUV with comfortable seating.", seller: "Ahmed Hassan", sellerRating: 4.6, reviews: 118, images: ["https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 30, name: "BMW", model: "7 Series 2020", price: 75000, mileage: 48000, year: 2020, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "3.0L", power: "320 bhp", torque: "680 Nm", acceleration: "5.2 seconds", tank: "82L", fuelMileage: "16-18 km/l", length: "5,238 mm", width: "1,902 mm", height: "1,498 mm", weight: "1,920 kg", description: "Top luxury sedan with chauffeur comfort.", seller: "Luxury Motors", sellerRating: 4.9, reviews: 145, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1595999676846-cd3d27a496fc\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 31, name: "Mercedes", model: "S-Class 2021", price: 82000, mileage: 42000, year: 2021, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: true, engine: "3.0L Turbo", power: "367 bhp", torque: "500 Nm", acceleration: "5.1 seconds", tank: "90L", fuelMileage: "14-16 km/l", length: "5,256 mm", width: "1,899 mm", height: "1,503 mm", weight: "1,950 kg", description: "Ultimate luxury sedan with cutting-edge tech.", seller: "Ultra Luxury Motors", sellerRating: 5.0, reviews: 178, images: ["https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 32, name: "Audi", model: "A8 2020", price: 72000, mileage: 52000, year: 2020, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "3.0L TDI", power: "286 bhp", torque: "620 Nm", acceleration: "5.7 seconds", tank: "85L", fuelMileage: "17-19 km/l", length: "5,182 mm", width: "1,945 mm", height: "1,490 mm", weight: "1,895 kg", description: "Executive flagship with AI technology.", seller: "Ultra Luxury Motors", sellerRating: 4.9, reviews: 134, images: ["https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 33, name: "Toyota", model: "Prius 2023", price: 29500, mileage: 5000, year: 2023, fuel: "Hybrid", transmission: "Automatic", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: true, engine: "1.8L Hybrid", power: "122 bhp", torque: "163 Nm", acceleration: "10.0 seconds", tank: "43L", fuelMileage: "25-28 km/l", length: "4,645 mm", width: "1,760 mm", height: "1,470 mm", weight: "1,395 kg", description: "Super fuel-efficient hybrid with eco-friendly tech.", seller: "Green Motors", sellerRating: 4.9, reviews: 201, images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 34, name: "Honda", model: "Jazz 2022", price: 15500, mileage: 24000, year: 2022, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "1.2L", power: "90 bhp", torque: "110 Nm", acceleration: "11.2 seconds", tank: "40L", fuelMileage: "20-22 km/l", length: "3,982 mm", width: "1,694 mm", height: "1,537 mm", weight: "1,156 kg", description: "Compact hatchback with flexible seating.", seller: "City Motors", sellerRating: 4.5, reviews: 87, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 35, name: "Volkswagen", model: "Polo 2023", price: 13500, mileage: 8000, year: 2023, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "1.0L", power: "80 bhp", torque: "95 Nm", acceleration: 12.0, tank: 40, fuelMileage: "21-23 km/l", length: "3,995 mm", width: "1,751 mm", height: "1,505 mm", weight: "1,097 kg", description: "Budget-friendly hatchback with quality build.", seller: "Premium Auto Dealers", sellerRating: 4.4, reviews: 64, images: ["https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 36, name: "Ford", model: "EcoSport 2022", price: 16500, mileage: 30000, year: 2022, fuel: "Petrol", transmission: "Manual", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "1.5L", power: "123 bhp", torque: "150 Nm", acceleration: 10.5, tank: 52, fuelMileage: "17-19 km/l", length: "4,073 mm", width: "1,765 mm", height: "1,609 mm", weight: "1,249 kg", description: "Entry SUV with rugged style.", seller: "Ahmed Hassan", sellerRating: 4.3, reviews: 51, images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 37, name: "Hyundai", model: "i20 2023", price: 12500, mileage: 6000, year: 2023, fuel: "Petrol", transmission: "Manual", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "1.2L", power: "82 bhp", torque: "112 Nm", acceleration: 11.8, tank: 37, fuelMileage: "20-22 km/l", length: "3,995 mm", width: "1,729 mm", height: "1,505 mm", weight: "1,085 kg", description: "Affordable budget city car.", seller: "City Motors", sellerRating: 4.2, reviews: 42, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 38, name: "Kia", model: "Seltos 2023", price: 19500, mileage: 12000, year: 2023, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: true, engine: "1.4L", power: "140 bhp", torque: "171 Nm", acceleration: 9.2, tank: 53, fuelMileage: "19-21 km/l", length: "4,315 mm", width: "1,800 mm", height: "1,600 mm", weight: "1,360 kg", description: "Stylish compact SUV with modern features.", seller: "Premium Auto Dealers", sellerRating: 4.7, reviews: 139, images: ["https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 39, name: "Nissan", model: "Sentra 2022", price: 16500, mileage: 28000, year: 2022, fuel: "Petrol", transmission: "CVT", image: "https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "1.6L", power: "122 bhp", torque: "145 Nm", acceleration: 9.8, tank: 42, fuelMileage: "19-21 km/l", length: "4,628 mm", width: "1,799 mm", height: "1,441 mm", weight: "1,300 kg", description: "Affordable compact sedan with decent power.", seller: "Ahmed Hassan", sellerRating: 4.4, reviews: 73, images: ["https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 40, name: "Toyota", model: "Highlander 2021", price: 42000, mileage: 45000, year: 2021, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "3.5L", power: 295, torque: 362, acceleration: 7.0, tank: 72, fuelMileage: "15-17 km/l", length: "4,965 mm", width: "1,932 mm", height: "1,747 mm", weight: "2,160 kg", description: "7-seater family SUV with third-row seating.", seller: "Green Motors", sellerRating: 4.8, reviews: 168, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 41, name: "BMW", model: "M3 2021", price: 68000, mileage: 32000, year: 2021, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: true, engine: "3.0L Twin-Turbo", power: 503, torque: 479, acceleration: 3.4, tank: 59, fuelMileage: "12-14 km/l", length: "4,794 mm", width: "1,920 mm", height: "1,448 mm", weight: "1,645 kg", description: "High-performance sports sedan.", seller: "Ultra Luxury Motors", sellerRating: 5.0, reviews: 156, images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 42, name: "Mercedes", model: "AMG C63 2021", price: 72000, mileage: 28000, year: 2021, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: true, engine: "4.0L Twin-Turbo", power: 510, torque: 700, acceleration: 3.5, tank: 66, fuelMileage: "11-13 km/l", length: "4,756 mm", width: "1,890 mm", height: "1,426 mm", weight: "1,765 kg", description: "Ultimate performance sedan with superb handling.", seller: "Ultra Luxury Motors", sellerRating: 5.0, reviews: 189, images: ["https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 43, name: "Audi", model: "RS5 2021", price: 65000, mileage: 35000, year: 2021, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.9L Twin-Turbo", power: 450, torque: 580, acceleration: 3.9, tank: 60, fuelMileage: "13-15 km/l", length: "4,751 mm", width: "1,896 mm", height: "1,393 mm", weight: "1,665 kg", description: "Sporty performance coupe with Audi precision.", seller: "Ultra Luxury Motors", sellerRating: 4.9, reviews: 134, images: ["https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 44, name: "Ford", model: "Explorer 2022", price: 38000, mileage: 24000, year: 2022, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.3L Turbo", power: 290, torque: 410, acceleration: 6.2, tank: 70, fuelMileage: "16-18 km/l", length: "5,037 mm", width: "1,981 mm", height: "1,772 mm", weight: "2,090 kg", description: "3-row family SUV with powerful engine.", seller: "Premium Auto Dealers", sellerRating: 4.6, reviews: 116, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 45, name: "Honda", model: "Pilot 2021", price: 36000, mileage: 38000, year: 2021, fuel: "Petrol", transmission: "Automatic", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "3.5L", power: 280, torque: 355, acceleration: 6.8, tank: 80, fuelMileage: "16-18 km/l", length: "4,956 mm", width: "1,983 mm", height: "1,748 mm", weight: "2,045 kg", description: "3-row family SUV with Honda reliability.", seller: "City Motors", sellerRating: 4.7, reviews: 142, images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 46, name: "Volkswagen", model: "Transporter 2022", price: 32000, mileage: 22000, year: 2022, fuel: "Diesel", transmission: "Manual", image: "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.0L TDI", power: 150, torque: 360, acceleration: 10.2, tank: 75, fuelMileage: "18-20 km/l", length: "5,289 mm", width: "1,904 mm", height: "1,955 mm", weight: "2,040 kg", description: "Commercial van with cargo space.", seller: "Ahmed Hassan", sellerRating: 4.5, reviews: 82, images: ["https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 47, name: "Hyundai", model: "Creta 2023", price: 18500, mileage: 8000, year: 2023, fuel: "Petrol", transmission: "Manual", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "1.2L", power: 82, torque: 114, acceleration: 12.0, tank: 50, fuelMileage: "19-21 km/l", length: "4,270 mm", width: "1,770 mm", height: "1,600 mm", weight: "1,275 kg", description: "Compact SUV with modern styling.", seller: "City Motors", sellerRating: 4.5, reviews: 74, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 48, name: "Kia", model: "Sorento 2021", price: 32000, mileage: 35000, year: 2021, fuel: "Diesel", transmission: "Automatic", image: "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "2.2L CRDi", power: 202, torque: 440, acceleration: 7.5, tank: 70, fuelMileage: "18-20 km/l", length: "4,780 mm", width: "1,890 mm", height: "1,680 mm", weight: "1,900 kg", description: "Mid-size SUV with 7 seats.", seller: "Premium Auto Dealers", sellerRating: 4.6, reviews: 128, images: ["https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 49, name: "Nissan", model: "Pathfinder 2022", price: 35000, mileage: 28000, year: 2022, fuel: "Petrol", transmission: "CVT", image: "https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: false, engine: "3.5L", power: 284, torque: 353, acceleration: 6.9, tank: 80, fuelMileage: "15-17 km/l", length: "4,897 mm", width: "1,904 mm", height: "1,755 mm", weight: "2,040 kg", description: "Mid-size 7-seater SUV with excellent comfort.", seller: "Ahmed Hassan", sellerRating: 4.6, reviews: 135, images: ["https://images.unsplash.com/photo-1494976852955-3277c3a0487f\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b786\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] },
    { id: 50, name: "Toyota", model: "Fortuner 2021", price: 44000, mileage: 42000, year: 2021, fuel: "Diesel", transmission: "Manual", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", featured: true, engine: "2.8L TDi", power: 204, torque: 500, acceleration: 9.4, tank: 80, fuelMileage: "17-19 km/l", length: "4,855 mm", width: "1,855 mm", height: "1,835 mm", weight: "2,265 kg", description: "Rugged 7-seater SUV with true off-road capability.", seller: "Green Motors", sellerRating: 4.8, reviews: 178, images: ["https://images.unsplash.com/photo-1552820728-8ac41f1ce891\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1606611013016-969c19d23311\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60", "https://images.unsplash.com/photo-1566023967268-de0679c7ec30\?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"] }
];

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    document.body.classList.add(savedTheme);
    updateThemeIcon(savedTheme);

    // Initialize components
    if (document.getElementById('cars-grid')) {
        displayCars(carsData);
        initializeFilters();
        initializeCarousel();
        setupEventListeners();
    }

    // Setup FAQ
    setupFAQ();
});

// ============================================
// THEME TOGGLE
// ============================================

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

function updateThemeIcon(theme) {
    const icon = document.getElementById('theme-toggle');
    if (icon) {
        icon.innerHTML = theme === 'dark-mode' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
}

// ============================================
// NAVBAR & MOBILE MENU
// ============================================

const hamburger = document.getElementById('hamburger');
if (hamburger) {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
    });
}

// ============================================
// CAR LISTING DISPLAY
// ============================================

function displayCars(cars) {
    const carsGrid = document.getElementById('cars-grid');
    const noResults = document.getElementById('no-results');
    const countDisplay = document.getElementById('count');

    if (!carsGrid) return;

    if (cars.length === 0) {
        carsGrid.innerHTML = '';
        noResults.style.display = 'block';
        countDisplay.textContent = '0';
        return;
    }

    noResults.style.display = 'none';
    countDisplay.textContent = cars.length;

    carsGrid.innerHTML = cars.map(car => `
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

// ============================================
// CAROUSEL
// ============================================

function initializeCarousel() {
    const carousel = document.getElementById('carousel');
    if (!carousel) return;

    const featuredCars = carsData.filter(car => car.featured);
    
    carousel.innerHTML = featuredCars.map(car => `
        <div class="carousel-item" onclick="openCarDetails(${car.id})">
            <div class="car-image">
                <img src="${car.image}" alt="${car.name} ${car.model}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22><rect fill=%22%23ddd%22 width=%22400%22 height=%22300%22/><text x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22%23999%22 text-anchor=%22middle%22 dy=%22.3em%22>Image Not Available</text></svg>'" loading="lazy">
            </div>
            <div class="car-card-content">
                <h3 class="car-card-title">${car.name} ${car.model}</h3>
                <div class="car-card-meta">
                    <span><i class="fas fa-tachometer-alt"></i> ${car.mileage.toLocaleString()} km</span>
                    <span><i class="fas fa-calendar"></i> ${car.year}</span>
                </div>
                <div class="car-price">$${car.price.toLocaleString()}</div>
            </div>
        </div>
    `).join('');

    setupCarouselControls();
}

function setupCarouselControls() {
    const carouselInner = document.getElementById('carousel');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    if (!prevBtn || !nextBtn) return;

    prevBtn.addEventListener('click', () => {
        if (carouselInner) {
            carouselInner.scrollBy({ left: -320, behavior: 'smooth' });
        }
    });

    nextBtn.addEventListener('click', () => {
        if (carouselInner) {
            carouselInner.scrollBy({ left: 320, behavior: 'smooth' });
        }
    });
}

// ============================================
// FILTERS
// ============================================

function initializeFilters() {
    setupBrandCheckboxes();
    setupFuelCheckboxes();
    setupYearCheckboxes();
    setupPriceSliders();
    setupSort();
}

function setupBrandCheckboxes() {
    const brands = [...new Set(carsData.map(car => car.name))];
    const container = document.getElementById('brand-checkboxes');
    
    if (container) {
        container.innerHTML = brands.map(brand => `
            <label>
                <input type="checkbox" value="${brand}" class="filter-checkbox" data-filter="brand">
                ${brand}
            </label>
        `).join('');

        document.querySelectorAll('.filter-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', applyFilters);
        });
    }
}

function setupFuelCheckboxes() {
    const fuels = [...new Set(carsData.map(car => car.fuel))];
    const container = document.getElementById('fuel-checkboxes');
    
    if (container) {
        container.innerHTML = fuels.map(fuel => `
            <label>
                <input type="checkbox" value="${fuel}" class="filter-checkbox" data-filter="fuel">
                ${fuel}
            </label>
        `).join('');

        document.querySelectorAll('.filter-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', applyFilters);
        });
    }
}

function setupYearCheckboxes() {
    const years = ['2024', '2023', '2022', '2021', '2020', '2019', '2018', '2015-2017'];
    const container = document.getElementById('year-checkboxes');
    
    if (container) {
        container.innerHTML = years.map(year => `
            <label>
                <input type="checkbox" value="${year}" class="filter-checkbox" data-filter="year">
                ${year}
            </label>
        `).join('');

        document.querySelectorAll('.filter-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', applyFilters);
        });
    }
}

function setupPriceSliders() {
    const filterPriceMin = document.getElementById('filter-price-min');
    const filterPriceMax = document.getElementById('filter-price-max');

    if (filterPriceMin && filterPriceMax) {
        const updatePriceDisplay = () => {
            const min = parseInt(filterPriceMin.value);
            const max = parseInt(filterPriceMax.value);
            
            if (min > max) {
                filterPriceMin.value = max;
            }
            if (max < min) {
                filterPriceMax.value = min;
            }

            document.getElementById('filter-price-display-min').textContent = min.toLocaleString();
            document.getElementById('filter-price-display-max').textContent = max.toLocaleString();
            applyFilters();
        };

        filterPriceMin.addEventListener('input', updatePriceDisplay);
        filterPriceMax.addEventListener('input', updatePriceDisplay);
    }

    // Hero search price sliders
    const priceMin = document.getElementById('price-min');
    const priceMax = document.getElementById('price-max');

    if (priceMin && priceMax) {
        const updateDisplay = () => {
            document.getElementById('price-display').textContent = priceMin.value.toLocaleString();
            document.getElementById('price-max-display').textContent = priceMax.value.toLocaleString();
        };

        priceMin.addEventListener('input', updateDisplay);
        priceMax.addEventListener('input', updateDisplay);
    }
}

function setupSort() {
    const sortBy = document.getElementById('sort-by');
    if (sortBy) {
        sortBy.addEventListener('change', applyFilters);
    }
}

function applyFilters() {
    let filtered = [...carsData];

    // Brand filter
    const brandCheckboxes = document.querySelectorAll('input[data-filter="brand"]:checked');
    if (brandCheckboxes.length > 0) {
        const brands = Array.from(brandCheckboxes).map(cb => cb.value);
        filtered = filtered.filter(car => brands.includes(car.name));
    }

    // Price filter
    const priceMin = document.getElementById('filter-price-min');
    const priceMax = document.getElementById('filter-price-max');
    if (priceMin && priceMax) {
        const min = parseInt(priceMin.value);
        const max = parseInt(priceMax.value);
        filtered = filtered.filter(car => car.price >= min && car.price <= max);
    }

    // Fuel filter
    const fuelCheckboxes = document.querySelectorAll('input[data-filter="fuel"]:checked');
    if (fuelCheckboxes.length > 0) {
        const fuels = Array.from(fuelCheckboxes).map(cb => cb.value);
        filtered = filtered.filter(car => fuels.includes(car.fuel));
    }

    // Year filter
    const yearCheckboxes = document.querySelectorAll('input[data-filter="year"]:checked');
    if (yearCheckboxes.length > 0) {
        const years = Array.from(yearCheckboxes).map(cb => cb.value);
        filtered = filtered.filter(car => {
            return years.some(year => {
                if (year === '2015-2017') {
                    return car.year >= 2015 && car.year <= 2017;
                }
                return car.year == year;
            });
        });
    }

    // Sort
    const sortBy = document.getElementById('sort-by');
    if (sortBy) {
        const sortValue = sortBy.value;
        switch(sortValue) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                filtered.sort((a, b) => b.year - a.year);
                break;
            case 'mileage':
                filtered.sort((a, b) => a.mileage - b.mileage);
                break;
            case 'featured':
            default:
                filtered.sort((a, b) => b.featured - a.featured);
        }
    }

    displayCars(filtered);
}

// ============================================
// SEARCH
// ============================================

function setupEventListeners() {
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            performSearch();
        });
    }

    const navbarSearch = document.getElementById('navbar-search');
    if (navbarSearch) {
        navbarSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    const resetBtn = document.getElementById('reset-filters');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }
}

function performSearch() {
    const brand = document.getElementById('brand-filter')?.value || '';
    const priceMin = document.getElementById('price-min')?.value || 5000;
    const priceMax = document.getElementById('price-max')?.value || 100000;
    const year = document.getElementById('year-filter')?.value || '';
    const fuel = document.getElementById('fuel-filter')?.value || '';

    let results = carsData;

    if (brand) {
        results = results.filter(car => car.name === brand);
    }

    results = results.filter(car => car.price >= priceMin && car.price <= priceMax);

    if (year) {
        results = results.filter(car => {
            if (year === '2015-2017') {
                return car.year >= 2015 && car.year <= 2017;
            }
            return car.year == year;
        });
    }

    if (fuel) {
        results = results.filter(car => car.fuel === fuel);
    }

    displayCars(results);
    
    // Scroll to results
    document.getElementById('cars')?.scrollIntoView({ behavior: 'smooth' });
}

function resetFilters() {
    // Clear all checkboxes
    document.querySelectorAll('.filter-checkbox').forEach(checkbox => {
        checkbox.checked = false;
    });

    // Reset price sliders
    const priceMin = document.getElementById('filter-price-min');
    const priceMax = document.getElementById('filter-price-max');
    if (priceMin) priceMin.value = 5000;
    if (priceMax) priceMax.value = 100000;

    // Reset displays
    document.getElementById('filter-price-display-min').textContent = '5000';
    document.getElementById('filter-price-display-max').textContent = '100000';

    // Display all cars
    displayCars(carsData);
}

// ============================================
// CAR DETAILS PAGE
// ============================================

function openCarDetails(carId) {
    localStorage.setItem('selectedCarId', carId);
    window.location.href = 'details.html';
}

// ============================================
// FAQ ACCORDION
// ============================================

function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', () => {
                // Close other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });
}

// ============================================
// EXPORT DATA FOR DETAILS PAGE
// ============================================

window.carsData = carsData;
