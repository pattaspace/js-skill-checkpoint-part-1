// Question #5
const products = [
  {
    name: "เสื้อยืด",
    price: 10,
    quantity: 2,
  },
  {
    name: "กางเกงยีนส์",
    price: 5,
    quantity: 3,
  },
  {
    name: "เสื้อเชิ้ต",
    price: 10,
    quantity: 5,
  },
];

// เริ่มเขียนโค้ดตรงนี้
//- ให้เขียนฟังก์ชันชื่อ `calculateTotalPrice` ที่รับ `products` และ `promotionCode` เป็น Argument
//โดยที่ฟังก์ชันจะ Return ผลลัพธ์ออกมาเป็น มูลค่ารวมของจำนวนสินค้าทั้งหมดในตะกร้าสินค้า โดยที่จะต้องสามารถคำนวนมูลค่าพร้อมโค้ดส่วนลดได้ตามเงื่อนไขต่อไปนี้

//"SALE20"	ลด 20% จากมูลค่ารวมของสินค้าในตะกร้า
const promotionCode20Percent = "SALE20";
//"SALE50"	ลด 50% จากมูลค่ารวมของสินค้าในตะกร้า 
const promotionCode50Perdcent = "SALE50";
//ไม่มี	ไม่ได้รับส่วนลด
const noPromotionCode = "";

// Start code here
function calculateTotalPrice(products, promotionCode) {
  let totalPrice = 0;

  for (let i = 0; i < products.length; i++) {
    //มูลค่ารวมของจำนวนสินค้าทั้งหมดในตะกร้าสินค้า = ราคาต่อชิ้น * จำนวนสินค้าคูณกันทั้งหมดชิ้น
    totalPrice += products[i].price * products[i].quantity;
  }


//ส่วนลดตามเงื่อนไข
   if (promotionCode === promotionCode20Percent) {
      totalPrice = totalPrice * 0.8;

    } else if (promotionCode === promotionCode50Perdcent) {
      totalPrice = totalPrice * 0.5;      

    } else {
      totalPrice = totalPrice;  
    }
    
    return totalPrice;
  }


  // เรียกใช้ฟังก์ชัน
const result = calculateTotalPrice(products, "SALE20");
console.log("มูลค่ารวมของจำนวนสินค้าทั้งหมดในตะกร้าสินค้า: " + result + " บาท");

const result2 = calculateTotalPrice(products, "SALE50");
console.log("มูลค่ารวมของจำนวนสินค้าทั้งหมดในตะกร้าสินค้า: " + result2 + " บาท");

const result3 = calculateTotalPrice(products, "");
console.log("มูลค่ารวมของจำนวนสินค้าทั้งหมดในตะกร้าสินค้า: " + result3 + " บาท");
  

