import React, { useState } from "react";

const styles = {
  
  page:{
    padding:"30px",
    fontFamily:"Arial",
    background:"#ffd6e7",
    minHeight:"100vh",
    width:"125%"
    
  },

  header:{
    display:"flex",
    justifyContent:"space-between",
    alignItems:"center",
    marginBottom:"30px",
    fontSize:"20px",
    background:"#fff",
    padding:"15px 20px",
    borderRadius:"border-box",
    boxShadow:"0 3px 10px rgba(231,84,128,0.12)"
  },
  
  nav:{
    display:"flex",
    gap:"20px",
    marginBottom:"25px",
    flexWrap:"wrap",
    justifyContent:"space-Between"
  
  },
  
    /* MENU ITEMS WITH GAP */
  menu: {
    display: "flex",
    gap: "30px",          // ✅ THIS creates space between span items
    marginLeft: "20px"
  },

  item: {
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "500",
    color: "white"
  },
   /* RIGHT SIDE */
  right: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    fontSize: "18px",
    cursor: "pointer"
  },

  icon: {
    marginLeft: "10px"
  },
  navBtn:{
    padding:"10px 16px",
    border:"none",
    borderRadius:"8px",
    cursor:"pointer",
    fontweight:"bold"
  },


  grid:{
    display:"grid",
    gridTemplateColumns:"repeat(5,1fr)",
    gap:"25px",
    maxWidth:"125%",
    margin:"0 auto",
    maxwidth:"125%"
  },

  card:{
    background:"#fff",
    padding:"22px",
    borderRadius:"16px",
    boxShadow:"0 6px 18px rgba(231,84,128,0.15)",
    textAlign:"center",
    position:"relative",
    transition:"0.35s",
    cursor:"pointer"
  },

  image:{
    width:"100%",
    height:"220px",
    objectFit:"cover",
    borderRadius:"12px"
  },

  name:{
    fontSize:"22px",
    margin:"15px 0 5px",
    color:"#b03060"
  },

  desc:{ color:"#666" },

  price:{
    fontSize:"22px",
    color:"#d66c8c",
    fontWeight:"bold",
    margin:"10px 0"
  },

  btnRow:{
    display:"flex",
    gap:"12px",
    justifyContent:"center"
  },

  cartBtn:{
    padding:"11px 16px",
    border:"none",
    background:"#f389a1",
    color:"#fff",
    borderRadius:"8px",
    fontWeight:"bold",
    cursor:"pointer"
  },

  viewBtn:{
    padding:"11px 16px",
    border:"none",
    background:"#ffc0cb",
    borderRadius:"8px",
    cursor:"pointer",
    fontWeight:"bold"
  },

  wish:{
    position:"absolute",
    top:"14px",
    right:"14px",
    fontSize:"22px",
    cursor:"pointer"
  },

  overlay:{
    position:"fixed",
    inset:0,
    background:"rgba(231,84,128,0.35)",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
  },

  modal:{
    background:"#fff",
    padding:"30px",
    borderRadius:"14px",
    width:"350px",
    textAlign:"center",
    boxShadow:"0 10px 30px rgba(231,84,128,0.25)"
  },

  modalImg:{
    width:"100%",
    height:"220px",
    objectFit:"cover",
    borderRadius:"10px",
    marginBottom:"10px"
  },

  close:{
    marginTop:"12px",
    padding:"8px 12px",
    border:"none",
    background:"#ffe4ec",
    cursor:"pointer",
    borderRadius:"6px"
  }
};

