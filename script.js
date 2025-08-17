function createProduct(name, description, price) {
    return {
        name,
        description,
        price,
        info: function () {
            return `товар: ${this.name}; цена: ${this.price}; описание: ${this.description}`;
        }
    };
}
const product1 = createProduct("notebook lenovo thinkpad","cpu intel core7, ram:16gb", 1283);
const product2 = createProduct("iphoe 16 Pro Max","A18 Pro Chip, Neue 6‑Core CPU ",1329);
const product3 = createProduct("ACER Nitro V 15","Intel Core i9-13900H Prozessor (24 MB Cache, bis zu 5,40 GHz)",999);

const products = [product1,product2,product3];


for (let i = 0; i < products.length; i++) {
    const p = products[i];
    console.log(`Товар ${i + 1}`);
    console.log(`name: ${p.name}`);
    console.log(`price: ${p.price}`);
    console.log(`description: ${p.description}`);
    console.log(`info: ${p.info()}`);
}
