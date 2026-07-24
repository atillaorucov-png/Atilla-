// Yıl
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Ürün kataloğu — GERÇEK MARKALAR, temsili/yaklaşık fiyatlarla (₼ = AZN) =====
// q = foto arama üçün açar söz (Open Food Facts)
const PRODUCTS = [
  // Şirniyyat & snack
  { n: "Ülker Çikolatalı Gofret", u: "36 q", c: "Şirniyyat & snack", e: "🍫", p: 0.65, q: "Ulker cikolatali gofret" },
  { n: "Ülker Çokoprens", u: "44 q", c: "Şirniyyat & snack", e: "🍪", p: 0.75, q: "Ulker Cokoprens" },
  { n: "Ülker Halley", u: "77 q", c: "Şirniyyat & snack", e: "🍫", p: 1.15, q: "Ulker Halley" },
  { n: "Ülker Biskrem", u: "40 q", c: "Şirniyyat & snack", e: "🍪", p: 0.70, q: "Ulker Biskrem" },
  { n: "Ülker Alpella", u: "40 q", c: "Şirniyyat & snack", e: "🍫", p: 0.55, q: "Alpella" },
  { n: "Eti Popkek Kakaolu", u: "180 q", c: "Şirniyyat & snack", e: "🧁", p: 2.19, q: "Eti Popkek" },
  { n: "Eti Cin", u: "45 q", c: "Şirniyyat & snack", e: "🍪", p: 0.65, q: "Eti Cin biscuit" },
  { n: "Eti Canga", u: "45 q", c: "Şirniyyat & snack", e: "🍫", p: 1.09, q: "Eti Canga" },
  { n: "Milka Çikolata", u: "80 q", c: "Şirniyyat & snack", e: "🍫", p: 2.49, o: 2.99, q: "Milka chocolate" },
  { n: "Nutella", u: "350 q", c: "Şirniyyat & snack", e: "🍫", p: 7.90, q: "Nutella" },
  { n: "Oreo Peçenye", u: "95 q", c: "Şirniyyat & snack", e: "🍪", p: 1.29, q: "Oreo" },
  { n: "Snickers", u: "50 q", c: "Şirniyyat & snack", e: "🍫", p: 1.19, q: "Snickers" },
  { n: "Twix", u: "50 q", c: "Şirniyyat & snack", e: "🍫", p: 1.19, q: "Twix" },
  { n: "Bounty", u: "57 q", c: "Şirniyyat & snack", e: "🍫", p: 1.19, q: "Bounty chocolate" },
  { n: "KitKat", u: "41 q", c: "Şirniyyat & snack", e: "🍫", p: 1.09, q: "KitKat" },
  { n: "Kinder Bueno", u: "43 q", c: "Şirniyyat & snack", e: "🍫", p: 1.49, q: "Kinder Bueno" },
  { n: "Ritter Sport", u: "100 q", c: "Şirniyyat & snack", e: "🍫", p: 2.79, q: "Ritter Sport" },
  { n: "Haribo Goldbears", u: "80 q", c: "Şirniyyat & snack", e: "🐻", p: 1.59, q: "Haribo goldbears" },
  { n: "Lay's Çips", u: "140 q", c: "Şirniyyat & snack", e: "🥔", p: 2.19, o: 2.60, q: "Lays chips" },
  { n: "Pringles Original", u: "165 q", c: "Şirniyyat & snack", e: "🥫", p: 3.49, q: "Pringles original" },
  { n: "Doritos", u: "100 q", c: "Şirniyyat & snack", e: "🌽", p: 2.29, q: "Doritos" },
  { n: "TUC Kraker", u: "100 q", c: "Şirniyyat & snack", e: "🍘", p: 1.39, q: "TUC crackers" },

  // İçkilər
  { n: "Coca-Cola", u: "1 L", c: "İçkilər", e: "🥤", p: 1.69, q: "Coca Cola" },
  { n: "Coca-Cola Zero", u: "1 L", c: "İçkilər", e: "🥤", p: 1.69, q: "Coca Cola Zero" },
  { n: "Fanta", u: "1 L", c: "İçkilər", e: "🥤", p: 1.59, q: "Fanta orange" },
  { n: "Sprite", u: "1 L", c: "İçkilər", e: "🥤", p: 1.59, q: "Sprite" },
  { n: "Pepsi", u: "1 L", c: "İçkilər", e: "🥤", p: 1.49, q: "Pepsi" },
  { n: "7UP", u: "1 L", c: "İçkilər", e: "🥤", p: 1.49, q: "7up" },
  { n: "Fuse Tea (şaftalı)", u: "1 L", c: "İçkilər", e: "🧃", p: 1.79, q: "Fuse Tea peach" },
  { n: "Lipton Ice Tea", u: "1 L", c: "İçkilər", e: "🧃", p: 1.79, q: "Lipton Ice Tea" },
  { n: "Sirab (qazlı)", u: "0.5 L", c: "İçkilər", e: "🫧", p: 0.55, q: "Sirab water" },
  { n: "Badamlı Mineral Su", u: "1 L", c: "İçkilər", e: "💧", p: 0.79, q: "Badamli" },
  { n: "Final İçməli Su", u: "1.5 L", c: "İçkilər", e: "💧", p: 0.55, q: "Final water" },
  { n: "Red Bull", u: "250 ml", c: "İçkilər", e: "⚡", p: 2.79, q: "Red Bull" },
  { n: "Sun Juice (nar)", u: "1 L", c: "İçkilər", e: "🧃", p: 1.99, o: 2.40, q: "pomegranate juice" },

  // Süd məhsulları
  { n: "Milla Süd 2.5%", u: "1 L", c: "Süd məhsulları", e: "🥛", p: 1.75, o: 2.10, q: "milk 2.5" },
  { n: "Palmalı Süd 3.2%", u: "1 L", c: "Süd məhsulları", e: "🥛", p: 1.85, q: "milk" },
  { n: "President Kərə Yağı", u: "200 q", c: "Süd məhsulları", e: "🧈", p: 4.49, q: "President butter" },
  { n: "Danone Activia", u: "290 q", c: "Süd məhsulları", e: "🥣", p: 1.99, q: "Activia yogurt" },
  { n: "Milla Qatıq", u: "500 q", c: "Süd məhsulları", e: "🥣", p: 1.89, q: "yogurt" },
  { n: "President Pendir (gouda)", u: "300 q", c: "Süd məhsulları", e: "🧀", p: 4.99, q: "gouda cheese" },
  { n: "Söyüddəmir Yumurta", u: "10 ədəd", c: "Süd məhsulları", e: "🥚", p: 2.49, o: 3.20, q: "eggs" },
  { n: "Milla Smetana 20%", u: "300 q", c: "Süd məhsulları", e: "🍶", p: 2.29, q: "sour cream" },

  // Baqqal
  { n: "Oleyna Günəbaxan Yağı", u: "1 L", c: "Baqqal", e: "🛢️", p: 3.49, o: 4.50, q: "sunflower oil" },
  { n: "Final Düyü", u: "1 kq", c: "Baqqal", e: "🍚", p: 3.20, q: "rice" },
  { n: "Barilla Makaron", u: "500 q", c: "Baqqal", e: "🍝", p: 2.29, q: "Barilla pasta" },
  { n: "Nefis Makaron", u: "400 q", c: "Baqqal", e: "🍝", p: 1.19, q: "pasta" },
  { n: "Azərçay (qara)", u: "250 q", c: "Baqqal", e: "🍵", p: 2.29, o: 3.10, q: "black tea" },
  { n: "Lipton Çay", u: "100 ədəd", c: "Baqqal", e: "🍵", p: 4.90, q: "Lipton tea" },
  { n: "Nescafé Classic", u: "100 q", c: "Baqqal", e: "☕", p: 6.90, q: "Nescafe Classic" },
  { n: "Jacobs Monarch", u: "95 q", c: "Baqqal", e: "☕", p: 7.49, q: "Jacobs Monarch coffee" },
  { n: "Heinz Ketçup", u: "500 q", c: "Baqqal", e: "🍅", p: 3.29, q: "Heinz ketchup" },
  { n: "Calvé Mayonez", u: "400 q", c: "Baqqal", e: "🥚", p: 2.79, q: "mayonnaise" },
  { n: "Knorr Bulyon", u: "80 q", c: "Baqqal", e: "🧊", p: 1.49, q: "Knorr bouillon" },
  { n: "Final Un", u: "2 kq", c: "Baqqal", e: "🌾", p: 2.49, q: "flour" },
  { n: "Gülüstan Şəkər", u: "1 kq", c: "Baqqal", e: "🧂", p: 1.89, q: "sugar" },

  // Ət & çörək
  { n: "Araz Toyuq Döş Əti", u: "1 kq", c: "Ət & çörək", e: "🍗", p: 6.99, o: 8.90, q: "chicken breast" },
  { n: "Halal Mal Əti", u: "1 kq", c: "Ət & çörək", e: "🥩", p: 15.90, q: "beef meat" },
  { n: "Atena Kolbasa", u: "400 q", c: "Ət & çörək", e: "🌭", p: 4.29, q: "sausage" },
  { n: "Səlyan Sosiska", u: "500 q", c: "Ət & çörək", e: "🌭", p: 5.19, o: 5.99, q: "sausages" },
  { n: "“Xonça” Çörək", u: "1 ədəd", c: "Ət & çörək", e: "🍞", p: 0.60, o: 0.80, q: "bread" },
  { n: "Ruzi Lavaş", u: "1 ədəd", c: "Ət & çörək", e: "🫓", p: 0.50, q: "lavash flatbread" },

  // Təmizlik
  { n: "Ariel Paltar Tozu", u: "3 kq", c: "Təmizlik", e: "🧴", p: 12.90, o: 15.50, q: "Ariel detergent" },
  { n: "Persil Gel", u: "1.3 L", c: "Təmizlik", e: "🧴", p: 9.90, q: "Persil" },
  { n: "Fairy Qabyuyan Maye", u: "650 ml", c: "Təmizlik", e: "🧽", p: 3.49, q: "Fairy dish soap" },
  { n: "Zewa Tualet Kağızı", u: "8 ədəd", c: "Təmizlik", e: "🧻", p: 4.99, q: "Zewa toilet paper" },
  { n: "Domestos", u: "1 L", c: "Təmizlik", e: "🧴", p: 3.79, q: "Domestos" },
  { n: "Head & Shoulders Şampun", u: "400 ml", c: "Təmizlik", e: "🧴", p: 6.90, q: "Head Shoulders shampoo" },
  { n: "Colgate Diş Pastası", u: "100 ml", c: "Təmizlik", e: "🪥", p: 2.99, q: "Colgate toothpaste" },
  { n: "Palmolive Sabun", u: "90 q", c: "Təmizlik", e: "🧼", p: 0.89, q: "Palmolive soap" },

  // Uşaq
  { n: "Preline Bez (Maxi)", u: "1 paket", c: "Uşaq", e: "🍼", p: 12.90, q: "baby diapers" },
  { n: "Pampers Bez (Midi)", u: "1 paket", c: "Uşaq", e: "🍼", p: 18.90, o: 21.50, q: "Pampers diapers" },
  { n: "Nan Uşaq Südü", u: "400 q", c: "Uşaq", e: "🍼", p: 15.90, q: "Nan baby formula" },
  { n: "Aptamil", u: "400 q", c: "Uşaq", e: "🍼", p: 19.90, q: "Aptamil" },
  { n: "Huggies Salfet", u: "72 ədəd", c: "Uşaq", e: "🧷", p: 3.49, q: "Huggies wipes" },
];