function Products() { 
    const products = [
        { id: 1, name: "Matte Lipstick", category: "Beauty", price: 499, image: "https://tse1.mm.bing.net/th/id/OIP.yVDyTvm2IFpxIwaPOZzD_wHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Long lasting matte lipstick" },
        { id: 2, name: "Liquid Foundation", category: "Beauty", price: 799, image: "https://img.freepik.com/premium-photo/luxurious-liquid-foundation-splash_462685-42717.jpg", description: "Full coverage foundation" },
        { id: 3, name: "Face Primer", category: "Beauty", price: 599, image: "https://tse1.mm.bing.net/th/id/OIP.7puugUzBHe4CHMWdQZbBnwHaDt?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Smooth base primer" },
        { id: 4, name: "Compact Powder",category: "Beauty", price: 399, image: "https://media6.ppl-media.com/tr:h-750,w-750,c-at_max,dpr-2/static/img/product/374705/lakme-ultimate-glam-compact-skin-lightening-compact-powder-with-vitamin-b3-ivory-8g_1_display_1709895581_a4204343.jpg", description: "Oil control compact" },
        { id: 5, name: "Waterproof Mascara",category: "Beauty", price: 549, image: "https://cdn2.stylecraze.com/wp-content/uploads/2021/06/7-Best-Waterproof-Mascaras-For-Swimming--2021-Update-1.jpg.webp", description: "Smudge proof mascara" },
        { id: 6, name: "Eyeliner Pen",category: "Beauty", price: 299, image: "https://m.media-amazon.com/images/I/61v5Hva0b+L.jpg", description: "Deep black liner pen" },
        { id: 7, name: "Eyeshadow Palette",category: "Beauty", price: 999, image: "https://img.freepik.com/premium-photo/eye-shadow-palette_926887-3175.jpg", description: "12 color eye palette" },
        { id: 8, name: "Blush Powder",category: "Beauty", price: 449, image: "https://tse1.explicit.bing.net/th/id/OIP.fkvEdP_maMPBtd0z1WGwgwHaE7?w=626&h=417&rs=1&pid=ImgDetMain&o=7&rm=3", description: "Soft glow blush" },
        { id: 9, name: "Highlighter",category: "Beauty", price: 599, image: "https://img.freepik.com/premium-psd/highlighter-face-transparent-background_1232760-6769.jpg", description: "Shimmer highlight powder" },
        { id: 10, name: "shoes",category: "Fashion", price: 699, image: "https://tse3.mm.bing.net/th/id/OIP.iJUGHjcNXeTRjBigqHoZ4AHaF7?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Long hold setting spray" },
        { id: 11, name: "slippers",category: "Fashion", price: 549, image: "https://www.jiomart.com/images/product/500x630/rvtygbgwby/sa-international-women-flat-sandals-grey-and-black-size-5-pack-of-2-product-images-rvtygbgwby-0-202301231319.jpg", description: "Light coverage BB cream" }, { id: 12, name: "watches", price: 599, image:"https://images.pexels.com/photos/13009437/pexels-photo-13009437.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", description: "Color correcting cream" },
        { id: 13, name: "dresses",category: "Fashion", price: 349, image: "https://cdn.pixabay.com/photo/2022/12/04/07/03/woman-7633843_1280.jpg", description: "Shiny lip gloss" }, { id: 14, name: "toys", price: 199, image: "https://tse2.mm.bing.net/th/id/OIP.L_QHeEAp79BGLSZ9YOkmngHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Moisturizing lip balm" },
        { id: 15, name: "jewels",category: "Fashion", price: 499, image: "https://tse1.mm.bing.net/th/id/OIP.ux3KE5C5mDtR-yi_Eya6XAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Gentle makeup remover" },
        { id: 16, name: "stationary",category: "Groceries", price: 299, image: "https://tse4.mm.bing.net/th/id/OIP.bFAh8UcgRumTihk-5x8I7AHaDg?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Refreshing daily face wash" },
        { id: 17, name: "gadgets",category: "Electronics", price: 699, image: "https://wallpapercave.com/wp/wp7338666.jpg", description: "Hydrating face cream" },
        { id: 18, name: "home decor",category:"Groceries", price: 799 , image: "https://i.pinimg.com/originals/d7/cf/96/d7cf96ad1b892727d02ae1d9d2ab6507.jpg", description: "High protection sunscreen" },
  {
    id: 19,
    name: "Apple iPhone 15",
    price: 79999,
    category: "Electronics",
    image: "https://images.pexels.com/photos/3934704/pexels-photo-3934704.jpeg",
    description: "Version 15",
  },
  {
    id: 20,
    name: "Samsung Galaxy S24",
    price: 74999,
    category: "Electronics",
    image: "https://images.pexels.com/photos/30466731/pexels-photo-30466731.jpeg",
    description: "New Version",
  },
  {
    id: 21,
    name: "Sony Headphones",
    price: 9999,
    category: "Electronics",
    image: "https://images.pexels.com/photos/14541034/pexels-photo-14541034.jpeg",
    description: "Ultra Sounds",
  },
];

     const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [popup, setPopup] = useState(null);
  const [category, setCategory] = useState("All");
  const addToCart = () => setCartCount(cartCount + 1);

  const toggleWishlist = (product) => {
    if (wishlist.find(w => w.id === product.id)) {
      setWishlist(wishlist.filter(w => w.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  /* ✅ UNIQUE CATEGORY LIST */
  const categories = ["All", ...new Set(products.map(p => p.category))];


  return (
    
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2>🛍 Pink Store</h2>
        <div>Cart: <b>{cartCount}</b></div>
      </div>
           {/* ✅ CATEGORY BAR */}
      <div style={styles.nav}>
        {categories.map(c => (
          <button
            key={c}
            onClick={()=>setCategory(c)}
            style={{
              ...styles.navBtn,
              background: category===c ? "#ff6f91" : "#ffe4ec"
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div style={styles.navbar}>


</div>
 


 
      {/* GRID */}
      <div style={styles.grid}>
        {products.map(p => (
          <div key={p.id} style={styles.card}>

            <div style={styles.wish} onClick={()=>toggleWishlist(p)}>
              {wishlist.find(w => w.id === p.id) ? "❤️" : "🤍"}
            </div>

            <img src={p.image} alt={p.name} style={styles.image}/>

            <h3 style={styles.name}>{p.name}</h3>
            <p style={styles.desc}>{p.description}</p>
            <p style={styles.price}>₹{p.price}</p>

            <div style={styles.btnRow}>
              <button style={styles.cartBtn} onClick={addToCart}>
                Add to Cart
              </button>
              <button style={styles.viewBtn} onClick={()=>setPopup(p)}>
                View
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* POPUP */}
      {popup && (
        <div style={styles.overlay} onClick={()=>setPopup(null)}>
          <div style={styles.modal} onClick={(e)=>e.stopPropagation()}>

            <img src={popup.image} style={styles.modalImg}/>
            <h2>{popup.name}</h2>
            <p>{popup.description}</p>
            <h3 style={{color:"#e75480"}}>₹{popup.price}</h3>

            <button style={styles.cartBtn} onClick={addToCart}>
              Add to Cart
            </button>

            <button style={styles.close} onClick={()=>setPopup(null)}>
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}


export default Products;

