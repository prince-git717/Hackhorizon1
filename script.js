const tl = gsap.timeline();

tl.from(".avatar-ring", {
  scale: 0,
  duration: 0.3,
  ease: "back.out(1.7)"
})
.from(".header-label", {
  y: -15,
  opacity: 0,
  duration: 0.2
})
.from(".header-name", {
  y: -15,
  opacity: 0,
  duration: 0.2
})
.from(".header-badge", {
  scale: 0,
  duration: 0.15
})
.from(".header-id", {
  x: 30,
  opacity: 0,
  duration: 0.2
}, "-=0.1");

tl.from(".ns-left", {
  x: -30,
  opacity: 0,
  duration: 0.2
})
.from(".ns-right", {
  x: 30,
  opacity: 0,
  duration: 0.2
}, "-=0.15");

tl.from(".card-left", {
  x: -60,
  opacity: 0,
  duration: 0.3
})
.from(".card-head-blue", {
  y: -10,
  opacity: 0,
  duration: 0.2
})
.from(".info-row", {
  opacity: 0,
  y: 10,
  stagger: 0.05,
  duration: 0.2
})
.from(".address-row", {
  opacity: 0,
  y: 10,
  duration: 0.2
});

tl.from(".card-right", {
  x: 60,
  opacity: 0,
  duration: 0.3
}, "-=0.2")
.from(".card-head-red", {
  y: -10,
  opacity: 0,
  duration: 0.2
})
.from(".map-area", {
  scale: 0.9,
  opacity: 0,
  duration: 0.2
})
.from(".track-btn", {
  scale: 0,
  stagger: 0.08,
  duration: 0.2,
  ease: "back.out(1.7)"
})
.from(".status-strip", {
  y: 10,
  opacity: 0,
  duration: 0.2
});

gsap.to(".pulse-dot", {
  scale: 1.5,
  opacity: 0,
  repeat: -1,
  duration: 1,
  ease: "power1.out"
});

document.querySelectorAll(".track-btn").forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    gsap.to(btn, { scale: 1.1, duration: 0.15 });
  });
  btn.addEventListener("mouseleave", () => {
    gsap.to(btn, { scale: 1, duration: 0.15 });
  });
});

// js ka code
const params = new URLSearchParams(window.location.search);
const userId = params.get("id");

if (!userId) {
  alert("ID (phone number) missing ");
  throw new Error("No ID");
}

function renderData(data) {
  document.getElementById("fullName").innerText = data.fullName;
  document.getElementById("victimName").innerText = data.fullName;
  document.getElementById("doctor").innerText = "Dr. Mrinal Sharma";
  document.getElementById("gender").innerText = data.gender;
  document.getElementById("age").innerText = data.age + " years";
  document.getElementById("parent").innerText = data.relativeName;
  document.getElementById("phone").innerText = data.phone;
  document.getElementById("address").innerText = data.address;
  document.getElementById("userId").innerText = "ID #" + data.phone;
  document.getElementById("avatar").innerText =
    data.fullName.split(" ").map(n => n[0]).join("");

  const lat = data.lat || 22.8429292;
  const lng = data.lng || 86.1025814;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  document.getElementById("gpsBtn").onclick = () => window.open(mapUrl);
  document.getElementById("cellBtn").onclick = () => window.open(mapUrl);
}

async function fetchUser() {
  try {
    const url = `https://magnor-6d149-default-rtdb.firebaseio.com/users/${userId}.json`;
    console.log("Fetching:", url);
    const res = await fetch(url);
    if (!res.ok) throw new Error("Network error");
    const data = await res.json();
    if (!data) {
      alert("User not found ");
      return;
    }
    console.log("User Data:", data);
    renderData(data);
  } catch (err) {
    console.error("Error:", err);
    alert("Fetch failed ");
  }
}

fetchUser();