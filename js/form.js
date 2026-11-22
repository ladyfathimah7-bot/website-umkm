const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
// P12 Buat DOM selection dan helper error
const formFeedback = document.querySelector("#form-feedback");
const fields = ["nama", "email", "telepon", "paket", "pesan", "setuju"].map((id) => document.querySelector(`#${id}`));
const topikInputs = document.querySelectorAll('input[name="topik"]');

// P12 Buat DOM selection dan helper error, Tambahkan helper pesan error.
function getFieldError(field) {
  const validity = field.validity;
  if (validity.valueMissing) return "Bagian ini wajib diisi.";
  if (validity.typeMismatch) return "Format data belum sesuai.";
  if (validity.tooShort) return `Isi minimal ${field.minLength} karakter.`;
  if (validity.patternMismatch) return "Format belum sesuai contoh yang diminta.";

  return "";
}

// P12 Terapkan Constraint Validation API dan focus management, Tambahkan function validasi field.
function tampilkanError(field, pesan) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");

  if (error) {
    error.textContent = pesan;
  }
}

function validasiField(field) {
  field.setCustomValidity("");
  const pesan = getFieldError(field);
  tampilkanError(field, pesan);
  return pesan === "";
}

// Terapkan Constraint Validation API dan focus management, Pada submit, tahan form jika tidak valid.
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const semuaValid = fields.every((field) => validasiField(field));
  const topikValid = Array.from(topikInputs).some((input) => input.checked);

  // tugas mandiri: pesan error untuk radio topik
  document.querySelector("#topik-error").textContent = topikValid ? "" : "Pilih salah satu topik.";

  if (!semuaValid || !topikValid || !form.checkValidity()) {
    formFeedback.textContent = "Periksa kembali bagian yang ditandai.";
    formFeedback.classList.remove("success");
    form.reportValidity();
    form.querySelector(":invalid")?.focus();
    return;
  }

  // P12 Tampilkan preview hanya saat data valid
  tampilkanPreview();
  simpanPreferensi();
});

// P12 Tampilkan preview hanya saat data valid
function tampilkanPreview() {
  const data = new FormData(form);
  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `Telepon: ${data.get("telepon")}`,
    `Paket: ${data.get("paket")}`,
    `Topik: ${data.get("topik")}`,
    `Pesan: ${data.get("pesan")}`,
    `Waktu Kontak: ${data.get("waktuKontak") || "-"}`, // tugas mandiri: field dari projek
  ].join("\n");

  formFeedback.textContent = "Form valid. Preview berhasil dibuat.";
  formFeedback.classList.add("success");
}

// P12 Tambahkan localStorage dan JSON serialization
const STORAGE_KEY = "soto-tauto-lani-preferensi-kontak";
// P12 Langkah 7 (penyesuaian projek): status di panel preferensi
const statusPreferensi = document.querySelector("#status-preferensi");
const tombolHapus = document.querySelector("#hapus-preferensi");

function simpanPreferensi() {
  const data = new FormData(form);
  const preferensi = {
    paket: data.get("paket"),
    topik: data.get("topik"),
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferensi));
  // P12 Langkah 7 (penyesuaian projek): status panel preferensi
  statusPreferensi.textContent = "Preferensi tersimpan di localStorage.";
}

function muatPreferensi() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);
    if (!tersimpan) return;

    const preferensi = JSON.parse(tersimpan);
    // P12 Langkah 7 (penyesuaian projek): status di panel preferensi
    statusPreferensi.textContent = "Preferensi dimuat dari localStorage.";
    document.querySelector("#paket").value = preferensi.paket ?? "";
    const topik = document.querySelector(`input[name="topik"][value="${preferensi.topik}"]`);
    if (topik) topik.checked = true;
  } catch (error) {
    console.warn("Preferensi tidak valid.", error);
    localStorage.removeItem(STORAGE_KEY);
  }
}

// P12 Langkah 7 (penyesuaian projek): Hapus preferensi
function hapusPreferensi() {
    localStorage.removeItem(STORAGE_KEY);
    statusPreferensi.textContent = "Preferensi dihapus.";
}

tombolHapus.addEventListener("click", hapusPreferensi);

// Memuat preferensi saat halaman dibuka
muatPreferensi();