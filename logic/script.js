async function loadKamera() {

  const response =
    await fetch("../data/daftarRentalKamera.json");

  const data = await response.json();

  const kameraList = data.kamera;

  const listKamera =
    document.getElementById("listKamera");

  if (listKamera) {

    kameraList.forEach((kamera) => {

      listKamera.innerHTML += `

        <div class="feature-card">

          <div class="text-5xl mb-4">
            ${kamera.emoji}
          </div>

          <h2 class="text-xl font-bold mb-2">
            ${kamera.nama}
          </h2>

          <p class="text-gray-400 mb-2">
            ${kamera.tipe}
          </p>

          <p class="text-amber-400 font-bold mb-2">
            Rp ${kamera.harga.toLocaleString("id-ID")}
          </p>

          <p class="text-green-400 mb-4">
            ${kamera.status}
          </p>

          <a
            href="booking.html"
            class="btn-primary inline-block"
          >
            Booking
          </a>

        </div>

      `;
    });
  }
}

loadKamera();

const durasi =
  document.getElementById("durasi");

const kamera =
  document.getElementById("kamera");

const hargaBox =
  document.getElementById("hargaBox");

function hitungHarga() {

  if (!durasi || !kamera || !hargaBox)
    return;

  const total =
    (parseInt(durasi.value) || 0)
    *
    (parseInt(kamera.value) || 0);

  hargaBox.innerHTML =
    total > 0
      ? `Total: Rp ${total.toLocaleString("id-ID")}`
      : "";
}

durasi?.addEventListener(
  "input",
  hitungHarga
);

kamera?.addEventListener(
  "change",
  hitungHarga
);

function booking() {

  const nama =
    document.getElementById("nama");

  const tanggal =
    document.getElementById("tanggal");

  if (
    nama.value === "" ||
    tanggal.value === "" ||
    durasi.value === ""
  ) {

    alert("Lengkapi form!");
    return;
  }

  document
    .getElementById("success")
    .classList.remove("hidden");

  nama.value = "";
  tanggal.value = "";
  durasi.value = "";

  hargaBox.innerHTML = "";
}

window.booking = booking;