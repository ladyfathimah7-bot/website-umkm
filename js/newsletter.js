// P12 Tugas Mandiri butir 4: newsletter ringan dengan localStorage
const formNewsletter = document.querySelector("#form-newsletter");
const emailNewsletter = document.querySelector("#email-newsletter");
const newsletterError = document.querySelector("#newsletter-error");
const newsletterStatus = document.querySelector("#newsletter-status");
const NEWSLETTER_KEY = "soto-tauto-lani-newsletter";

// Tugas Mandiri butir 5: simpan dengan JSON.stringify
function simpanNewsletter(email) {
    const data = {
        email: email,
        updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(data));
}

// Tugas Mandiri butir 6: baca dengan JSON.parse dan try...catch
function muatNewsletter() {
    try {
        const tersimpan = localStorage.getItem(NEWSLETTER_KEY);
        if (!tersimpan) return;

        const data = JSON.parse(tersimpan);
        emailNewsletter.value = data.email ?? "";
        newsletterStatus.textContent = `Email terakhir tersimpan: ${data.email}`;
        newsletterStatus.classList.add("success");
    } catch (error) {
        console.warn("Data newsletter tidak valid.", error);
        localStorage.removeItem(NEWSLETTER_KEY);
    }
}

// Tugas Mandiri butir 4: validasi email newsletter
function validasiNewsletter() {
    emailNewsletter.setCustomValidity("");
    let pesan = "";

    // revisi (masukan Bapak): pesan error spesifik
    if (emailNewsletter.validity.valueMissing) pesan = "Email wajib diisi.";
    else if (emailNewsletter.validity.typeMismatch) pesan = "Format email belum benar, contoh: nama@email.com.";

    emailNewsletter.setCustomValidity(pesan);
    emailNewsletter.setAttribute("aria-invalid", pesan ? "true" : "false");
    newsletterError.textContent = pesan;
    return pesan === "";
}

// revisi (masukan Bapak): validasi saat fokus pindah (blur)
emailNewsletter.addEventListener("blur", validasiNewsletter);

formNewsletter.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validasiNewsletter()) {
        newsletterStatus.textContent = "";
        emailNewsletter.focus();
        return;
    }

    simpanNewsletter(emailNewsletter.value);
    newsletterStatus.textContent = "Terima kasih, email newsletter tersimpan.";
    newsletterStatus.classList.add("success");
});

muatNewsletter();