// ===== Məhsul fotoları — orijinal packshot URL-ləri (Open Food/Beauty/Products Facts + rəsmi saytlar) =====
const IMGS = {
  "Ülker Çikolatalı Gofret": "https://images.openfoodfacts.org/images/products/869/050/401/6700/front_fr.4.400.jpg",
  "Ülker Çokoprens": "https://images.openfoodfacts.org/images/products/869/050/400/9085/front_en.3.400.jpg",
  "Ülker Halley": "https://images.openfoodfacts.org/images/products/869/050/403/4032/front_fr.12.400.jpg",
  "Ülker Biskrem": "https://images.openfoodfacts.org/images/products/869/050/402/0295/front_en.5.400.jpg",
  "Ülker Alpella": "https://images.openfoodfacts.org/images/products/869/050/409/0106/front_en.7.400.jpg",
  "Eti Popkek Kakaolu": "https://images.openfoodfacts.org/images/products/869/052/606/9906/front_en.50.400.jpg",
  "Eti Cin": "https://images.openfoodfacts.org/images/products/869/052/602/3175/front_fr.4.400.jpg",
  "Eti Canga": "https://images.openfoodfacts.org/images/products/869/052/604/7256/front_fr.32.400.jpg",
  "Milka Çikolata": "https://images.openfoodfacts.org/images/products/000/007/622/2276/front_en.47.400.jpg",
  "Nutella": "https://images.openfoodfacts.org/images/products/301/762/042/2003/front_en.879.400.jpg",
  "Oreo Peçenye": "https://images.openfoodfacts.org/images/products/762/230/033/6738/front_en.407.400.jpg",
  "Snickers": "https://images.openfoodfacts.org/images/products/500/015/946/1122/front_en.311.400.jpg",
  "Twix": "https://images.openfoodfacts.org/images/products/500/015/945/9228/front_en.289.400.jpg",
  "Bounty": "https://images.openfoodfacts.org/images/products/000/004/011/1216/front_en.225.400.jpg",
  "KitKat": "https://images.openfoodfacts.org/images/products/761/303/536/5896/front_fr.128.400.jpg",
  "Kinder Bueno": "https://images.openfoodfacts.org/images/products/000/008/005/2760/front_en.503.400.jpg",
  "Ritter Sport": "https://images.openfoodfacts.org/images/products/005/025/501/8008/front_en.6.400.jpg",
  "Haribo Goldbears": "https://images.openfoodfacts.org/images/products/310/322/000/9802/front_en.46.400.jpg",
  "Lay's Çips": "https://images.openfoodfacts.org/images/products/890/149/110/1837/front_en.26.400.jpg",
  "Pringles Original": "https://images.openfoodfacts.org/images/products/505/399/015/6009/front_fr.288.400.jpg",
  "Doritos": "https://images.openfoodfacts.org/images/products/316/893/017/4219/front_fr.3.400.jpg",
  "TUC Kraker": "https://images.openfoodfacts.org/images/products/541/004/100/1204/front_en.520.400.jpg",
  "Coca-Cola": "https://images.openfoodfacts.org/images/products/544/900/000/0996/front_en.1107.400.jpg",
  "Coca-Cola Zero": "https://images.openfoodfacts.org/images/products/544/900/013/1836/front_en.673.400.jpg",
  "Fanta": "https://images.openfoodfacts.org/images/products/544/900/001/7918/front_de.58.400.jpg",
  "Sprite": "https://images.openfoodfacts.org/images/products/544/900/001/4535/front_en.132.400.jpg",
  "Pepsi": "https://images.openfoodfacts.org/images/products/594/220/400/7698/front_ro.21.400.jpg",
  "7UP": "https://images.openfoodfacts.org/images/products/350/211/000/1900/front_fr.74.400.jpg",
  "Fuse Tea (şaftalı)": "https://images.openfoodfacts.org/images/products/544/900/023/6760/front_fr.4.400.jpg",
  "Lipton Ice Tea": "https://images.openfoodfacts.org/images/products/500/011/804/7817/front_en.45.400.jpg",
  "Sirab (qazlı)": "https://images.openfoodfacts.org/images/products/476/002/350/0029/front_lt.3.400.jpg",
  "Badamlı Mineral Su": "https://www.badamli.az/assets/img/mahsullar/sidebar/B_Pet_qazsiz_05L.png",
  "Final İçməli Su": "https://images.openfoodfacts.org/images/products/000/001/245/2661/front_en.16.400.jpg",
  "Red Bull": "https://images.openfoodfacts.org/images/products/900/249/010/0070/front_en.245.400.jpg",
  "Sun Juice (nar)": "https://images.openfoodfacts.org/images/products/084/020/574/6422/front_en.3.400.jpg",
  "Milla Süd 2.5%": "https://images.openfoodfacts.org/images/products/476/008/160/0037/front_ru.3.400.jpg",
  "Palmalı Süd 3.2%": "https://images.openfoodfacts.org/images/products/869/297/141/3075/front_en.14.400.jpg",
  "President Kərə Yağı": "https://images.openfoodfacts.org/images/products/315/525/120/5500/front_fr.227.400.jpg",
  "Danone Activia": "https://images.openfoodfacts.org/images/products/303/349/054/5185/front_fr.55.400.jpg",
  "Milla Qatıq": "https://images.openfoodfacts.org/images/products/478/008/013/1417/front_uz.4.400.jpg",
  "President Pendir (gouda)": "https://images.openfoodfacts.org/images/products/322/802/224/0038/front_en.3.400.jpg",
  "Söyüddəmir Yumurta": "https://images.openfoodfacts.org/images/products/356/007/122/7302/front_fr.70.400.jpg",
  "Milla Smetana 20%": "https://images.openfoodfacts.org/images/products/482/004/570/4079/front_uk.13.400.jpg",
  "Oleyna Günəbaxan Yağı": "https://images.openfoodfacts.org/images/products/074/511/471/6576/front_en.3.400.jpg",
  "Final Düyü": "https://images.openfoodfacts.org/images/products/890/153/707/1018/front_fr.6.400.jpg",
  "Barilla Makaron": "https://images.openfoodfacts.org/images/products/807/680/019/5057/front_en.3809.400.jpg",
  "Nefis Makaron": "https://images.openfoodfacts.org/images/products/869/082/800/0010/front_fr.5.400.jpg",
  "Azərçay (qara)": "https://images.openfoodfacts.org/images/products/463/000/682/6654/front_de.3.400.jpg",
  "Lipton Çay": "https://images.openfoodfacts.org/images/products/871/120/046/1646/front_en.10.400.jpg",
  "Nescafé Classic": "https://images.openfoodfacts.org/images/products/520/121/904/6109/front_en.17.400.jpg",
  "Jacobs Monarch": "https://images.openfoodfacts.org/images/products/460/700/177/1548/front_ru.5.400.jpg",
  "Heinz Ketçup": "https://images.openfoodfacts.org/images/products/871/570/040/7760/front_en.141.400.jpg",
  "Calvé Mayonez": "https://images.openfoodfacts.org/images/products/872/018/238/7547/front_it.3.400.jpg",
  "Knorr Bulyon": "https://images.openfoodfacts.org/images/products/871/256/647/9368/front_en.58.400.jpg",
  "Final Un": "https://images.openfoodfacts.org/images/products/324/541/466/2926/front_fr.95.400.jpg",
  "Gülüstan Şəkər": "https://images.openfoodfacts.org/images/products/885/025/610/0106/front_en.7.400.jpg",
  "Araz Toyuq Döş Əti": "https://images.openfoodfacts.org/images/products/309/575/704/7108/front_fr.233.400.jpg",
  "Halal Mal Əti": "https://images.openfoodfacts.org/images/products/322/706/100/0023/front_en.59.400.jpg",
  "Atena Kolbasa": "https://images.openfoodfacts.org/images/products/000/002/043/7022/front_en.36.400.jpg",
  "Səlyan Sosiska": "https://images.openfoodfacts.org/images/products/848/000/053/1414/front_en.49.400.jpg",
  "“Xonça” Çörək": "https://images.openfoodfacts.org/images/products/501/004/400/0121/front_en.67.400.jpg",
  "Ruzi Lavaş": "https://images.openfoodfacts.org/images/products/007/411/700/0734/front_en.59.400.jpg",
  "Ariel Paltar Tozu": "https://images.openproductsfacts.org/images/products/870/021/611/0938/front_fr.3.400.jpg",
  "Persil Gel": "https://images.openfoodfacts.org/images/products/401/520/003/5154/front_de.11.400.jpg",
  "Fairy Qabyuyan Maye": "https://images.openfoodfacts.org/images/products/401/540/091/7304/front_es.3.400.jpg",
  "Zewa Tualet Kağızı": "https://images.openproductsfacts.org/images/products/732/254/050/8529/front_ru.6.400.jpg",
  "Domestos": "https://images.openproductsfacts.org/images/products/871/764/423/1180/front_fr.20.400.jpg",
  "Head & Shoulders Şampun": "https://images.openfoodfacts.org/images/products/870/021/653/2440/front_nl.7.400.jpg",
  "Colgate Diş Pastası": "https://images.openbeautyfacts.org/images/products/628/100/111/2013/front_en.5.400.jpg",
  "Palmolive Sabun": "https://images.openbeautyfacts.org/images/products/869/349/503/2766/front_ru.9.400.jpg",
  "Preline Bez (Maxi)": "https://images.openproductsfacts.org/images/products/011/922/100/4961/front_es.9.400.jpg",
  "Pampers Bez (Midi)": "https://images.openproductsfacts.org/images/products/401/540/068/0758/front_fr.3.400.jpg",
  "Nan Uşaq Südü": "https://images.openfoodfacts.org/images/products/761/303/779/2935/front_fr.3.400.jpg",
  "Aptamil": "https://images.openfoodfacts.org/images/products/304/109/181/4227/front_fr.11.400.jpg",
  "Huggies Salfet": "https://images.openfoodfacts.org/images/products/502/905/355/0091/front_en.3.400.jpg",
};

