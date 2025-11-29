let menu=document.querySelector('#menu-btn');
let navbar=document.querySelector('.header .navbar');
menu.onclick=()=>{
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
}

window.onscroll=()=>{
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
}



var swiper = new Swiper(".home-slider", {
    loop:true,
    grabCursor:true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
  });



/*
  const destinations = [
    "Paris - Romantic Getaway",
    "Goa - Beach Holiday",
    "Leh Ladakh - Road Trip",
    "Maldives - Luxury Resort",
    "Rajasthan - Heritage Tour",
    "Kerala - Backwater Cruise",
    "Andaman - Scuba Diving",
    "Bali - Island Escape",
    "Dubai - Desert Safari",
    "Manali - Snow Adventure"
  ];

  const searchInput = document.getElementById("searchInput");
  const searchIcon = document.getElementById("searchIcon");

  searchIcon.addEventListener("click", () => {
    console.log("Search icon clicked");
    searchInput.classList.add("active"); // make input visible
    searchIcon.classList.add("hidden");  // hide the icon
    searchInput.focus();   

  });
  /*
  const searchInput = document.getElementById("searchInput");
  const autocompleteList = document.getElementById("autocomplete-list");
  const searchIcon = document.getElementById("searchIcon");

  // Reveal input and hide icon
  searchIcon.addEventListener("click", () => {
    searchInput.classList.add("active");
    searchIcon.classList.add("hidden");
    searchInput.focus();
  });
*/
/*
  // Autocomplete
  searchInput.addEventListener("input", function () {
    const inputVal = this.value.toLowerCase();
    autocompleteList.innerHTML = "";

    if (!inputVal) return;

    destinations.forEach(dest => {
      if (dest.toLowerCase().includes(inputVal)) {
        const item = document.createElement("div");
        item.textContent = dest;
        item.addEventListener("click", () => {
          searchInput.value = dest;
          autocompleteList.innerHTML = "";
        });
        autocompleteList.appendChild(item);
      }
    });
  });

  // Close suggestions if clicked outside
  document.addEventListener("click", function (e) {
    if (e.target !== searchInput && e.target !== searchIcon) {
      autocompleteList.innerHTML = "";
    }
  });

*/


  const destinations = [
    "Paris - Romantic Getaway",
    "Goa - Beach Holiday",
    "Leh Ladakh - Road Trip",
    "Maldives - Luxury Resort",
    "Rajasthan - Heritage Tour",
    "Kerala - Backwater Cruise",
    "Andaman - Scuba Diving",
    "Bali - Island Escape",
    "Dubai - Desert Safari",
    "Manali - Snow Adventure"
  ];

  const searchInput = document.getElementById("searchInput");
  const autocompleteList = document.getElementById("autocomplete-list");
  const searchIcon = document.getElementById("searchIcon");

  // Reveal input and hide icon
  searchIcon.addEventListener("click", () => {
    searchInput.classList.add("active");
    searchIcon.classList.add("hidden");
    searchInput.focus();
  });

  // Autocomplete
  searchInput.addEventListener("input", function () {
    const inputVal = this.value.toLowerCase();
    autocompleteList.innerHTML = "";

    if (!inputVal) return;

    destinations.forEach(dest => {
      if (dest.toLowerCase().includes(inputVal)) {
        const item = document.createElement("div");
        item.textContent = dest;/*
        item.addEventListener("click", () => {
          searchInput.value = dest;
          autocompleteList.innerHTML = "";
        });
        */
        item.addEventListener("click", () => {
        searchInput.value = dest;
        autocompleteList.innerHTML = "";

        // ✅ Save the selected destination in localStorage
        localStorage.setItem("selectedDestination", dest);

        // ✅ Redirect to packages.html
        window.location.href = "package.html";
        });
        autocompleteList.appendChild(item);
      }
    });
  });

  // Close suggestions if clicked outside
  document.addEventListener("click", function (e) {
    if (e.target !== searchInput && e.target !== searchIcon) {
      autocompleteList.innerHTML = "";
    }
  });






/*
document.addEventListener("DOMContentLoaded", function () {
  new Swiper(".reviews-slider", {
    loop: true,
    grabCursor: true,
    spaceBetween: 20,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    breakpoints: {
      640: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });
});
*/




