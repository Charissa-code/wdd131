//PRODUCT CARD ARRAY OBJECTS//

let products = [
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

//CREATE PRODUCT CARDS//

const savedProducts = JSON.parse(localStorage.getItem("products"));
if (savedProducts) {
  products = savedProducts;
  }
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
    
    //since adding image is not required in form yet//
    if (products.prodImage) {
      productCard.prepend(prodImage);
      prodImage.setAttribute("src", products.prodImage);
      prodImage.setAttribute("alt", `${products.prodName}`);
      prodImage.setAttribute("loading", "lazy");
    }

    prodName.textContent = products.prodName;
    prodSize.innerHTML = `<span class="label">Size: </span> ${products.prodSize}`;
    prodColor.innerHTML = `<span class="label">Color: </span> ${products.prodColor}`;
    prodPrice.innerHTML = `<span class="label">Price: $</span> ${products.prodPrice.toFixed(2)}`;
    prodSKU.innerHTML = `<span class="label">SKU: </span> ${products.prodSKU}`;
    prodUPC.innerHTML = `<span class="label">UPC: </span> ${products.prodUPC}`;
    soldAt.innerHTML = `<span class="label">Sold At: </span><ul>${products.soldAt.join("<br>")}`;
    
    productCard.append(prodName, prodSize, prodColor, prodPrice, prodSKU, prodUPC, soldAt);
    document.querySelector(".products-grid").appendChild(productCard);
  });
}



//PRODUCT FORM ACTIONS//
const nameInput = document.querySelector("#name");
const sampSzInput = document.querySelector("#sample");
const stndSzInput = document.querySelector("#standard");
const colorInput = document.querySelector("#color");
const priceInput = document.querySelector("#price");
const skuInput = document.querySelector("#sku");
const upcInput = document.querySelector("#upc");

const storesSelect = document.querySelector("#store-select");
stores.forEach(function (store) {
  const storeChoice = document.createElement("option")
  storeChoice.textContent = `${store.storeName}`;
  storeChoice.value = `${store.storeName}`;
  storesSelect.append(storeChoice);
  
});

const productForm = document.querySelector("#product-form");
productForm.addEventListener("submit", () => {
  const sizes = [];
  if (sampSzInput.checked) {
    sizes.push("sample");
  }
  if (stndSzInput.checked) {
    sizes.push("standard");
  }
  const addedProduct = {
    prodName: nameInput.value,
    prodSize: sizes,
    prodColor: colorInput.value,
    prodPrice: Number(priceInput.value),
    prodSKU: skuInput.value,
    prodUPC: upcInput.value,
    soldAt: [storesSelect.value],
    }
  products.push(addedProduct);
  localStorage.setItem("products", JSON.stringify(products));
  
});

//ADD PRODUCT FORM BUTTON//
const prodFormBtn = document.querySelector("#product-form-btn");
if (prodFormBtn) {
  prodFormBtn.addEventListener("click", () => {
    productForm.classList.toggle("show");
  });
}




