import basket_icon from './basket_icon.png'
import logo from './logo.png'
import header_img from './header_img.png'
import search_icon from './search_icon.png'
import menu_1 from './menu_1.png'
import menu_2 from './menu_2.png'
import menu_3 from './menu_3.png'
import menu_4 from './menu_4.png'
import menu_5 from './menu_5.png'
import menu_6 from './menu_6.png'
import menu_7 from './menu_7.png'
import menu_8 from './menu_8.png'

import med_1 from './med_1.png'
import med_2 from './med_2.png'
import med_3 from './med_3.png'
import med_4 from './med_4.png'
import med_5 from './med_5.png'
import med_6 from './med_6.png'
import med_7 from './med_7.png'
import med_8 from './med_8.png'
import med_9 from './med_9.png'
import med_10 from './med_10.png'
import med_11 from './med_11.png'
import med_12 from './med_12.png'
import med_13 from './med_13.png'
import med_14 from './med_14.png'
import med_15 from './med_15.png'
import med_16 from './med_16.png'
import med_17 from './med_17.png'
import med_18 from './med_18.png'
import med_19 from './med_19.png'
import med_20 from './med_20.png'
import med_21 from './med_21.png'
import med_22 from './med_22.png'
import med_23 from './med_23.png'
import med_24 from './med_24.png'
import med_25 from './med_25.png'
import med_26 from './med_26.png'
import med_27 from './med_27.png'
import med_28 from './med_28.png'
import med_29 from './med_29.png'
import med_30 from './med_30.png'
import med_31 from './med_31.png'
import med_32 from './med_32.png'


import add_icon_white from './add_icon_white.png'
import add_icon_green from './add_icon_green.png'
import remove_icon_red from './remove_icon_red.png'
import app_store from './app_store.png'
import play_store from './play_store.png'
import linkedin_icon from './linkedin_icon.png'
import facebook_icon from './facebook_icon.png'
import twitter_icon from './twitter_icon.png'
import cross_icon from './cross_icon.png'
import selector_icon from './selector_icon.png'
import rating_starts from './rating_starts.png'
import profile_icon from './profile_icon.png'
import bag_icon from './bag_icon.png'
import logout_icon from './logout_icon.png'
import parcel_icon from './parcel_icon.png'

export const assets = {
    logo,
    basket_icon,
    header_img,
    search_icon,
    rating_starts,
    add_icon_green,
    add_icon_white,
    remove_icon_red,
    app_store,
    play_store,
    linkedin_icon,
    facebook_icon,
    twitter_icon,
    cross_icon,
    selector_icon,
    profile_icon,
    logout_icon,
    bag_icon,
    parcel_icon
}

export const menu_list = [
    {
        menu_name: "Pain Relief",
        menu_image: menu_1
    },
    {
        menu_name: "Antibiotics",
        menu_image: menu_2
    },
    {
        menu_name: "Vitamins & Supplements",
        menu_image: menu_3
    },
    {
        menu_name: "Cough & Cold",
        menu_image: menu_4
    },
    {
        menu_name: "Diabetes Care",
        menu_image: menu_5
    },
    {
        menu_name: "Heart & Blood Pressure",
        menu_image: menu_6
    },
    {
        menu_name: "Skin Care",
        menu_image: menu_7
    },
    {
        menu_name: "Digestive Health",
        menu_image: menu_8
    }
];

