class Product {

  private _name: string;
  private _price: number = 0;
  private _stock: number = 0;

  constructor(name: string, price: number, stock: number) {
    this._name = name;
    this.price = price; 
    this.stock = stock;
  }


  get name(): string {
    return this._name;
  }
  set name(value: string) {
    this._name = value;
  }


  get price(): number {
    return this._price;
  }
  set price(value: number) {
    if (value > 0) {
      this._price = value;
    } else {
      console.log("Warning: Price must be greater than 0.");
    }
  }


  get stock(): number {
    return this._stock;
  }
  set stock(value: number) {
    if (value >= 0) {
      this._stock = value;
    } else {
      console.log("Warning: Stock cannot be negative.");
    }
  }


  get inventoryValue(): number {
    return this._price * this._stock;
  }
}




const laptop = new Product("Laptop", 30000, 5);


laptop.price = -500; 


console.log(`Total Inventory Value: ${laptop.inventoryValue}`);