"use client"

import React, { useState, useEffect, useMemo } from "react"



// Constants
const WHATSAPP_NUMBER = "919167796864"
const GST_RATE = 0.05

export default function MenuPage() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  
  useEffect(() => {
    // Populate item prices on load
    populateItemPrices()
    updateCartDisplay()
  }, [])

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#1a1a1a",
        color: "#e0e0e0",
      }}
    >
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;700&display=swap");

        body {
          font-family: "Inter", sans-serif;
          background-color: #1a1a1a;
          color: #e0e0e0;
        }
        h1,
        h2,
        h3,
        h4 {
          font-family: "Playfair Display", serif;
          color: #d4af37;
        }
        .menu-category-title {
          position: relative;
          display: block;
          padding: 0 20px;
          margin-bottom: 2rem;
          font-size: 2.25rem;
          font-weight: 700;
          color: #d4af37;
          text-shadow: 0 0 5px rgba(212, 175, 55, 0.5);
          text-align: center;
        }
        .item-card {
          background-color: #2a2a2a;
          border: 1px solid #444;
          transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
          text-align: left;
        }
        .item-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
        }
        .price-tag {
          color: #d4af37;
          font-weight: 600;
        }
        .btn-primary {
          background-color: #d4af37;
          color: #1a1a1a;
          transition: background-color 0.2s ease-in-out, transform 0.1s ease-in-out;
        }
        .btn-primary:hover {
          background-color: #e6b800;
          transform: translateY(-1px);
        }
        .btn-secondary {
          background-color: #4a4a4a;
          color: #e0e0e0;
          transition: background-color 0.2s ease-in-out;
        }
        .btn-secondary:hover {
          background-color: #5a5a5a;
        }
        .cart-sidebar {
          transition: transform 0.3s ease-in-out;
          transform: translateX(100%);
        }
        .cart-sidebar.open {
          transform: translateX(0);
        }
        .modal-overlay {
          background-color: rgba(0, 0, 0, 0.7);
        }
        .modal-content {
          background-color: #2a2a2a;
          border: 1px solid #444;
          padding: 2rem;
          border-radius: 0.75rem;
        }
        @media (max-width: 768px) {
          .cart-sidebar {
            width: 90%;
            max-width: 320px;
          }
          .modal-content {
            width: 95%;
            margin: 1rem;
          }
          .menu-category-title {
            font-size: 1.75rem;
          }
          header {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }
        .text-d4af37 {
          color: #d4af37;
        }
        .border-d4af37 {
          border-color: #d4af37;
        }
      `}</style>

      {/* Header - Sticky */}
      <header className="bg-stone-900 text-white p-3 md:p-4 shadow-lg flex items-center justify-between sticky top-0 z-40">
        <img
          src="https://placehold.co/80x80/1a1a1a/d4af37?text=LOGO"
          alt="Restaurant Logo"
          className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-[#d4af37]"
        />
        
        {/* Search Bar */}
        <div className="flex-1 mx-3 md:mx-6 max-w-md">
          <div className="relative">
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2 px-4 pl-10 rounded-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-[#d4af37] text-sm md:text-base"
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>
        </div>
        
        <button
          id="openCartBtn"
          className="bg-white text-stone-900 px-3 py-2 md:px-5 md:py-2 rounded-full shadow-md hover:bg-gray-200 transition-all duration-300 flex items-center text-sm md:text-base"
          onClick={() => document.getElementById("cartSidebar")?.classList.add("open")}
        >
          <i className="fas fa-shopping-cart mr-1 md:mr-2"></i>
          <span id="cartItemCount" className="font-semibold">
            0
          </span>
        </button>
      </header>

      {/* Hero Banner */}
      <section
        className="relative bg-cover bg-center h-40 md:h-64 flex items-center justify-center text-white text-center shadow-lg rounded-b-xl"
        style={{
          backgroundImage: "url('')",
        }}
      >
        {/* <div className="absolute inset-0 bg-black opacity-50 rounded-b-xl"></div> */}
        <div className="absolute inset-0 bg-black opacity-50 rounded-b-xl pointer-events-none"></div>

        <div className="relative z-10 p-4">
          <h2
            className="text-2xl md:text-5xl font-bold mb-2"
            style={{ fontFamily: "'Playfair Display', serif", color: "#d4af37" }}
          >
            Delicious Deals Await!
          </h2>
          <p className="text-base md:text-xl" style={{ fontFamily: "'Inter', sans-serif" }}>
            Check back soon for exciting offers and promotions.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto px-3 md:px-4 py-6 md:py-8">
        {/* Search Results Info */}
        {searchQuery && (
          <div className="mb-6 text-center">
            <p className="text-gray-400">
              Showing results for: <span className="text-[#d4af37] font-semibold">"{searchQuery}"</span>
            </p>
          </div>
        )}
        
        {/* SOUP */}
        <MenuSection id="soup" title="SOUP" searchQuery={searchQuery}>
          <MenuItem
            name="Tomato Soup"
            description="[Sweet And Sour Semi - thick tomato based soup]"
            price="120"
          />
          <MenuItem
            name="Sweet Corn Soup"
            description="[Creamy meant o be light and very refreshing]"
            price="130"
          />
          <MenuItem
            name="Manchow Soup"
            description="[Spicy, soya based semi thick soup with garlic and ginger flavor]"
            price="120"
          />
          <MenuItem
            name="Tom Yum Soup"
            description="[Thai style hot and sour clear soup flavored with herbs]"
            price="130"
          />
        </MenuSection>

        {/* NON-VEG SOUP */}
        <MenuSection id="non-veg-soup" title="NON-VEG SOUP" searchQuery={searchQuery}>
          <MenuItem
            name="Chicken Sweet Corn Soup"
            description="[Creamy meant o be light and very refreshing]"
            price="150"
          />
          <MenuItem
            name="Chicken Manchow Soup"
            description="[Spicy, soya based semi thick soup with garlic and ginger flavor]"
            price="150"
          />
          <MenuItem
            name="Chicken Tom Yum Soup"
            description="[Thai style hot and sour clear soup flavored with herbs]"
            price="150"
          />
        </MenuSection>

        {/* VEG STARTER */}
        <MenuSection id="veg-starter" title="VEG STARTER" searchQuery={searchQuery}>
          <MenuItem
            name="Veg Platter"
            description="[A mouth - watering assortment of vegetarian kebabs served in a platter]"
            price="749"
          />
          <MenuItem
            name="Paneer Tikka"
            description="[Cottage cheese cubed marinated spiced hung curd and cooked in clay oven]"
            price="279"
          />
          <MenuItem
            name="Crunchy Paneer Tikka"
            description="[Cottage cheese cubed marinated in yellow masala cashew nut paste grilled in tandoor and topped with crushed papad]"
            price="295"
          />
          <MenuItem
            name="Malai Paneer Tikka"
            description="[Soft slices of cottage cheese in a marinade of cashew nut paste and cream grilled in tandoor]"
            price="309"
          />
          <MenuItem
            name="Aloo Makai Tikka"
            description="[Mashed potatoes and sweet corns in tikki style is deep fried and served with mint chutney]"
            price="240"
          />
          <MenuItem
            name="Veg Seekh Kebab"
            description="[Seekh kebab, made from a mix of vegetables like potatoes, carrots, peas, and paneer]"
            price="300"
          />
          <MenuItem
            name="Pahadi Panner Tikka"
            description="[Flavorful vegetarian appetizer made from chunks of paneer]"
            price="300"
          />
          <MenuItem
            name="Panner khandani Kebab"
            description="[Is a luxurious, royal style dish popular in Mughal and North Indian cuisine.]"
            price="300"
          />
        </MenuSection>

        {/* NON-VEG STARTER */}
        <MenuSection id="non-veg-starter" title="NON-VEG STARTER" searchQuery={searchQuery}>
          <MenuItem
            name="Non Veg Platter"
            description="[A tempting mix of assorted chicken and lamb kebabs]"
            price="1111"
          />
          <MenuItemVariant
            name="Tandoori Murgh"
            description="[All time favorite indian started whole bird marinated with tandoor Spices and roasted in clay oven]"
            regularPrice="329"
            fullPrice="650"
          />
          <MenuItemVariant
            name="Afghani Tandoori"
            description="[Whole bird marinated in yoghurt and cream marinade flavored with a hint of cardamom]"
            regularPrice="329"
            fullPrice="650"
          />
          <MenuItem
            name="Murgh Kalmi Tikka"
            description="[Drumsticks of chicken marinated in ginger and cream garlic paste enriched with cashew nut and cream. grilled in tandoor]"
            price="350"
          />
          <MenuItem
            name="Murgh Malai Tikka"
            description="[Boneless pieces of chicken marinated with cream and cheese with mild masala]"
            price="305"
          />
          <MenuItem
            name="Murgh Angaron Se"
            description="[Tandoor cooked pieces of chicken served on a hot sizzle plate]"
            price="305"
          />
          <MenuItem
            name="Murgh Lollipop Tandoori"
            description="[Chicken wings marinated in herbs along with spices, grilled in tandoor]"
            price="325"
          />
          <MenuItem
            name="Murgh Nawabi Kebab"
            description="[Grilled or Baked until tender and charred, resulting in a smoky, juicy kebab]"
            price="349"
          />
          <MenuItem
            name="Murgh Reshmi Kebab"
            description="[Delicate and tender Indian chicken kebab made from boneless chicken marinated in a creamy mixture of yogurt]"
            price="330"
          />
          <MenuItem
            name="Murgh Banjara Kebab"
            description="[The marination imparts a robust flavor, while the grilling or roasting process gives it a charred, smoky finish]"
            price="299"
          />
          <MenuItem
            name="Murgh Pahadi Kebab"
            description="[Mix of yogurt, herbs and spices like mint, coriander green chillies, and a hint of garam masala]"
            price="310"
          />
          <MenuItem
            name="Murgh Seekh Kebab"
            description="[The mixture is shaped onto skewers and then grilled or baked until cooked through and slightly charred]"
            price="369"
          />
        </MenuSection>

        {/* CHINESE VEG STARTER */}
        <MenuSection id="chinese-veg-starter" title="CHINESE VEG STARTER" searchQuery={searchQuery}>
          <MenuItem
            name="Veg Crispy"
            description="[Deep fried crispy vegetable tossed in a sweet and spicy sauce]"
            price="230"
          />
          <MenuItem
            name="Veg Manchurian"
            description="[An asian wok tossed garlic flavoured gravy / dry]"
            price="210"
          />
          <MenuItem
            name="Paneer Chilly / Manchurian"
            description="[Pieces of cottage cheese tossed in ginger and scallion flavoured with ground black pepper]"
            price="229"
          />
          <MenuItem
            name="Veg Spring Roll"
            description="[Spring roll wraps stuffed with choice of veggies]"
            price="210"
          />
          <MenuItem
            name="Panner Crispy"
            description="[Crispy fried paneer tossed in a sweet and spicy sauce]"
            price="230"
          />
        </MenuSection>

        {/* CHINESE NON-VEG STARTER */}
        <MenuSection id="chinese-non-veg-starter" title="CHINESE NON-VEG STARTER" searchQuery={searchQuery}>
          <MenuItem
            name="Crispy Chicken"
            description="[Crunchy chicken Strips Tossed in Schezwan Sauces With Spices]"
            price="280"
          />
          <MenuItem
            name="Chicken Chilly / Manchurian"
            description="[Cubes Of Chicken Batter Fried And Bell Peppers Tossed In Soya Chilli Sauce]"
            price="300"
          />
          <MenuItem
            name="Schezwan Chicken"
            description="[Succulent Pieces Of Chicken Tossed In House Made Schezwan Sauce And Topped With Spring Onions]"
            price="290"
          />
          <MenuItem
            name="Chicken 65"
            description="[Boneless Chicken, chopped with all indian herbs]"
            price="300"
          />
          <MenuItem
            name="Chicken Lollipop"
            description="[Fried chicken drumettes, a popular Indo-Chinese appetizer]"
            price="280"
          />
        </MenuSection>

        {/* VEG MAIN COURSE */}
        <MenuSection id="veg-main-course" title="VEG MAIN COURSE" searchQuery={searchQuery}>
          <MenuItem
            name="Paneer Achari Tikka Masala"
            description="[Cottage cheese cooked in gravy achari spices indian gravy]"
            price="290"
          />
          <MenuItem
            name="Kadai Paneer"
            description="[Cubs of cottage cheese tossed with black pepper in kadai with indian work masala]"
            price="290"
          />
          <MenuItem
            name="Mushroom Tikka Masala"
            description="[Button marinated mushrooms grilled to perfection cooked in a spicy gravy]"
            price="299"
          />
          <MenuItem
            name="Paneer Palak"
            description="[Creamy spinach surrounds small chunks paneer with aromatic fenugreek]"
            price="290"
          />
          <MenuItem
            name="Veg Kholapuri"
            description="[Assorted vegetables cooked with chilly onion garlic and spices]"
            price="260"
          />
        </MenuSection>

        {/* VEG CHINESE MAIN COURSE */}
        <MenuSection id="veg-chinese-main-course" title="VEG CHINESE MAIN COURSE" searchQuery={searchQuery}>
          <MenuItem
            name="Veg Manchurian Gravy"
            description="[Vegetable fritters in a savory, tangy gravy]"
            price="250"
          />
          <MenuItem
            name="Paneer Chilly Gravy"
            description="[Spicy paneer cubes in a flavorful chili gravy]"
            price="275"
          />
        </MenuSection>

        {/* NON-VEG MAIN COURSE */}
        <MenuSection id="non-veg-main-course" title="NON-VEG MAIN COURSE" searchQuery={searchQuery}>
          <MenuItemVariant
            name="Butter Chicken"
            description="[Roasted boneless chicken cooked in a tangy tomato cream and butter gravy]"
            regularPrice="300"
            fullPrice="500"
          />
          <MenuItemVariant
            name="Murg Musallam"
            description="[Authentic north Indian preparation of chicken is a party fare relished with friends and family]"
            regularPrice="359"
            fullPrice="729"
          />
          <MenuItem
            name="Murg Tikka Masala"
            description="[Pieces chicken cooked in clay oven and finished in a light spicy gravy]"
            price="310"
          />
          <MenuItemVariant
            name="Murg Handi"
            description="[Chicken cooked in a traditional Indian handi (pot) with rich spices]"
            regularPrice="300"
            fullPrice="500"
          />
          <MenuItem
            name="Egg Cury / Masala"
            description="[Hard boiled eggs cooked in indian vessel with herbs and spices]"
            price="229"
          />
          <MenuItemVariant
            name="Mutton Handi"
            description="[Tender mutton pieces slow-cooked in a traditional handi with aromatic spices]"
            regularPrice="550"
            fullPrice="1000"
          />
        </MenuSection>

        {/* NON-VEG CHINESE MAIN COURSE */}
        <MenuSection id="non-veg-chinese-main-course" title="NON-VEG CHINESE MAIN COURSE" searchQuery={searchQuery}>
          <MenuItem
            name="Chicken Manchurian Gravy"
            description="[Chicken fritters in a savory, tangy gravy]"
            price="269"
          />
          <MenuItem
            name="Chicken Chilly Gravy"
            description="[Spicy chicken pieces in a flavorful chili gravy]"
            price="290"
          />
        </MenuSection>

        {/* INDIAN AGRI SPECIAL */}
        <MenuSection id="indian-agri-special" title="INDIAN AGRI SPECIAL" searchQuery={searchQuery}>
          <MenuItem
            name="Chicken Agri Tawa Fry"
            description="[Spicy chicken preparation cooked on a tawa with traditional Agri spices]"
            price="329"
          />
          <MenuItem
            name="Malvani Chicken Sukha [portion]"
            description="[Dry chicken preparation with authentic Malvani spices]"
            price="310"
          />
          <MenuItemPriceOnRequest
            name="Surmai Agri Tawa Fry"
            description="[Kingfish (Surmai) fried on a tawa with spicy Agri masala]"
          />
          <MenuItemPriceOnRequest
            name="Pomfret [Masala / Rawa Fry]"
            description="[Whole Pomfret fish prepared with your choice of masala or rawa fry]"
          />
        </MenuSection>

        {/* MALVANI MAIN COURSE */}
        <MenuSection id="malvani-main-course" title="MALVANI MAIN COURSE" searchQuery={searchQuery}>
          <MenuItemVariant3
            name="Chicken Malvani Handi"
            description="[Chicken cooked in a traditional Malvani style in a handi]"
            regularPrice="290"
            halfPrice="400"
            fullPrice="800"
          />
          <MenuItemVariant
            name="Chicken Lapeta"
            description="[A rich and flavorful chicken dish, perfect for a hearty meal]"
            regularPrice="400"
            fullPrice="800"
          />
          <MenuItemVariant3Portion
            name="Mutton Malvani Handi"
            description="[Mutton slow-cooked in a traditional Malvani style in a handi]"
            portionPrice="450"
            halfPrice="550"
            fullPrice="900"
          />
        </MenuSection>

        {/* SEAFOOD MAIN COURSE */}
        <MenuSection id="seafood-main-course" title="SEAFOOD MAIN COURSE" searchQuery={searchQuery}>
          <MenuItemPriceOnRequest
            name="Pomfret Curry"
            description="[Fresh Pomfret fish cooked in a rich and aromatic curry]"
          />
          <MenuItemPriceOnRequest
            name="Surmai Curry"
            description="[Kingfish (Surmai) cooked in a flavorful and spicy curry]"
          />
        </MenuSection>

        {/* BIRYANI */}
        <MenuSection id="biryani" title="BIRYANI" searchQuery={searchQuery}>
          <MenuItem
            name="Veg Biryani"
            description="[Fragrant basmati rice cooked with assorted vegetables and aromatic spices]"
            price="250"
          />
          <MenuItem
            name="Murg Dum Biryani"
            description="[Classic chicken biryani cooked with fragrant basmati rice and traditional spices]"
            price="310"
          />
          <MenuItem
            name="Mutton Biryani"
            description="[Tender mutton pieces layered with fragrant basmati rice and aromatic spices]"
            price="479"
          />
          <MenuItem
            name="Prawn Biryani"
            description="[Succulent prawns cooked with fragrant basmati rice and traditional spices]"
            price="499"
          />
        </MenuSection>

        {/* RICE & PULAO */}
        <MenuSection id="rice-pulao" title="RICE & PULAO" searchQuery={searchQuery}>
          <MenuItem
            name="Dal / Palak Khichdi"
            description="[Combination of basmati rice and lentils / spinach cooked together and finished with butter]"
            price="179"
          />
          <MenuItem
            name="Jeera Rice"
            description="[Basmati rice tempered with cumin seeds, tossed with coriander leaves]"
            price="149"
          />
          <MenuItem name="Steam Rice" description="[Plain long grain basmati]" price="120" />
        </MenuSection>

        {/* RICE & NOODLES */}
        <MenuSection id="rice-noodles" title="RICE & NOODLES" searchQuery={searchQuery}>
          <MenuItemVariantProtein
            name="Fried Rice"
            description="[Wok-tossed rice with vegetables and your choice of protein]"
            vegPrice="220"
            eggPrice="240"
            chickenPrice="260"
          />
          <MenuItemVariantProtein4
            name="Hakka Noodles"
            description="[Stir-fried noodles with vegetables and your choice of protein]"
            vegPrice="220"
            eggPrice="240"
            chickenPrice="260"
            prawnsPrice="325"
          />
          <MenuItemVariantProtein
            name="Schezwan Rice"
            description="[Spicy wok-tossed rice with Schezwan sauce and your choice of protein]"
            vegPrice="230"
            eggPrice="250"
            chickenPrice="270"
          />
        </MenuSection>

        {/* REFRESHMENTS */}
        <MenuSection id="refreshments" title="REFRESHMENTS" searchQuery={searchQuery}>
          <MenuItem
            name="Masala Papad"
            description="[Crispy fried papad topped with chopped onions, tomatoes, and spices]"
            price="60"
          />
          <MenuItem
            name="Papad Roasted / Fried"
            description="[Crispy papad, available roasted or fried]"
            price="50"
          />
          <MenuItem name="Sweet Lassi" description="[A refreshing sweet yogurt drink]" price="80" />
          <MenuItem name="Butter Milk" description="[A cool and refreshing savory yogurt drink]" price="60" />
          <MenuItem
            name="Solkadi"
            description="[A traditional Konkan drink made from coconut milk and kokum]"
            price="70"
          />
          <MenuItem name="Sweet Lime" description="[Refreshing sweet lime juice]" price="89" />
          <MenuItem name="Bisleri" description="[Bottled drinking water]" price="30" />
        </MenuSection>

        {/* INDIAN BREADS */}
        <MenuSection id="indian-breads" title="INDIAN BREADS" searchQuery={searchQuery}>
          <MenuItemVariantBread
            name="Tandoori Roti"
            description="[Whole wheat flatbread baked in a tandoor]"
            regularPrice="25"
            butterPrice="30"
          />
          <MenuItem
            name="Bhakari"
            description="[Traditional Indian flatbread made from millet or rice flour]"
            price="28"
          />
          <MenuItemVariantBread
            name="Naan"
            description="[Soft, leavened flatbread baked in a tandoor]"
            regularPrice="50"
            butterPrice="60"
          />
          <MenuItemVariantBread
            name="Garlic Naan"
            description="[Naan bread flavored with fresh garlic and herbs]"
            regularPrice="80"
            butterPrice="90"
          />
          <MenuItemVariantBread
            name="Chesse Naan"
            description="[Naan bread stuffed with delicious melted cheese]"
            regularPrice="130"
            butterPrice="140"
          />
          <MenuItemVariantBread
            name="Chesse Garlic Naan"
            description="[Naan bread stuffed with cheese and flavored with garlic]"
            regularPrice="160"
            butterPrice="170"
          />
          <MenuItemVariantBread
            name="Kulcha"
            description="[Soft, leavened flatbread, often stuffed with various fillings]"
            regularPrice="65"
            butterPrice="75"
          />
        </MenuSection>

        {/* DESSERTS */}
        <MenuSection id="desserts" title="DESSERTS" searchQuery={searchQuery}>
          <MenuItem
            name="Choice Of Ice Cream"
            description="[Assorted flavors of creamy ice cream]"
            price="110"
          />
          <MenuItem
            name="Sizzling Brownie"
            description="[Warm brownie served on a sizzling plate with ice cream and chocolate sauce]"
            price="190"
          />
          <MenuItem
            name="Gulab Jamun"
            description="[Soft, deep-fried milk-solid balls soaked in a sweet, fragrant syrup]"
            price="70"
          />
        </MenuSection>
      </main>

      {/* Cart Sidebar */}
      <div
        id="cartSidebar"
        className="fixed top-0 right-0 h-full w-[90%] max-w-[320px] md:w-80 bg-stone-800 shadow-lg z-40 p-4 md:p-6 flex flex-col cart-sidebar"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-[#d4af37]">Your Cart</h2>
          <button
            id="closeCartBtn"
            className="text-gray-400 hover:text-white text-2xl"
            onClick={() => document.getElementById("cartSidebar")?.classList.remove("open")}
          >
            &times;
          </button>
        </div>
        <div id="cartItems" className="flex-grow overflow-y-auto pr-2">
          <p className="text-gray-500 text-center" id="emptyCartMessage">
            Your cart is empty.
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-gray-700">
          <div className="flex justify-between items-center mb-2">
            <span className="text-base md:text-lg font-semibold">Subtotal:</span>
            <span id="cartSubtotal" className="text-lg md:text-xl font-semibold text-gray-300">
              ₹0
            </span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-base md:text-lg font-semibold">CGST (2.5%):</span>
            <span id="cartCGST" className="text-lg md:text-xl font-semibold text-gray-300">
              ₹0
            </span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-base md:text-lg font-semibold">SGST (2.5%):</span>
            <span id="cartSGST" className="text-lg md:text-xl font-semibold text-gray-300">
              ₹0
            </span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg md:text-xl font-semibold">Grand Total:</span>
            <span id="cartTotal" className="text-xl md:text-2xl font-bold text-[#d4af37]">
              ₹0
            </span>
          </div>
          <button
            id="checkoutBtn"
            className="btn-primary w-full py-3 rounded-lg text-base md:text-lg font-semibold relative z-[99999] pointer-events-auto"
            onClick={() => {
              // alert("clicked")
              populateCheckoutModal()
              setIsCheckoutOpen(true)
            }}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

      {/* Add to Cart Quantity/Variant Selection Modal */}
      <div
        id="addToCartModal"
        className="fixed inset-0 flex items-center justify-center z-[101] modal-overlay hidden"
      >
        <div className="modal-content p-6 md:p-8 rounded-lg shadow-xl w-[95%] md:w-1/2 lg:w-1/3 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-[#d4af37]" id="modalItemName"></h2>
            <button
              id="closeAddToCartModalBtn"
              className="text-gray-400 hover:text-white text-2xl"
              onClick={() => document.getElementById("addToCartModal")?.classList.add("hidden")}
            >
              &times;
            </button>
          </div>
          <div id="modalVariantOptions" className="mb-4"></div>
          <div className="flex justify-end space-x-3 md:space-x-4">
            <button
              id="cancelAddToCartBtn"
              className="btn-secondary px-4 py-2 md:px-6 md:py-3 rounded-lg text-base md:text-lg font-semibold"
              onClick={() => document.getElementById("addToCartModal")?.classList.add("hidden")}
            >
              Cancel
            </button>
            <button
              id="confirmAddToCartBtn"
              className="btn-primary px-4 py-2 md:px-6 md:py-3 rounded-lg text-base md:text-lg font-semibold"
              onClick={confirmAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div
          id="checkoutModal"
          className="fixed inset-0 z-[2147483647] flex items-center justify-center modal-overlay"
          // className="fixed inset-0 z-[9999] flex items-center justify-center modal-overlay"
        >
      {/* <div
        id="checkoutModal"
        className="fixed inset-0 flex items-center justify-center z-[100] modal-overlay hidden"
      > */}
      <div className="modal-content relative z-[2147483647] p-6 md:p-8 rounded-lg shadow-xl w-[95%] md:w-1/2 lg:w-1/3 max-h-[90vh] overflow-y-auto">
        {/* <div className="modal-content p-6 md:p-8 rounded-lg shadow-xl w-[95%] md:w-1/2 lg:w-1/3 max-h-[90vh] overflow-y-auto"> */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-[#d4af37]">Checkout</h2>
            <button
              id="closeCheckoutModalBtn"
              className="text-gray-400 hover:text-white text-2xl"
              onClick={() => setIsCheckoutOpen(false)}

              // onClick={() => document.getElementById("checkoutModal")?.classList.add("hidden")}
            >
              &times;
            </button>
          </div>
          <div id="checkoutOrderSummary" className="mb-4 text-gray-300 max-h-48 overflow-y-auto"></div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-base md:text-lg font-semibold">Subtotal:</span>
            <span id="checkoutSubtotal" className="text-lg md:text-xl font-semibold text-gray-300">
              ₹0
            </span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-base md:text-lg font-semibold">CGST (2.5%):</span>
            <span id="checkoutCGST" className="text-lg md:text-xl font-semibold text-gray-300">
              ₹0
            </span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-base md:text-lg font-semibold">SGST (2.5%):</span>
            <span id="checkoutSGST" className="text-lg md:text-xl font-semibold text-gray-300">
              ₹0
            </span>
          </div>
          <div className="flex justify-between items-center mb-6">
            <span className="text-lg md:text-xl font-semibold">Grand Total:</span>
            <span id="checkoutTotal" className="text-xl md:text-2xl font-bold text-[#d4af37]">
              ₹0
            </span>
          </div>
          <div className="mb-4">
            <label htmlFor="customerName" className="block text-gray-300 text-sm font-bold mb-2">
              Your Name:
            </label>
            <input
              type="text"
              id="customerName"
              className="shadow appearance-none border rounded w-full py-3 px-4 leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600 text-white"
              placeholder="Enter your name"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="customerAddress" className="block text-gray-300 text-sm font-bold mb-2">
              Delivery Address:
            </label>
            <textarea
              id="customerAddress"
              className="shadow appearance-none border rounded w-full py-3 px-4 leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600 text-white"
              rows={4}
              placeholder="Enter your full delivery address"
            ></textarea>
          </div>
          <button
            id="placeOrderWhatsappBtn"
            className="btn-primary w-full py-3 rounded-lg text-base md:text-lg font-semibold flex items-center justify-center"
            onClick={placeOrderOnWhatsApp}
          >
            <i className="fab fa-whatsapp mr-2"></i> Place Order on WhatsApp
          </button>
        </div>
      </div>
)}
      {/* Footer */}
      <footer className="bg-stone-900 text-gray-400 p-4 md:p-6 text-center rounded-t-xl mt-8 pb-20 md:pb-6">
        <p className="mb-2 text-sm md:text-base">&copy; 2024 Fuion Flavours. All rights reserved.</p>
        <p className="mb-1 text-sm md:text-base">
          Contact Us:{" "}
          <a href="tel:+919167796864" className="text-[#d4af37] hover:underline">
            9167796864
          </a>{" "}
          |{" "}
          <a href="tel:+919876543210" className="text-[#d4af37] hover:underline">
            9876543210
          </a>
        </p>
        <p className="text-sm md:text-base">Address: 123, Foodie Lane, Flavor Town, FL 56789</p>
      </footer>

      {/* Fixed WhatsApp Button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center"
        aria-label="Contact on WhatsApp"
      >
        <i className="fab fa-whatsapp text-2xl md:text-3xl"></i>
      </a>

      {/* Font Awesome */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
      />
    </div>
  )
}

// Menu Section Component
function MenuSection({ id, title, children, searchQuery }: { id: string; title: string; children: React.ReactNode; searchQuery: string }) {
  // Filter children based on search query
  const filteredChildren = React.Children.toArray(children).filter((child) => {
    if (!searchQuery) return true
    if (React.isValidElement(child)) {
      const props = child.props as { name?: string; description?: string }
      const name = props.name?.toLowerCase() || ""
      const description = props.description?.toLowerCase() || ""
      const query = searchQuery.toLowerCase()
      return name.includes(query) || description.includes(query)
    }
    return true
  })

  // Don't render section if no items match
  if (searchQuery && filteredChildren.length === 0) return null

  return (
    <section id={id} className="mb-8 md:mb-12">
      <h2 className="menu-category-title my-6 md:my-8">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">{filteredChildren}</div>
    </section>
  )
}

// Simple Menu Item Component
function MenuItem({ name, description, price }: { name: string; description: string; price: string }) {
  return (
    <div className="item-card p-4 md:p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div>
        <h3 className="text-lg md:text-xl font-semibold mb-2 text-[#d4af37]">{name}</h3>
        <p className="text-gray-400 text-xs md:text-sm mb-4">{description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <span className="price-tag text-xl md:text-2xl">₹{price}</span>
        <button
          className="add-to-cart-btn btn-primary px-3 py-2 md:px-4 md:py-2 rounded-full text-sm md:text-base"
          data-name={name}
          data-price={price}
          onClick={(e) => handleAddToCart(e)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

// Variant Menu Item (Regular/Full)
function MenuItemVariant({
  name,
  description,
  regularPrice,
  fullPrice,
}: {
  name: string
  description: string
  regularPrice: string
  fullPrice: string
}) {
  return (
    <div className="item-card p-4 md:p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div>
        <h3 className="text-lg md:text-xl font-semibold mb-2 text-[#d4af37]">{name}</h3>
        <p className="text-gray-400 text-xs md:text-sm mb-4">{description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="price-tag text-base md:text-xl">
          <div>Regular (₹{regularPrice})</div>
          <div>Full (₹{fullPrice})</div>
        </div>
        <button
          className="add-to-cart-btn btn-primary px-3 py-2 md:px-4 md:py-2 rounded-full text-sm md:text-base"
          data-name={name}
          data-regular-price={regularPrice}
          data-full-price={fullPrice}
          onClick={(e) => handleAddToCart(e)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

// Variant Menu Item (Regular/Half/Full)
function MenuItemVariant3({
  name,
  description,
  regularPrice,
  halfPrice,
  fullPrice,
}: {
  name: string
  description: string
  regularPrice: string
  halfPrice: string
  fullPrice: string
}) {
  return (
    <div className="item-card p-4 md:p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div>
        <h3 className="text-lg md:text-xl font-semibold mb-2 text-[#d4af37]">{name}</h3>
        <p className="text-gray-400 text-xs md:text-sm mb-4">{description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="price-tag text-base md:text-xl">
          <div>Regular (₹{regularPrice})</div>
          <div>Half (₹{halfPrice})</div>
          <div>Full (₹{fullPrice})</div>
        </div>
        <button
          className="add-to-cart-btn btn-primary px-3 py-2 md:px-4 md:py-2 rounded-full text-sm md:text-base"
          data-name={name}
          data-regular-price={regularPrice}
          data-half-price={halfPrice}
          data-full-price={fullPrice}
          onClick={(e) => handleAddToCart(e)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

// Variant Menu Item (Portion/Half/Full)
function MenuItemVariant3Portion({
  name,
  description,
  portionPrice,
  halfPrice,
  fullPrice,
}: {
  name: string
  description: string
  portionPrice: string
  halfPrice: string
  fullPrice: string
}) {
  return (
    <div className="item-card p-4 md:p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div>
        <h3 className="text-lg md:text-xl font-semibold mb-2 text-[#d4af37]">{name}</h3>
        <p className="text-gray-400 text-xs md:text-sm mb-4">{description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="price-tag text-base md:text-xl">
          <div>Portion (₹{portionPrice})</div>
          <div>Half (₹{halfPrice})</div>
          <div>Full (₹{fullPrice})</div>
        </div>
        <button
          className="add-to-cart-btn btn-primary px-3 py-2 md:px-4 md:py-2 rounded-full text-sm md:text-base"
          data-name={name}
          data-portion-price={portionPrice}
          data-half-price={halfPrice}
          data-full-price={fullPrice}
          onClick={(e) => handleAddToCart(e)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

// Variant Menu Item (Regular/Butter for Breads)
function MenuItemVariantBread({
  name,
  description,
  regularPrice,
  butterPrice,
}: {
  name: string
  description: string
  regularPrice: string
  butterPrice: string
}) {
  return (
    <div className="item-card p-4 md:p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div>
        <h3 className="text-lg md:text-xl font-semibold mb-2 text-[#d4af37]">{name}</h3>
        <p className="text-gray-400 text-xs md:text-sm mb-4">{description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="price-tag text-base md:text-xl">
          <div>Regular (₹{regularPrice})</div>
          <div>Butter (₹{butterPrice})</div>
        </div>
        <button
          className="add-to-cart-btn btn-primary px-3 py-2 md:px-4 md:py-2 rounded-full text-sm md:text-base"
          data-name={name}
          data-regular-price={regularPrice}
          data-butter-price={butterPrice}
          onClick={(e) => handleAddToCart(e)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

// Variant Menu Item (Veg/Egg/Chicken)
function MenuItemVariantProtein({
  name,
  description,
  vegPrice,
  eggPrice,
  chickenPrice,
}: {
  name: string
  description: string
  vegPrice: string
  eggPrice: string
  chickenPrice: string
}) {
  return (
    <div className="item-card p-4 md:p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div>
        <h3 className="text-lg md:text-xl font-semibold mb-2 text-[#d4af37]">{name}</h3>
        <p className="text-gray-400 text-xs md:text-sm mb-4">{description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="price-tag text-base md:text-xl">
          <div>Veg (₹{vegPrice})</div>
          <div>Egg (₹{eggPrice})</div>
          <div>Chicken (₹{chickenPrice})</div>
        </div>
        <button
          className="add-to-cart-btn btn-primary px-3 py-2 md:px-4 md:py-2 rounded-full text-sm md:text-base"
          data-name={name}
          data-veg-price={vegPrice}
          data-egg-price={eggPrice}
          data-chicken-price={chickenPrice}
          onClick={(e) => handleAddToCart(e)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

// Variant Menu Item (Veg/Egg/Chicken/Prawns)
function MenuItemVariantProtein4({
  name,
  description,
  vegPrice,
  eggPrice,
  chickenPrice,
  prawnsPrice,
}: {
  name: string
  description: string
  vegPrice: string
  eggPrice: string
  chickenPrice: string
  prawnsPrice: string
}) {
  return (
    <div className="item-card p-4 md:p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div>
        <h3 className="text-lg md:text-xl font-semibold mb-2 text-[#d4af37]">{name}</h3>
        <p className="text-gray-400 text-xs md:text-sm mb-4">{description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="price-tag text-base md:text-xl">
          <div>Veg (₹{vegPrice})</div>
          <div>Egg (₹{eggPrice})</div>
          <div>Chicken (₹{chickenPrice})</div>
          <div>Prawns (₹{prawnsPrice})</div>
        </div>
        <button
          className="add-to-cart-btn btn-primary px-3 py-2 md:px-4 md:py-2 rounded-full text-sm md:text-base"
          data-name={name}
          data-veg-price={vegPrice}
          data-egg-price={eggPrice}
          data-chicken-price={chickenPrice}
          data-prawns-price={prawnsPrice}
          onClick={(e) => handleAddToCart(e)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

// Price on Request Menu Item
function MenuItemPriceOnRequest({ name, description }: { name: string; description: string }) {
  return (
    <div className="item-card p-4 md:p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div>
        <h3 className="text-lg md:text-xl font-semibold mb-2 text-[#d4af37]">{name}</h3>
        <p className="text-gray-400 text-xs md:text-sm mb-4">{description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <span className="price-tag text-base md:text-xl">Price on request</span>
        <button
          className="add-to-cart-btn btn-primary px-3 py-2 md:px-4 md:py-2 rounded-full text-sm md:text-base"
          data-name={name}
          data-price="0"
          data-note="Price on request"
          onClick={(e) => handleAddToCart(e)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

// Cart state (global for simplicity)
let cart: { name: string; price: number; variant: string; quantity: number }[] = []

let currentItemData: DOMStringMap | null = null
let currentClickedButton: HTMLElement | null = null

function updateCartDisplay() {
  const cartItemsContainer = document.getElementById("cartItems")
  const cartSubtotalSpan = document.getElementById("cartSubtotal")
  const cartCGSTSpan = document.getElementById("cartCGST")
  const cartSGSTSpan = document.getElementById("cartSGST")
  const cartTotalSpan = document.getElementById("cartTotal")
  const cartItemCountSpan = document.getElementById("cartItemCount")
  const checkoutBtn = document.getElementById("checkoutBtn") as HTMLButtonElement
  const emptyCartMessage = document.getElementById("emptyCartMessage")

  if (!cartItemsContainer) return

  cartItemsContainer.innerHTML = ""
  let subtotal = 0

  if (cart.length === 0) {
    emptyCartMessage?.classList.remove("hidden")
    if (checkoutBtn) checkoutBtn.disabled = true
  } else {
    emptyCartMessage?.classList.add("hidden")
    if (checkoutBtn) checkoutBtn.disabled = false
    cart.forEach((item, index) => {
      const itemElement = document.createElement("div")
      itemElement.classList.add(
        "flex",
        "justify-between",
        "items-center",
        "py-2",
        "border-b",
        "border-gray-700",
        "last:border-b-0"
      )
      itemElement.innerHTML = `
        <div>
          <p class="text-gray-200 font-medium text-sm md:text-base">${item.name} ${item.variant ? `(${item.variant})` : ""}</p>
          <p class="text-gray-400 text-xs md:text-sm">₹${item.price.toFixed(2)} x ${item.quantity}</p>
        </div>
        <div class="flex items-center">
          <button class="quantity-btn bg-gray-700 text-white px-2 py-1 rounded-l hover:bg-gray-600 text-sm" data-index="${index}" data-action="decrease">-</button>
          <span class="bg-gray-600 text-white px-2 md:px-3 py-1 text-sm">${item.quantity}</span>
          <button class="quantity-btn bg-gray-700 text-white px-2 py-1 rounded-r hover:bg-gray-600 text-sm" data-index="${index}" data-action="increase">+</button>
          <button class="remove-from-cart-btn text-red-500 hover:text-red-700 ml-2 md:ml-3 text-lg md:text-xl" data-index="${index}">&times;</button>
        </div>
      `
      cartItemsContainer.appendChild(itemElement)
      subtotal += item.price * item.quantity
    })

    // Add event listeners for quantity buttons
    cartItemsContainer.querySelectorAll(".quantity-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const target = e.target as HTMLElement
        const index = parseInt(target.dataset.index || "0")
        const action = target.dataset.action

        if (action === "increase") {
          cart[index].quantity++
        } else if (action === "decrease") {
          cart[index].quantity--
          if (cart[index].quantity <= 0) {
            cart.splice(index, 1)
          }
        }
        updateCartDisplay()
      })
    })

    // Add event listeners for remove buttons
    cartItemsContainer.querySelectorAll(".remove-from-cart-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const target = e.target as HTMLElement
        const index = parseInt(target.dataset.index || "0")
        cart.splice(index, 1)
        updateCartDisplay()
      })
    })
  }
  
  const gstAmount = subtotal * GST_RATE
  const cgstAmount = gstAmount / 2
  const sgstAmount = gstAmount / 2
  const grandTotal = subtotal + gstAmount

  if (cartSubtotalSpan) cartSubtotalSpan.textContent = `₹${subtotal.toFixed(2)}`
  if (cartCGSTSpan) cartCGSTSpan.textContent = `₹${cgstAmount.toFixed(2)}`
  if (cartSGSTSpan) cartSGSTSpan.textContent = `₹${sgstAmount.toFixed(2)}`
  if (cartTotalSpan) cartTotalSpan.textContent = `₹${grandTotal.toFixed(2)}`
  if (cartItemCountSpan) cartItemCountSpan.textContent = cart.reduce((sum, item) => sum + item.quantity, 0).toString()
}

function populateItemPrices() {
  // This function is no longer needed as prices are displayed directly in components
}

function hasMultipleVariantsOrAPS(itemData: DOMStringMap): boolean {
  const prices = new Set<number>()
  const variantKeys = [
    "regularPrice",
    "halfPrice",
    "fullPrice",
    "butterPrice",
    "vegPrice",
    "eggPrice",
    "chickenPrice",
    "prawnsPrice",
    "portionPrice",
  ]

  for (const key of variantKeys) {
    if (itemData[key] !== undefined) {
      prices.add(parseFloat(itemData[key]!))
    }
  }

  if (prices.size === 0 && itemData.price !== undefined && parseFloat(itemData.price) !== 0) {
    prices.add(parseFloat(itemData.price))
  }

  if (itemData.price === "0" && itemData.note !== undefined) {
    return true
  }

  return prices.size > 1 || (itemData.price === "0" && itemData.note !== undefined)
}

function showItemAddedFeedback(buttonElement: HTMLElement) {
  const originalText = buttonElement.innerHTML
  buttonElement.innerHTML = '<i class="fas fa-check mr-2"></i> Item Added'
  buttonElement.classList.remove("bg-[#d4af37]")
  buttonElement.classList.add("bg-green-600", "text-white")
  ;(buttonElement as HTMLButtonElement).disabled = true

  setTimeout(() => {
    buttonElement.innerHTML = originalText
    buttonElement.classList.remove("bg-green-600", "text-white")
    buttonElement.classList.add("bg-[#d4af37]")
    ;(buttonElement as HTMLButtonElement).disabled = false
  }, 2000)
}

function handleAddToCart(e: React.MouseEvent<HTMLButtonElement>) {
  const button = e.currentTarget
  currentItemData = button.dataset
  currentClickedButton = button
  const name = currentItemData.name || ""

  if (hasMultipleVariantsOrAPS(currentItemData)) {
    const modalItemName = document.getElementById("modalItemName")
    const modalVariantOptions = document.getElementById("modalVariantOptions")
    const addToCartModal = document.getElementById("addToCartModal")

    if (modalItemName) modalItemName.textContent = name
    if (modalVariantOptions) {
      modalVariantOptions.innerHTML = ""

      const variantMapping: Record<string, string> = {
        regular: "Regular",
        portion: "Portion",
        half: "Half",
        full: "Full",
        butter: "Butter",
        veg: "Veg",
        egg: "Egg",
        chicken: "Chicken",
        prawns: "Prawns",
        note: "Price on Request",
      }

      const options: { name: string; value: number; label: string }[] = []

      for (const key in currentItemData) {
        if (key.endsWith("Price") || key === "price" || key === "note") {
          const variantKey = key.replace("Price", "")
          const displayVariant = variantMapping[variantKey] || variantKey.charAt(0).toUpperCase() + variantKey.slice(1)
          const priceValue = parseFloat(currentItemData[key] || "0")

          if (key === "note" && currentItemData.price === "0") {
            options.push({ name: displayVariant, value: 0, label: `${displayVariant}` })
          } else if (key !== "name" && key !== "price" && !isNaN(priceValue)) {
            options.push({ name: displayVariant, value: priceValue, label: `${displayVariant} (₹${priceValue})` })
          }
        }
      }

      options.sort((a, b) => {
        const order = ["Portion", "Half", "Regular", "Full", "Butter", "Veg", "Egg", "Chicken", "Prawns", "Price on Request"]
        return order.indexOf(a.name) - order.indexOf(b.name)
      })

      if (options.length > 0) {
        options.forEach((option, index) => {
          const radioDiv = document.createElement("div")
          radioDiv.classList.add("flex", "items-center", "mb-2")
          const radioInput = document.createElement("input")
          radioInput.type = "radio"
          radioInput.name = "itemVariant"
          radioInput.id = `variant-${option.name.toLowerCase().replace(/\s/g, "-")}`
          radioInput.value = option.name
          radioInput.dataset.price = option.value.toString()
          radioInput.classList.add("mr-2",
            "accent-[#d4af37]",
            "scale-110",
            "ring-1",
            "ring-gray-500")

          if (index === 0) {
            radioInput.checked = true
          }

          const radioLabel = document.createElement("label")
          radioLabel.htmlFor = radioInput.id
          radioLabel.classList.add("text-gray-300", "font-medium")
          radioLabel.textContent = option.label

          radioDiv.appendChild(radioInput)
          radioDiv.appendChild(radioLabel)
          modalVariantOptions.appendChild(radioDiv)
        })
      }
    }

    addToCartModal?.classList.remove("hidden")
  } else {
    const price = parseFloat(currentItemData.price || "0")
    const quantity = 1
    const existingItemIndex = cart.findIndex((item) => item.name === name && !item.variant)

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += quantity
    } else {
      cart.push({ name: name, price: price, variant: "", quantity: quantity })
    }
    updateCartDisplay()
    showItemAddedFeedback(currentClickedButton!)
  }
}

function confirmAddToCart() {
  const modalVariantOptions = document.getElementById("modalVariantOptions")
  const addToCartModal = document.getElementById("addToCartModal")

  const selectedVariantRadio = modalVariantOptions?.querySelector(
    'input[name="itemVariant"]:checked'
  ) as HTMLInputElement | null
  let selectedVariantName = ""
  let selectedPrice = 0

  if (selectedVariantRadio) {
    selectedVariantName = selectedVariantRadio.value
    selectedPrice = parseFloat(selectedVariantRadio.dataset.price || "0")
  } else {
    if (currentItemData?.price && !isNaN(parseFloat(currentItemData.price))) {
      selectedPrice = parseFloat(currentItemData.price)
      selectedVariantName = ""
    } else {
      alert("Please select a variant.")
      return
    }
  }

  const quantity = 1
  const existingItemIndex = cart.findIndex(
    (item) => item.name === currentItemData?.name && item.variant === selectedVariantName
  )

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity
  } else {
    cart.push({ name: currentItemData?.name || "", price: selectedPrice, variant: selectedVariantName, quantity: quantity })
  }

  updateCartDisplay()
  addToCartModal?.classList.add("hidden")
  if (currentClickedButton) {
    showItemAddedFeedback(currentClickedButton)
  }
  currentClickedButton = null
}

function populateCheckoutModal() {
  const checkoutOrderSummary = document.getElementById("checkoutOrderSummary")
  const checkoutSubtotalSpan = document.getElementById("checkoutSubtotal")
  const checkoutCGSTSpan = document.getElementById("checkoutCGST")
  const checkoutSGSTSpan = document.getElementById("checkoutSGST")
  const checkoutTotalSpan = document.getElementById("checkoutTotal")

  let summaryHtml = '<h3 class="text-lg md:text-xl font-semibold mb-3 text-[#d4af37]">Your Order:</h3>'
  let subtotal = 0
  cart.forEach((item) => {
    const itemPrice = item.price * item.quantity
    subtotal += itemPrice
    summaryHtml += `<p class="mb-1 text-sm md:text-base">${item.name} ${item.variant ? `(${item.variant})` : ""} (Qty: ${item.quantity}) - ₹${item.price === 0 ? "Price on Request" : itemPrice.toFixed(2)}</p>`
  })
  if (checkoutOrderSummary) checkoutOrderSummary.innerHTML = summaryHtml

  const gstAmount = subtotal * GST_RATE
  const cgstAmount = gstAmount / 2
  const sgstAmount = gstAmount / 2
  const grandTotal = subtotal + gstAmount

  if (checkoutSubtotalSpan) checkoutSubtotalSpan.textContent = `₹${subtotal.toFixed(2)}`
  if (checkoutCGSTSpan) checkoutCGSTSpan.textContent = `₹${cgstAmount.toFixed(2)}`
  if (checkoutSGSTSpan) checkoutSGSTSpan.textContent = `₹${sgstAmount.toFixed(2)}`
  if (checkoutTotalSpan) checkoutTotalSpan.textContent = `₹${grandTotal.toFixed(2)}`
}

function placeOrderOnWhatsApp() {
  const customerNameInput = document.getElementById("customerName") as HTMLInputElement
  const customerAddressInput = document.getElementById("customerAddress") as HTMLTextAreaElement
  const checkoutModal = document.getElementById("checkoutModal")

  const customerName = customerNameInput?.value.trim() || ""
  const customerAddress = customerAddressInput?.value.trim() || ""

  if (!customerName) {
    alert("Please enter your name.")
    return
  }

  if (!customerAddress) {
    alert("Please enter your delivery address.")
    return
  }

  let orderDetails = `*Customer Name:* ${customerName}\n\n*Order Details:*\n`
  cart.forEach((item) => {
    orderDetails += `- ${item.name} ${item.variant ? `(${item.variant})` : ""} (Qty: ${item.quantity})`
    if (item.price === 0) {
      orderDetails += ` - Price on Request`
    }
    orderDetails += `\n`
  })

  orderDetails += `\n*Delivery Address:*\n${customerAddress}`

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderDetails)}`
  window.open(whatsappUrl, "_blank")

  cart = []
  updateCartDisplay()
  checkoutModal?.classList.add("hidden")
  if (customerNameInput) customerNameInput.value = ""
  if (customerAddressInput) customerAddressInput.value = ""
}
