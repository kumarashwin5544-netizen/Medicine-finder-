let medicines = [
  {
    name: "Daraprin",
    manufacturer: "Jan Aushadhi Kendra",
    price: "Rs. 250",
    image: "https://dwaey.com/medrg/upload/1723992724.png",
    alternatives: [
      {
        name: "Daramin",
        manufacturer: "Indica Laboratories Pvt Ltd",
        price: "Rs. 15",
        image: "https://www.netmeds.com/images/product-v1/600x600/1136339/daramin_25mg-tablet_10s_742022_0_0.jpg"
      }
    ]
  },

  {
    name: "Zytiga",
    manufacturer: "",
    price: "Rs. 75000",
    image: "https://assets.mrmed.in/product-images/product-images-1719919503102-367500702-Zytiga%20250mg%20Tablet_103434.jpg",
    alternatives: [
      {
        name: "Mytera",
        manufacturer: "Mylan Pharma",
        price: "Rs. 15000",
        image: "https://onemg.gumlet.io/l_watermark_346,w_480,h_480/a_ignore,w_480,h_480,c_fit,q_auto,f_auto/cx456kwzkuscoxk4bl4d.jpg"
      },
      {
        name: "Abitate",
        manufacturer: "RPG Life Sciences",
        price: "Rs. 29000",
        image: "https://assets.mrmed.in/product-images/product-images-1632405352428-700552497-100012_1.jpg"
      }
    ]
  },

  {
    name: "Glivec",
    manufacturer: "",
    price: "Rs. 6600",
    image: "https://onemg.gumlet.io/l_watermark_346,w_690,h_700/a_ignore,w_690,h_700,c_pad,q_auto,f_auto/a0f76dfdb04146cfb0ec1f5099800eb6.jpg",
    alternatives: [
      {
        name: "Veenat",
        manufacturer: "Natco Pharma",
        price: "Rs. 1500",
        image: "https://onemg.gumlet.io/l_watermark_346,w_690,h_700/a_ignore,w_690,h_700,c_pad,q_auto,f_auto/a5f53d8d234d45a695d7c6f59707c652.jpg"
      }
    ]
  },

  {
    name: "Paracetamol",
    manufacturer: "",
    price: "Rs. 20-30 per 10 tablets",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/9/QR/AF/MV/69966959/paracip-paracetamol-650-tablet.jpg",
    alternatives: [
      { name: "Crocin", manufacturer: "GSK", price: "", image: "https://cdn01.pharmeasy.in/dam/products_otc/H45820/crocin-650-tablet-15-nos-3-1689759566.jpg" },
      { name: "Dolo 65", manufacturer: "Micro Labs", price: "", image: "https://assets.truemeds.in/Images/ProductImage/TM-TACR1-011691/dolo-650-tablet-15_dolo-650-tablet-15--TM-TACR1-011691_1.png" },
      { name: "Calpol", manufacturer: "GSK", price: "", image: "https://drugstreet.in/wp-content/uploads/2023/12/1000046750.jpg" }
    ]
  },

  {
    name: "Combiflam",
    manufacturer: "Sanofi",
    price: "Rs. 20-30 per 10 tablets",
    image: "https://images.apollo247.in/pub/media/catalog/product/c/o/combiflam_tablet_20_s-1.png",
    alternatives: [
      { name: "Ibuprofen", manufacturer: "Abbott", price: "", image: "https://5.imimg.com/data5/SELLER/Default/2023/9/344827499/TG/YT/FY/192270567/ibuprofen-tablet-400mg.png" },
      { name: "Brufen", manufacturer: "Abbott", price: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYUmWwHGkFj5M1SKY0GM-af-pHOyLMcLqRdQ&s" }
    ]
  },

  {
    name: "Disprin",
    manufacturer: "Reckitt Benckiser",
    price: "Rs. 10-20 for 10 tablets",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfABbWyZY3yywBJtf60mpv4GyfpwTHVj5yGA&s",
    alternatives: [
      { name: "Ecosprin", manufacturer: "USV Ltd.", price: "", image: "https://assets.truemeds.in/Images/ProductImage/TM-TACR1-012745/ecosprin-75-tablet-14_ecosprin-75-tablet-14--TM-TACR1-012745_1.png" },
      { name: "Aspirin", manufacturer: "Bayer", price: "", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCeIfr0UEUuInFvEhsJRyF3aVQKXuaMSIalA&s" }
    ]
  },

  {
    name: "ORS",
    manufacturer: "",
    price: "Rs. 15-25 per sachet",
    image: "https://cdn01.pharmeasy.in/dam/products_otc/W81928/prolyte-ors-orange-drink-sachet-21-gm-2-1654249497.jpg",
    alternatives: [
      { name: "Electral", manufacturer: "FDC Ltd", price: "", image: "https://m.media-amazon.com/images/I/81jrDrIJoNL.jpg" },
      { name: "ORSL", manufacturer: "Dabur", price: "", image: "https://images.apollo247.in/pub/media/catalog/product/o/r/ors0011_1-1-_1_.jpg" },
      { name: "Peditral", manufacturer: "Cipla", price: "", image: "https://images.apollo247.in/pub/media/catalog/product/P/E/PED0040_1_1.jpg" }
    ]
  }
];

let list = document.getElementById("medicineList");


function renderMedicines(data) {
  list.innerHTML = "";

  for (let i = 0; i < data.length; i++) {
    let med = data[i];

    list.innerHTML =
      list.innerHTML +
      "<div class='card'>" +
        "<img src='" + med.image + "'>" +
        "<div>" +
          "<p>" + med.name + "</p>" +
          "<p>" + med.price + "</p>" +
          "<p>" + med.manufacturer + "</p>" +
        "</div>" +
      "</div>";
  }
}


function searchMedicine() {
  let value = document.getElementById("input").value.toLowerCase();

  
  if (value === "") {
    renderMedicines(medicines);
    return;
  }


  for (let i = 0; i < medicines.length; i++) {
    if (medicines[i].name.toLowerCase() === value) {
      showAlternatives(medicines[i]);
      return;
    }
  }

  list.innerHTML = "<p style='margin:10px'>No medicine found</p>";
}

function showAlternatives(med) {
  list.innerHTML =
    "<button class='back-btn' onclick='renderMedicines(medicines)'>Back to Search</button>" +
    "<p style='margin:10px'>Alternate Medicines</p>";

  for (let i = 0; i < med.alternatives.length; i++) {
    let alt = med.alternatives[i];

    list.innerHTML =
      list.innerHTML +
      "<div class='card'>" +
        "<img src='" + alt.image + "'>" +
        "<div>" +
          "<p>" + alt.name + "</p>" +
          "<p>" + alt.price + "</p>" +
          "<p>" + alt.manufacturer + "</p>" +
        "</div>" +
      "</div>";
  }
}

renderMedicines(medicines);        