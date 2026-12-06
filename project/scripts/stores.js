const stores = [
  {
    storeName: "Prairie Fresh Market",
    streetAddress: "1234 Main St.",
    cityStateZip: "Happy City TX 98705",
    storePhone: "555-555-9876",
  },
  {
    storeName: "Hillside Grocers",
    streetAddress: "4563 Charlie St.",
    cityStateZip: "Bellevue City TX 98880",
    storePhone: "555-555-4567",
  },
   {
    storeName: "Opal Creek Foods",
    streetAddress: "15698 Opal Creek St.",
    cityStateZip: "Happy City TX 98705",
    storePhone: "555-555-1573",
  },
  {
    storeName: "Maple Lane Market",
    streetAddress: "75368 Main St.",
    cityStateZip: "Happy City TX 98885",
    storePhone: "555-555-7832",
  },
  {
    storeName: "Bluebonnet Grocery",
    streetAddress: "47812 Crimea St.",
    cityStateZip: "Happy City TX 98765",
    storePhone: "555-555-6587",
  },
  {
    storeName: "Riverbend Fresh Foods",
    streetAddress: "56712 Opal Ln.",
    cityStateZip: "Happy City TX 98765",
    storePhone: "555-555-4588",
  }
]

//CREATE CARDS//

if (document.querySelector(".stores-grid")) {
  createStoresCard(stores);
}

function createStoresCard(stores) {
  stores.forEach(function (store) {
    const storeCard = document.createElement("section");
    const storeName = document.createElement("h3");
    const streetAddress = document.createElement("p");
    const cityStateZip = document.createElement("p");
    const storePhone = document.createElement("p");
    
    storeName.textContent = store.storeName;
    streetAddress.innerHTML = `<span class="label">Address:</span> ${store.streetAddress}`;
    cityStateZip.innerHTML = `<span class="label">City, State Zip: </span> ${store.cityStateZip}`;
    storePhone.innerHTML = `<span class="label">Store Phone: </span> ${store.storePhone}`;
    
    storeCard.append(storeName, streetAddress, cityStateZip, storePhone);
    document.querySelector(".stores-grid").appendChild(storeCard);
  });
}
