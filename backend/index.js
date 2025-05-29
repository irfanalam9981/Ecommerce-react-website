const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const { type } = require("os");
const { error } = require("console");
const jwt = require('jsonwebtoken');

const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect("mongodb+srv://User:99814222@cluster0.9fv5foe.mongodb.net/e-commerce")
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.error("MongoDB Connection Error:", error));

// Serve static images
app.use('/images', express.static(path.join(__dirname, 'upload/images')));

// Image Upload Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './upload/images');
  },
  filename: function (req, file, cb) {
    cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage: storage });

// Image Upload API
app.post("/upload", upload.single("product"), (req, res) => {
  console.log("File uploaded:", req.file);

  if (!req.file) {
    return res.status(400).json({
      success: 0,
      message: "No file uploaded",
    });
  }

  res.json({
    success: 1,
    image_url: `http://localhost:${port}/images/${req.file.filename}`,
  });
});

// Product Schema
const Product = mongoose.model("Product", {
  id: { type: Number, required: true },
  name: { type: String, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  new_price: { type: Number, required: true },
  old_price: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  avilable: { type: Boolean, default: true },
});

// Home Route
app.get("/", (req, res) => {
  res.send("Express App is Running");
});

// Add Product API
app.post("/addproduct", async (req, res) => {
  try {
    const products = await Product.find({});
    const id = products.length > 0 ? products[products.length - 1].id + 1 : 1;

    const product = new Product({
      id,
      name: req.body.name,
      image: req.body.image,
      category: req.body.category,
      new_price: req.body.new_price,
      old_price: req.body.old_price,
    });

    await product.save();
    console.log("Product Saved:", product.name);

    res.json({
      success: true,
      name: req.body.name,
    });
  } catch (err) {
    console.error("Error saving product:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Remove Product API
app.post("/removeproduct", async (req, res) => {
  try {
    await Product.findOneAndDelete({ id: req.body.id });
    console.log("Product Removed:", req.body.id);

    res.json({
      success: true,
      name: req.body.id,
    });
  } catch (err) {
    console.error("Error removing product:", err);
    res.status(500).json({ success: false });
  }
});

// Get All Products API
app.get("/allproducts", async (req, res) => {
  try {
    const products = await Product.find({});
    console.log("All Products Fetched");
    res.send(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ success: false });
  }
});

// Shema Creating for user modal
const Users = mongoose.model('User',{
    name:{
        type:String,
    },
    email:{
        type:String,
        unique:true,
    },
    password:{
        type:String,
    },
    cartDate:{
        type:Object,
    },
    date:{
        type:String,
        default:Date.now,
    }
})

// Creating Endpoint for registering the user
app.post('/signup',async (req,res)=>{
    let check = await Users.findOne({email:req.body.email});
    if (check) {
        return res.status(400).json({success:false,errors:"existing user found with same email address"})
    }
    let cart = {};
    for (let i = 0; i < 300; i++) {
        cart[i]=0;
        
    }
    const user = new Users({
        name:req.body.username,
        email:req.body.email,
        password:req.body.password,
        cartDate:cart,
    })
    await user.save();
    const data = {
        user:{
            id:user.id
        }
    }
    const token = jwt.sign(data,'secret_ecom')
    res.json({success:true,token})
})

// Create endpoint for user loging
app.post('/login', async(req,res)=>{
    let user = await Users.findOne({email:req.body.email});
    if (user) {
        const passCompare = req.body.password === user.password;
        if (passCompare) {
            const data = {
                user:{
                    id:user.id
                }
            }
            const token = jwt.sign(data,'secret_ecom');
            res.json({success:true,token});
        }
        else{
            res.json({success:false,errors:"Wrong Password"})
        }
    }
    else{
        res.json({success:false,errors:"Wrong Email Id"})
    }
})

// Creating endpoint for newcollection data
app.get('/newcollection',async(req,res)=>{
    let products= await Product.find({});
    let newcollection = products.slice(1).slice(-8);
    console.log("NewCollection Fetched");
    res.send(newcollection);
}) 

// Creating endpoint for popular in women
app.get('/popularinwomen', async (req, res) => {
  try {
    const products = await Product.find({ category: "women" });
    const popularInWomen = products.slice(-4);
    console.log("Popular in Women Fetched");
    res.send(popularInWomen);
  } catch (error) {
    console.error("Error fetching popular in women:", error);
    res.status(500).send({ error: "Internal Server Error" });
  }
});


// Start Server
app.listen(port, () => {
  console.log(`Server Running on http://localhost:${port}`);
});
