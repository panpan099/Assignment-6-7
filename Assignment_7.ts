
class Book {
  title: string;
  author: string;
  price: number;
  stock: number;

  constructor(title: string, author: string, price: number, stock: number) {
    this.title = title;
    this.author = author;
    this.price = price;
    this.stock = stock;
  }

  sellBook(quantity: number): void {
    if (this.stock >= quantity) {
      this.stock -= quantity;
      const total = this.price * quantity;
      console.log(`[Book] ขาย "${this.title}" จำนวน ${quantity} เล่ม | ยอดชำระ: ${total} บาท (คงเหลือ: ${this.stock})`);
    } else {
      console.log(`[Book] สินค้า "${this.title}" มีไม่พอในคลัง (เหลือเพียง ${this.stock} เล่ม)`);
    }
  }
}


class EBook extends Book {
  fileSize: number;
  downloadLink: string;

  constructor(title: string, author: string, price: number, fileSize: number, downloadLink: string) {

    super(title, author, price, Infinity);
    this.fileSize = fileSize;
    this.downloadLink = downloadLink;
  }


  override sellBook(quantity: number): void {
    const total = this.price * quantity;
    console.log(`[EBook] ขาย "${this.title}" จำนวน ${quantity} เล่ม | ยอดชำระ: ${total} บาท`);
    console.log(` -> ลิงก์ดาวน์โหลด (${this.fileSize} MB): ${this.downloadLink}`);
  }
}


class PrintedBook extends Book {
  weight: number;
  shippingCost: number;

  constructor(title: string, author: string, price: number, stock: number, weight: number, shippingCost: number) {
    super(title, author, price, stock);
    this.weight = weight;
    this.shippingCost = shippingCost;
  }


  override sellBook(quantity: number): void {
    if (this.stock >= quantity) {
      this.stock -= quantity;
      const productTotal = this.price * quantity;
      const grandTotal = productTotal + this.shippingCost;
      console.log(`[PrintedBook] ขาย "${this.title}" จำนวน ${quantity} เล่ม`);
      console.log(` -> ค่าหนังสือ: ${productTotal} บาท + ค่าจัดส่ง: ${this.shippingCost} บาท | ยอดชำระทั้งหมด: ${grandTotal} บาท (คงเหลือ: ${this.stock})`);
    } else {
      console.log(`[PrintedBook] สินค้า "${this.title}" มีไม่พอในคลัง`);
    }
  }
}



const normalBook = new Book("TypeScript Basics", "John Doe", 300, 10);
normalBook.sellBook(2);

console.log("---");

const myEBook = new EBook("Learn OOP in TS", "Jane Smith", 199, 15, "https://example.com/download/oop");
myEBook.sellBook(1);

console.log("---");

const myPrintedBook = new PrintedBook("Clean Code", "Robert C. Martin", 450, 5, 0.8, 50);
myPrintedBook.sellBook(2);