// Question #4
const inventory = [
  { name: "Apple", price: 35, quantity: 100 },
  { name: "Banana", price: 10, quantity: 50 },
  { name: "Orange", price: 30, quantity: 60 },
];
// เริ่มเขียนโค้ดตรงนี้
//เขียนโปรแกรมในการหาสินค้าที่มีจำนวนต่ำที่สุดในคลังสินค้า

function findMinQuantityItem(inventory) {
  let minQuantityItem = inventory[0];

  for (let i = 1; i < inventory.length; i++) {

  if (inventory[i].quantity < minQuantityItem.quantity) {
    minQuantityItem = inventory[i];
  }
} 
    return minQuantityItem;
}

// เรียกใช้ฟังก์ชัน
const result = findMinQuantityItem(inventory);
console.log(`สินค้าที่มีจำนวนต่ำที่สุดในคลังสินค้าคือ ${result.name} ซึ่งมี ${result.quantity} ชิ้น`);