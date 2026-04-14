const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/boutiqueDB")
.then(()=>console.log("MongoDB Connected"));

const productSchema = new mongoose.Schema({
 name:String,
 price:Number,
 description:String,
 image:String
});

const Product = mongoose.model("Product",productSchema);

const products = [

{
name:"Designer Saree",
price:3200,
description:"Beautiful silk saree perfect for weddings",
image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990"
},

{
name:"Party Gown",
price:4500,
description:"Elegant evening party gown",
image:"https://images.unsplash.com/photo-1520975661595-6453be3f7070"
},

{
name:"Bridal Lehenga",
price:8500,
description:"Traditional bridal lehenga set with embroidery",
image:"https://images.unsplash.com/photo-1593032465171-8f2b8e5cbd1c"
},

{
name:"Designer Kurti",
price:1200,
description:"Stylish cotton kurti for daily wear",
image:"https://images.unsplash.com/photo-1603252109303-2751441dd157"
},

{
name:"Western Dress",
price:2200,
description:"Modern western outfit for casual events",
image:"https://images.unsplash.com/photo-1509631179647-0177331693ae"
},

{
name:"Anarkali Suit",
price:2800,
description:"Elegant Anarkali suit for festive occasions",
image:"https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03"
},

{
name:"Printed Saree",
price:1900,
description:"Lightweight printed saree for casual wear",
image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c"
},

{
name:"Fashion Top",
price:900,
description:"Trendy top for daily fashion",
image:"https://images.unsplash.com/photo-1495121605193-b116b5b09a14"
},

{
name:"Ethnic Kurta Set",
price:2100,
description:"Traditional kurta set for festivals",
image:"https://images.unsplash.com/photo-1602810319428-019690571b5b"
},

{
name:"Designer Salwar Suit",
price:3000,
description:"Stylish salwar suit with embroidery",
image:"https://images.unsplash.com/photo-1602810319428-019690571b5b"
}

];

async function seed(){

await Product.deleteMany();

await Product.insertMany(products);

console.log("Products Inserted");

mongoose.connection.close();

}

seed();