export const food_list = [
    // Pain Relief (4 items)
    {
        _id: "1",
        name: "Paracetamol",
        image: med_1,
        price: 20,
        description: "Used to reduce fever and relieve mild to moderate pain.",
        category: "Pain Relief"
    },
    {
        _id: "2",
        name: "Ibuprofen",
        image: med_2,
        price: 35,
        description: "Helps reduce inflammation, pain, and fever.",
        category: "Pain Relief"
    },
    {
        _id: "3",
        name: "Aspirin",
        image: med_3,
        price: 25,
        description: "Commonly used for pain relief, fever, and heart protection.",
        category: "Pain Relief"
    },
    {
        _id: "4",
        name: "Diclofenac",
        image: med_4,
        price: 40,
        description: "Pain reliever used for muscle pain and arthritis.",
        category: "Pain Relief"
    },

    // Antibiotics (4 items)
    {
        _id: "5",
        name: "Amoxicillin",
        image: med_5,
        price: 50,
        description: "Broad-spectrum antibiotic used for bacterial infections.",
        category: "Antibiotics"
    },
    {
        _id: "6",
        name: "Azithromycin",
        image: med_6,
        price: 70,
        description: "Used for respiratory and throat infections.",
        category: "Antibiotics"
    },
    {
        _id: "7",
        name: "Ciprofloxacin",
        image: med_7,
        price: 65,
        description: "Effective against urinary tract and respiratory infections.",
        category: "Antibiotics"
    },
    {
        _id: "8",
        name: "Doxycycline",
        image: med_8,
        price: 55,
        description: "Used to treat infections and acne problems.",
        category: "Antibiotics"
    },

    // Vitamins & Supplements (4 items)
    {
        _id: "9",
        name: "Vitamin C",
        image: med_9,
        price: 30,
        description: "Boosts immunity and skin health.",
        category: "Vitamins & Supplements"
    },
    {
        _id: "10",
        name: "Vitamin D3",
        image: med_10,
        price: 45,
        description: "Supports bone health and immunity.",
        category: "Vitamins & Supplements"
    },
    {
        _id: "11",
        name: "Iron Supplement",
        image: med_11,
        price: 60,
        description: "Helps treat and prevent anemia.",
        category: "Vitamins & Supplements"
    },
    {
        _id: "12",
        name: "Multivitamins",
        image: med_12,
        price: 80,
        description: "Daily health supplement with essential vitamins.",
        category: "Vitamins & Supplements"
    },

    // Cough & Cold (4 items)
    {
        _id: "13",
        name: "Cough Syrup",
        image: med_13,
        price: 50,
        description: "Provides relief from dry and wet cough.",
        category: "Cough & Cold"
    },
    {
        _id: "14",
        name: "Antihistamine Tablet",
        image: med_14,
        price: 35,
        description: "Reduces allergy, cold, and sneezing symptoms.",
        category: "Cough & Cold"
    },
    {
        _id: "15",
        name: "Decongestant Spray",
        image: med_15,
        price: 65,
        description: "Relieves nasal congestion and blocked nose.",
        category: "Cough & Cold"
    },
    {
        _id: "16",
        name: "Herbal Cough Drops",
        image: med_16,
        price: 20,
        description: "Soothes sore throat and cough naturally.",
        category: "Cough & Cold"
    },

    // Diabetes Care (4 items)
    {
        _id: "17",
        name: "Metformin",
        image: med_17,
        price: 90,
        description: "Used to control blood sugar levels in diabetes.",
        category: "Diabetes Care"
    },
    {
        _id: "18",
        name: "Insulin Injection",
        image: med_18,
        price: 200,
        description: "Essential for type 1 and severe type 2 diabetes.",
        category: "Diabetes Care"
    },
    {
        _id: "19",
        name: "Glimepiride",
        image: med_19,
        price: 85,
        description: "Helps lower blood sugar by increasing insulin.",
        category: "Diabetes Care"
    },
    {
        _id: "20",
        name: "Diabetic Supplement",
        image: med_20,
        price: 100,
        description: "Supports energy and blood sugar management.",
        category: "Diabetes Care"
    },

    // Heart & Blood Pressure (4 items)
    {
        _id: "21",
        name: "Amlodipine",
        image: med_21,
        price: 60,
        description: "Used to treat high blood pressure and chest pain.",
        category: "Heart & Blood Pressure"
    },
    {
        _id: "22",
        name: "Atorvastatin",
        image: med_22,
        price: 75,
        description: "Helps reduce cholesterol levels.",
        category: "Heart & Blood Pressure"
    },
    {
        _id: "23",
        name: "Losartan",
        image: med_23,
        price: 65,
        description: "Controls hypertension and improves heart health.",
        category: "Heart & Blood Pressure"
    },
    {
        _id: "24",
        name: "Clopidogrel",
        image: med_24,
        price: 95,
        description: "Prevents blood clots in heart patients.",
        category: "Heart & Blood Pressure"
    },

    // Skin Care (4 items)
    {
        _id: "25",
        name: "Moisturizing Cream",
        image: med_25,
        price: 120,
        description: "Keeps skin hydrated and nourished.",
        category: "Skin Care"
    },
    {
        _id: "26",
        name: "Sunscreen Lotion",
        image: med_26,
        price: 150,
        description: "Protects skin from harmful UV rays.",
        category: "Skin Care"
    },
    {
        _id: "27",
        name: "Acne Gel",
        image: med_27,
        price: 90,
        description: "Treats pimples and acne effectively.",
        category: "Skin Care"
    },
    {
        _id: "28",
        name: "Antifungal Cream",
        image: med_28,
        price: 80,
        description: "Used for fungal infections on skin.",
        category: "Skin Care"
    },

    // Digestive Health (4 items)
    {
        _id: "29",
        name: "Antacid Tablet",
        image: med_29,
        price: 40,
        description: "Relieves acidity and heartburn.",
        category: "Digestive Health"
    },
    {
        _id: "30",
        name: "ORS Solution",
        image: med_30,
        price: 25,
        description: "Rehydrates body during diarrhea or vomiting.",
        category: "Digestive Health"
    },
    {
        _id: "31",
        name: "Probiotic Capsule",
        image: med_31,
        price: 70,
        description: "Improves gut health and digestion.",
        category: "Digestive Health"
    },
    {
        _id: "32",
        name: "Laxative Syrup",
        image: med_32,
        price: 55,
        description: "Relieves constipation and promotes digestion.",
        category: "Digestive Health"
    }
];