const CATS = ["Hamısı", ...Array.from(new Set(PRODUCTS.map((p) => p.c)))];
const CAT_ICON = { "Hamısı": "🛒", "Şirniyyat & snack": "🍫", "İçkilər": "🥤", "Süd məhsulları": "🥛", "Baqqal": "🛍️", "Ət & çörək": "🍗", "Təmizlik": "🧼", "Uşaq": "🍼" };

let activeCat = "Hamısı";
let query = "";

const grid = document.getElementById("catalogGrid");
const filters = document.getElementById("catFilters");
const resultCount = document.getElementById("resultCount");
const search = document.getElementById("search");

filters.innerHTML = CATS.map(
  (c) => `<button class="cat-btn${c === activeCat ? " active" : ""}" data-cat="${c}">${CAT_ICON[c] || "🏷️"} ${c}</button>`
).join("");

function render() {
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter(
    (p) => (activeCat === "Hamısı" || p.c === activeCat) && (q === "" || p.n.toLowerCase().includes(q))
  );
  resultCount.textContent = list.length + " məhsul";
  grid.innerHTML = list
    .map((p) => {
      const disc = p.o ? `<span class="badge-disc">-${Math.round((1 - p.p / p.o) * 100)}%</span>` : "";
      const old = p.o ? `<span class="old">${p.o.toFixed(2)} ₼</span> ` : "";
      const safeName = p.n.replace(/"/g, "&quot;");
      const photo = IMGS[p.n]
        ? `<img class="cat-photo" loading="lazy" src="${IMGS[p.n]}" alt="${safeName}" onload="const e=this.parentElement.querySelector('.emoji'); if(e) e.style.display='none';" onerror="this.remove()">`
        : "";
      return `<article class="cat-card">
        <div class="cat-emoji" data-name="${safeName}"><span class="emoji">${p.e}</span>${photo}${disc}</div>
        <div class="cat-info">
          <h3>${p.n}</h3>
          <span class="unit">${p.u}</span>
          <p class="price">${old}<span class="new">${p.p.toFixed(2)} ₼</span></p>
        </div>
      </article>`;
    })
    .join("");
  if (list.length === 0) {
    grid.innerHTML = `<p class="empty">Nəticə tapılmadı 🤔</p>`;
  }
}

filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-btn");
  if (!btn) return;
  activeCat = btn.dataset.cat;
  filters.querySelectorAll(".cat-btn").forEach((b) => b.classList.toggle("active", b === btn));
  render();
});

search.addEventListener("input", (e) => {
  query = e.target.value;
  render();
});

render();
