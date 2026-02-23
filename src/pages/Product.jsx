import React from "react";

function CosmeticProducts() {
  const products = [
    { id: 1, name: "Matte Lipstick", price: 499, image: "https://tse1.mm.bing.net/th/id/OIP.yVDyTvm2IFpxIwaPOZzD_wHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Long lasting matte lipstick" },
    { id: 2, name: "Liquid Foundation", price: 799, image: "https://img.freepik.com/premium-photo/luxurious-liquid-foundation-splash_462685-42717.jpg", description: "Full coverage foundation" },
    { id: 3, name: "Face Primer", price: 599, image: "https://tse1.mm.bing.net/th/id/OIP.7puugUzBHe4CHMWdQZbBnwHaDt?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Smooth base primer" },
    { id: 4, name: "Compact Powder", price: 399, image: "https://media6.ppl-media.com/tr:h-750,w-750,c-at_max,dpr-2/static/img/product/374705/lakme-ultimate-glam-compact-skin-lightening-compact-powder-with-vitamin-b3-ivory-8g_1_display_1709895581_a4204343.jpg", description: "Oil control compact" },
    { id: 5, name: "Waterproof Mascara", price: 549, image: "https://cdn2.stylecraze.com/wp-content/uploads/2021/06/7-Best-Waterproof-Mascaras-For-Swimming--2021-Update-1.jpg.webp", description: "Smudge proof mascara" },
    { id: 6, name: "Eyeliner Pen", price: 299, image: "https://m.media-amazon.com/images/I/61v5Hva0b+L.jpg", description: "Deep black liner pen" },
    { id: 7, name: "Eyeshadow Palette", price: 999, image: "https://img.freepik.com/premium-photo/eye-shadow-palette_926887-3175.jpg", description: "12 color eye palette" },
    { id: 8, name: "Blush Powder", price: 449, image: "https://tse1.explicit.bing.net/th/id/OIP.fkvEdP_maMPBtd0z1WGwgwHaE7?w=626&h=417&rs=1&pid=ImgDetMain&o=7&rm=3", description: "Soft glow blush" },
    { id: 9, name: "Highlighter", price: 599, image: "https://img.freepik.com/premium-psd/highlighter-face-transparent-background_1232760-6769.jpg", description: "Shimmer highlight powder" },
    { id: 10, name: "shoes", price: 699, image: "https://tse3.mm.bing.net/th/id/OIP.iJUGHjcNXeTRjBigqHoZ4AHaF7?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Long hold setting spray" },
    { id: 11, name: "slippers", price: 549, image: "https://www.jiomart.com/images/product/500x630/rvtygbgwby/sa-international-women-flat-sandals-grey-and-black-size-5-pack-of-2-product-images-rvtygbgwby-0-202301231319.jpg", description: "Light coverage BB cream" },
    { id: 12, name: "watches", price: 599, image: "https://images.pexels.com/photos/13009437/pexels-photo-13009437.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", description: "Color correcting cream" },
    { id: 13, name: "dresses", price: 349, image: "https://cdn.pixabay.com/photo/2022/12/04/07/03/woman-7633843_1280.jpg", description: "Shiny lip gloss" }, { id: 14, name: "toys", price: 199, image: "https://tse2.mm.bing.net/th/id/OIP.L_QHeEAp79BGLSZ9YOkmngHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Moisturizing lip balm" },
    { id: 15, name: "jewels", price: 499, image: "https://tse1.mm.bing.net/th/id/OIP.ux3KE5C5mDtR-yi_Eya6XAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Gentle makeup remover" },
    { id: 16, name: "stationary", price: 299, image: "https://tse4.mm.bing.net/th/id/OIP.bFAh8UcgRumTihk-5x8I7AHaDg?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Refreshing daily face wash" },
    { id: 17, name: "gadgets", price: 699, image: "https://wallpapercave.com/wp/wp7338666.jpg", description: "Hydrating face cream" },
    { id: 18, name: "home decor", price: 799, image: "https://i.pinimg.com/originals/d7/cf/96/d7cf96ad1b892727d02ae1d9d2ab6507.jpg", description: "High protection sunscreen" },
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Cosmetic Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              textAlign: "center",
              borderRadius: "8px",
              background: "#fff",
              width: "220px",
              height: "320px",      // ✅ fixed box height
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "140px",   // ✅ fixed image height
                objectFit: "cover",
                borderRadius: "6px"
              }}
            />

            <h3 style={{ fontSize: "16px", margin: "10px 0 5px" }}>
              {product.name}
            </h3>

            <p style={{ fontSize: "13px", color: "#555" }}>
              {product.description}
            </p>

            <p><b>₹{product.price}</b></p>

            <button style={{ padding: "8px", cursor: "pointer" }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CosmeticProducts;