export type Category = "Hijab Pins" | "Phone Charms" | "Bag Charms";
export interface Product { id:string; name:string; slug:string; category:Category; description:string; image:string; featured:boolean; available:boolean; price?:number; }
export const products: Product[] = [
 {id:"pin-cherry-pie",name:"Cherry Pie",slug:"cherry-pie-hijab-pin",category:"Hijab Pins",description:"A playful cherry-inspired hijab pin with sweet red details.",image:"/images/products/cherry-pie.webp",featured:true,available:true},
 {id:"pin-seabloom",name:"Seabloom",slug:"seabloom-hijab-pin",category:"Hijab Pins",description:"A sea-inspired pin with shell and starfish accents in soft ocean tones.",image:"/images/products/seabloom.webp",featured:true,available:true},
 {id:"pin-tulipie",name:"Tulipie",slug:"tulipie-hijab-pin",category:"Hijab Pins",description:"A tiny floral accent with a soft pink bloom and fresh green detail.",image:"/images/products/tulipie.webp",featured:false,available:true},
 {id:"pin-pewchy-bow",name:"Pewchy Bow",slug:"pewchy-bow-hijab-pin",category:"Hijab Pins",description:"A custom-made design with a peachy bow and warm pastel details.",image:"/images/products/pin-peach-bow.webp",featured:true,available:true},
 {id:"pin-angels-whisper",name:"Angel's Whisper",slug:"angels-whisper-hijab-pin",category:"Hijab Pins",description:"A custom design with soft milky tones, hearts and delicate details.",image:"/images/products/pin-white.webp",featured:true,available:true},
 {id:"pin-silver-serenade",name:"Silver Serenade",slug:"silver-serenade-hijab-pin",category:"Hijab Pins",description:"A customised silver-toned design with a little sparkle and movement.",image:"/images/products/pin-silver.webp",featured:true,available:true},
 {id:"pin-lavender-dream",name:"Lavender Dream",slug:"lavender-dream-hijab-pin",category:"Hijab Pins",description:"A customised lavender-toned design with a dreamy bow detail.",image:"/images/products/pin-lavender.webp",featured:true,available:true},
 {id:"pin-dango-pop",name:"Dango Pop",slug:"dango-pop-hijab-pin",category:"Hijab Pins",description:"A playful custom creation made with a pop of colour.",image:"/images/products/pin-red.webp",featured:false,available:true},
 {id:"phone-milky",name:"Milky",slug:"milky-phone-charm",category:"Phone Charms",description:"A sweet, milky-toned charm for a soft everyday detail.",image:"/images/products/milky-bow.webp",featured:true,available:true},
 {id:"phone-stardust",name:"Stardust",slug:"stardust-phone-charm",category:"Phone Charms",description:"A dreamy purple charm with a little starry personality.",image:"/images/products/phone-cafe-1.webp",featured:true,available:true},
 {id:"phone-vanilla-haze",name:"Vanilla Haze",slug:"vanilla-haze-phone-charm",category:"Phone Charms",description:"A soft neutral charm with delicate, creamy details.",image:"/images/products/phone-cafe-2.webp",featured:true,available:true},
 {id:"phone-mello",name:"Mello",slug:"mello-phone-charm",category:"Phone Charms",description:"A cool-toned charm made for a little everyday happiness.",image:"/images/products/phone-cafe-3.webp",featured:false,available:true},
 {id:"phone-dango-pop",name:"Dango Pop",slug:"dango-pop-phone-charm",category:"Phone Charms",description:"A customised, playful charm with a pop of colour.",image:"/images/products/phone-cafe-4.webp",featured:true,available:true},
 {id:"phone-silver-spell",name:"Silver Spell",slug:"silver-spell-phone-charm",category:"Phone Charms",description:"A silver-toned charm with pretty details and a little sparkle.",image:"/images/products/phone-cafe-5.webp",featured:false,available:true},
 {id:"phone-roselle",name:"Roselle",slug:"roselle-phone-charm",category:"Phone Charms",description:"A pink-and-green floral charm to add a little colour to your everyday.",image:"/images/products/roselle.webp",featured:true,available:true},
 {id:"bag-lotus-dew",name:"Lotus Dew",slug:"lotus-dew-bag-charm",category:"Bag Charms",description:"A translucent green lotus-inspired charm with a pearly finish.",image:"/images/products/lotus-dew.webp",featured:true,available:true},
 {id:"bag-pippo",name:"Pippo",slug:"pippo-bag-charm",category:"Bag Charms",description:"A cheerful character charm to bring a playful touch to your bag.",image:"/images/products/pippo.webp",featured:true,available:true},
 {id:"bag-monster-bottle",name:"Monster Bottle",slug:"monster-bottle-charm",category:"Bag Charms",description:"A playful bottle-inspired charm for a fun everyday detail.",image:"/images/products/monster-bottle.webp",featured:true,available:true},
 {id:"bag-cola-starbolt",name:"Starbolt Cola",slug:"starbolt-cola-charm",category:"Bag Charms",description:"A red cola-inspired charm finished with star and thunder details.",image:"/images/products/starbolt-cola.webp",featured:true,available:true},
 {id:"bag-pink-pop",name:"Pink Pop",slug:"pink-pop-charm",category:"Bag Charms",description:"A sweet pink-toned charm with a playful little finish.",image:"/images/products/pink-pop.webp",featured:false,available:true}
];
export const categories: {name:Category;slug:string;image:string;note:string}[] = [
 {name:"Hijab Pins",slug:"hijab-pins",image:"/images/products/seabloom.webp",note:"Pretty little finishing touches"},
 {name:"Phone Charms",slug:"phone-charms",image:"/images/products/roselle.webp",note:"A little personality, always"},
 {name:"Bag Charms",slug:"bag-charms",image:"/images/products/lotus-dew.webp",note:"Make your everyday bag yours"}
];
