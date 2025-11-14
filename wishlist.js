 document.addEventListener("DOMContentLoaded", () => {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const container = document.getElementById("wishlist-container");

  if (wishlist.length === 0) {
    container.innerHTML = "<p>Your wishlist is empty.</p>";
    return;
  }

  wishlist.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "wishlist-item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" width="150">
      <h3>${item.name}</h3>
      <button onclick="removeFromWishlist(${index})">Remove</button>
    `;
    container.appendChild(div);
  });
});

function removeFromWishlist(index) {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  wishlist.splice(index, 1);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  location.reload(); // Refresh to show updated list
}
