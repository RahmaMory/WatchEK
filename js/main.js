const swiper = new Swiper(".mySwiper", {
  loop: true,
  slidesPerView: 1, 
  spaceBetween: 20,
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
  autoplay: {
    delay: 5000,  
    disableOnInteraction: false 
  },
});

// Function to generate a random number

function updateClients(){
    let randomNum= Math.floor(Math.random() * (10 -2 +1)) + 2;
    document.getElementById("numWatching").innerText = randomNum;
}
setInterval(updateClients, 3000);

updateClients();


// Countdown Timer

const originalDuration = 24 * 60 * 1000; 
const maxPause = 10 * 60 * 1000; 

let lastLeaveTime = localStorage.getItem("leaveTime");
let timeLeft = localStorage.getItem("timeLeft");

if (lastLeaveTime && timeLeft) {
    const now = Date.now();
    const timeOutside = now - Number(lastLeaveTime);

    if (timeOutside < maxPause) {

        timeLeft = Number(timeLeft) - timeOutside;
    } else {

        timeLeft = originalDuration;
    }
} else {
    timeLeft = originalDuration;
}

window.addEventListener("beforeunload", () => {
    localStorage.setItem("leaveTime", Date.now());
    localStorage.setItem("timeLeft", timeLeft);
});

const countdown = setInterval(() => {
    if (timeLeft <= 0) {
        clearInterval(countdown);
        document.getElementById("countdown").innerText = "Offer expired!";
        return;
    }

    timeLeft -= 1000;

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
    const seconds = Math.floor((timeLeft / 1000) % 60);

    document.getElementById("countdown").innerText =
        `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;

}, 1000);


/////submit form

const watchPrices = {
  silver: 450,
  navy: 500,
  gold: 650
};

function calculateTotal() {
  const type = document.getElementById("watchType").value;
  const quantity = document.getElementById("quantity").value;

  if (type && quantity > 0) {
    const price = watchPrices[type];
    const total = price * quantity;
    document.getElementById("total").value = total;
  }
}

document.getElementById("watchType").addEventListener("change", calculateTotal);
document.getElementById("quantity").addEventListener("keyup", calculateTotal);
document.getElementById("quantity").addEventListener("change", calculateTotal);


document.getElementById("orderForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const country = document.getElementById("country").value;
    const details = document.getElementById("details").value;
    const watchType = document.getElementById("watchType").value;
    const quantity = document.getElementById("quantity").value;
    const total = document.getElementById("total").value;

    const number = "201110245333"; 

    const message =
`New Order:
Name: ${name}
Phone: ${phone}
Country: ${country}
Address: ${details}
Watch Type: ${watchType}
Quantity: ${quantity}
Total Price: ${total} EGP
`;

    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

      document.getElementById("orderForm").reset();
    document.getElementById("total").value = "";
});
