import vrodEbayImg from '../assets/vrod_ebay.webp';
import vrodMuscleImg from '../assets/vrod_muscle.webp';
import sportsterGoldImg from '../assets/sportster_gold.webp';

export const products = [
    {
        id: 8,
        name: "Sportster Black & Gold 2-Into-2",
        category: "Sportster",
        image: sportsterGoldImg,
        featured: true,
        specs: {
            material: "Stainless Steel",
            finish: "Black / Gold Tip",
            sound: "Aggressive Rumble",
            compatibility: "Sportster XL 883/1200 (2004-2022)"
        },
        description: "Custom Black & Gold 2-Into-2 Exhaust System. High-performance stainless steel construction with a premium bolt-on design. Delivers a deep, aggressive exhaust note.",
        compatibilityTable: [
            { year: "2022", make: "Harley-Davidson", model: "Forty Eight", submodel: "XL1200X" },
            { year: "2022", make: "Harley-Davidson", model: "Iron 883", submodel: "XL883N" },
            { year: "2021", make: "Harley-Davidson", model: "Iron 1200", submodel: "XL1200NS" },
            { year: "2020", make: "Harley-Davidson", model: "Forty Eight", submodel: "XL1200X" },
            { year: "2019", make: "Harley-Davidson", model: "Sportster 1200 Custom", submodel: "XL1200C" },
            { year: "2018", make: "Harley-Davidson", model: "Iron 883", submodel: "XL883N" },
            { year: "2017", make: "Harley-Davidson", model: "SuperLow", submodel: "XL883L" },
            { year: "2016", make: "Harley-Davidson", model: "Seventy Two", submodel: "XL1200V" },
            { year: "2004-2015", make: "Harley-Davidson", model: "Sportster Models", submodel: "All XL" }
        ]
    },
    {
        id: 1,
        name: "Night Rod Special 2-1",
        category: "V-Rod",
        image: "https://images.unsplash.com/photo-1622176865366-0773d5733076?q=80&w=2071&auto=format&fit=crop",
        featured: true,
        specs: {
            material: "Titanium / Steel",
            welding: "TIG Argon",
            sound: "110dB Drag Spec"
        },
        description: "Aggressive 2-into-1 system designed specifically for the liquid-cooled Revolution engine."
    },
    {
        id: 2,
        name: "Iron 883 Short Shots",
        category: "Sportster",
        image: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=2070&auto=format&fit=crop",
        featured: false,
        specs: {
            material: "Full Chrome",
            type: "Slip-On",
            sound: "Deep Punchy"
        }
    },
    {
        id: 3,
        name: "Dyna Street Bob Upsweep",
        category: "Dyna",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c3d?q=80&w=2070&auto=format&fit=crop",
        featured: false,
        specs: {
            material: "Matte Black",
            type: "Full System",
            sound: "Aggressive"
        }
    },
    {
        id: 4,
        name: "Road Glide Bagger Kit",
        category: "Touring",
        image: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?q=80&w=2070&auto=format&fit=crop",
        featured: false,
        specs: {
            material: "Triple Plate Chrome",
            type: "4\" Muffler",
            sound: "Deep Rumble"
        }
    },
    {
        id: 5,
        name: "Softail Breakout Drag",
        category: "Other",
        image: "https://images.unsplash.com/photo-1542382156909-9ae37b3f56fd?q=80&w=2354&auto=format&fit=crop",
        featured: false,
        specs: {
            length: "Custom Cut",
            style: "Drag Pipe",
            finish: "Raw Works"
        }
    },
    {
        id: 6,
        name: "V-Rod Muscle Duals",
        category: "V-Rod",
        image: vrodMuscleImg,
        featured: false,
        specs: {
            material: "Stainless",
            design: "Dual Exit",
            sound: "High Pitch",
            compatibility: "V-Rod Muscle VRSCF (2009-2017)"
        },
        description: "Dual exit high-performance exhaust system tuned specifically for the V-Rod Muscle's aggressive lines.",
        compatibilityTable: [
            { year: "2017", make: "Harley-Davidson", model: "V-Rod Muscle", submodel: "VRSCF" },
            { year: "2016", make: "Harley-Davidson", model: "V-Rod Muscle", submodel: "VRSCF" },
            { year: "2015", make: "Harley-Davidson", model: "V-Rod Muscle", submodel: "VRSCF" },
            { year: "2014", make: "Harley-Davidson", model: "V-Rod Muscle", submodel: "VRSCF" },
            { year: "2013", make: "Harley-Davidson", model: "V-Rod Muscle", submodel: "VRSCF" },
            { year: "2012", make: "Harley-Davidson", model: "V-Rod Muscle", submodel: "VRSCF" }
        ]
    },
    {
        id: 7,
        name: "Performance 2-Into-2 (V-Rod Spec)",
        category: "V-Rod",
        image: vrodEbayImg,
        featured: false,
        specs: {
            material: "High-Grade Stainless",
            finish: "Raw / Polished",
            sound: "Deep H-D Rumble",
            compatibility: "V-Rod VRSC / Night Rod / Muscle (2002-2017)"
        },
        description: "Handcrafted 2-into-2 exhaust system designed for maximum flow and aggressive sound. Direct fit for V-Rod family.",
        compatibilityTable: [
            { year: "2017", make: "Harley-Davidson", model: "Night Rod Special", submodel: "VRSCDX" },
            { year: "2016", make: "Harley-Davidson", model: "Night Rod Special", submodel: "VRSCDX" },
            { year: "2015", make: "Harley-Davidson", model: "V-Rod Muscle", submodel: "VRSCF" },
            { year: "2014", make: "Harley-Davidson", model: "Night Rod Special", submodel: "VRSCDX" },
            { year: "2013", make: "Harley-Davidson", model: "V-Rod Anniversary", submodel: "VRSCDX" },
            { year: "2012", make: "Harley-Davidson", model: "V-Rod", submodel: "VRSCAW" }
        ]
    }
];
