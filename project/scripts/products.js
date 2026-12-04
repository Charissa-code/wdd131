const products = [
  {
    prodName: "Spicy Autumn Soap",
    prodSize: "4oz.",
    prodColor: "Cinnamon Peach",
    prodPrice: 11.99,
    prodSKU: "10-SA4OZ-1001",
    prodUPC: "123645678905",
    soldAt: ["Prairie Fresh Market", "Opal Creek Foods", "Maple Lane Market", "Bluebonnet Grocery"],
    prodImage: "images/spicy-autumn.webp"
  },
  {
    prodName: "Cucumber Lime Soap",
    prodSize: "4oz.",
    prodColor: "Lime and Cream",
    prodPrice: 11.99,
    prodSKU: "10-CULM4OZ-1001",
    prodUPC: "123645678906",
    soldAt: ["Prairie Fresh Market", "Hillside Grocers","Opal Creek Foods", "Maple Lane Market", "Bluebonnet Grocery", "Riverbend Fresh Foods"],
    prodImage: "images/cucumber-lime.webp"
  },
    {
    prodName: "Intoxicating Soap",
    prodSize: "4oz.",
    prodColor: "Black, Gray, Cream, Gold",
    prodPrice: 11.99,
    prodSKU: "10-IXG4OZ-1001",
    prodUPC: "123645678907",
    soldAt: ["Prairie Fresh Market", "Opal Creek Foods", "Maple Lane Market", "Bluebonnet Grocery"],
    prodImage: "images/intoxicating.webp"
  },
  {
    prodName: "Raspberry Gardenia Soap",
    prodSize: "4oz.",
    prodColor: "Yellow, Lime, Pink",
    prodPrice: 11.99,
    prodSKU: "10-RG4OZ-1001",
    prodUPC: "123645678908",
    soldAt:
      ["Prairie Fresh Market",
        "Opal Creek Foods",
        "Maple Lane Market",
        "Bluebonnet Grocery"],
    prodImage: "images/raspberry-gardenia.webp"
  },
  {
    prodName: "Oatmeal Honey Goatmilk Soap",
    prodSize: "4oz.",
    prodColor: "Tan",
    prodPrice: 11.99,
    prodSKU: "10-OHG4OZ-1001",
    prodUPC: "123645678910",
    soldAt:
      ["Prairie Fresh Market",
        "Hillside Grocers", 
        "Opal Creek Foods", 
        "Maple Lane Market",
        "Bluebonnet Grocery",
        "Riverbend Fresh Foods"],
    prodImage: "images/oat-honey-goatmilk.webp"
  },
  {
    prodName: "Sea Spray Soap",
    prodSize: "4oz.",
    prodColor: "Blue, Tan",
    prodPrice: 11.99,
    prodSKU: "10-SEA4OZ-1001",
    prodUPC: "123645678911",
    soldAt: ["Prairie Fresh Market", "Hillside Grocers","Opal Creek Foods", "Maple Lane Market", "Bluebonnet Grocery", "Riverbend Fresh Foods"],
    prodImage: "images/seaspray-clay.webp"
  },
  {
    prodName: "Watermelon Soap",
    prodSize: "4oz.",
    prodColor: "Green, Pink",
    prodPrice: 11.99,
    prodSKU: "10-WM4OZ-1001",
    prodUPC: "123645678912",
    soldAt: ["Prairie Fresh Market", "Opal Creek Foods", "Maple Lane Market", "Bluebonnet Grocery"],
    prodImage: "images/watermelon.webp"
  },
]

createProductCard(products);

function createProductCard(filteredProduct) {
  
  filteredProduct.forEach(function (products) {
    const productCard = document.createElement("section");
    const prodName = document.createElement("h3");
    const prodSize = document.createElement("p");
    const prodColor = document.createElement("p");
    const prodPrice = document.createElement("p");
    const prodSKU = document.createElement("p");
    const prodUPC = document.createElement("p");
    const soldAt = document.createElement("div");
    const prodImage = document.createElement("img");

    prodName.textContent = products.prodName;
    prodSize.innerHTML = `<span class="label">Size: </span> ${products.prodSize}`;
    prodColor.innerHTML = `<span class="label">Color: </span> ${products.prodColor}`;
    prodPrice.innerHTML = `<span class="label">Price: $</span> ${products.prodPrice.toFixed(2)}`;
    prodSKU.innerHTML = `<span class="label">SKU: </span> ${products.prodSKU}`;
    prodUPC.innerHTML = `<span class="label">UPC: </span> ${products.prodUPC}`;
    soldAt.innerHTML = `<span class="label">Sold At: </span><ul>${products.soldAt.join("<br>")}`;
    
    prodImage.setAttribute("src", products.prodImage);
    prodImage.setAttribute("alt", `${products.prodName}`);
    prodImage.setAttribute("loading", "lazy");
    productCard.append(prodImage, prodName, prodSize, prodColor, prodPrice, prodSKU, prodUPC, soldAt);
    document.querySelector(".products-grid").appendChild(productCard);
  });
}
