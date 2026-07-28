// String
const companyName = "Tao Food";

// Number
let totalBranches = 2; // თბილისი და ქუთაისი

// Boolean
const isManufacturingActive = true;

// Undefined
let nextDeliveryDate;

// Null
const currentDiscount = null;

// BigInt
let batchBarcode = 89456123987123456789n;

// Symbol
const databaseId = Symbol("inventory_id");

const productName =
  "მაღალი ენერგეტიკული ღირებულების ძაღლის საკვები (25კგ ტომარა)";
const price = 145.5;

let quantity = 450;
let isAvailable = true;

let totalPrice = price * quantity;

console.log(
  "პროდუქტი: " +
    productName +
    " | რაოდენობა: " +
    quantity +
    " | სულ გადასახდელი: " +
    totalPrice +
    " ლარი. ხელმისაწვდომია: " +
    isAvailable +
    ".",
);

console.log(
  `პროდუქტი: ${productName} | რაოდენობა: ${quantity} | სულ გადასახდელი: ${totalPrice} ლარი. ხელმისაწვდომია: ${isAvailable}.`,
);
