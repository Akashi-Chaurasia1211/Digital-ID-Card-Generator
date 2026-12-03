const form = document.getElementById("idForm");

const nameInput = document.getElementById("name");
const collegeInput = document.getElementById("college");
const rollInput = document.getElementById("roll");
const courseInput = document.getElementById("course");
const yearInput = document.getElementById("year");
const emailInput = document.getElementById("email");
const photoInput = document.getElementById("photo");

const cardName = document.getElementById("cardName");
const cardCollege = document.getElementById("cardCollege");
const cardRoll = document.getElementById("cardRoll");
const cardCourse = document.getElementById("cardCourse");
const cardYear = document.getElementById("cardYear");
const cardEmail = document.getElementById("cardEmail");
const cardPhoto = document.getElementById("cardPhoto");

let photoData = "";

photoInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        photoData = event.target.result;
        cardPhoto.src = photoData;
    };

    reader.readAsDataURL(file);
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!photoData) {
        alert("Please upload your photo first!");
        return;
    }

    cardName.textContent = nameInput.value.trim();
    cardCollege.textContent = collegeInput.value.trim();
    cardRoll.textContent = rollInput.value.trim();
    cardCourse.textContent = courseInput.value.trim();
    cardYear.textContent = yearInput.value.trim();
    cardEmail.textContent = emailInput.value.trim();

    const qrContainer = document.getElementById("qrcode");

    qrContainer.innerHTML = "";

    const studentDetails = {
        name: nameInput.value.trim(),
        college: collegeInput.value.trim(),
        rollNumber: rollInput.value.trim(),
        course: courseInput.value.trim(),
        year: yearInput.value.trim(),
        email: emailInput.value.trim()
    };

    if (typeof QRCode !== "undefined") {
        new QRCode(qrContainer, {
            text: JSON.stringify(studentDetails),
            width: 90,
            height: 90,
            correctLevel: QRCode.CorrectLevel.H
        });
    } else {
        alert("QR Code library could not load. Please check your internet connection.");
    }

    alert("Your Student ID Card has been generated successfully!");
});

document.getElementById("downloadBtn").addEventListener("click", function () {
    const card = document.getElementById("idCard");

    if (!cardName.textContent || cardName.textContent === "Student Name") {
        alert("Please generate your ID card first!");
        return;
    }

    if (typeof html2canvas === "undefined") {
        alert("Download library could not load. Please check your internet connection.");
        return;
    }

    html2canvas(card, {
        scale: 3,
        backgroundColor: "#ffffff",
        useCORS: true
    }).then(function (canvas) {

        const link = document.createElement("a");

        link.download = "Student-ID-Card.png";
        link.href = canvas.toDataURL("image/png");

        link.click();

    }).catch(function () {
        alert("Download failed. Please try again.");
    });
});

document.getElementById("resetBtn").addEventListener("click", function () {

    form.reset();

    photoData = "";

    cardName.textContent = "Student Name";
    cardCollege.textContent = "COLLEGE NAME";
    cardRoll.textContent = "---";
    cardCourse.textContent = "---";
    cardYear.textContent = "---";
    cardEmail.textContent = "---";

    cardPhoto.removeAttribute("src");

    document.getElementById("qrcode").innerHTML = "";

    alert("Form has been reset!");
});

console.log("Digital ID Card Generator is Ready!");
function updateLivePreview() {
    cardName.textContent = nameInput.value.trim() || "Student Name";
    cardCollege.textContent = collegeInput.value.trim() || "COLLEGE NAME";
    cardRoll.textContent = rollInput.value.trim() || "---";
    cardCourse.textContent = courseInput.value.trim() || "---";
    cardYear.textContent = yearInput.value.trim() || "---";
    cardEmail.textContent = emailInput.value.trim() || "---";
}

nameInput.addEventListener("input", updateLivePreview);
collegeInput.addEventListener("input", updateLivePreview);
rollInput.addEventListener("input", updateLivePreview);
courseInput.addEventListener("input", updateLivePreview);
yearInput.addEventListener("input", updateLivePreview);
emailInput.addEventListener("input", updateLivePreview);
document.getElementById("mobile").addEventListener("input", function() {
    document.getElementById("cardMobile").innerText = this.value;
});

document.getElementById("dob").addEventListener("input", function() {
    document.getElementById("cardDob").innerText = this.value;
});

document.getElementById("bloodGroup").addEventListener("change", function() {
    document.getElementById("cardBlood").innerText = this.value;
});
document.getElementById("photo").addEventListener("change", function(event) {
    const file = event.target.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function(e) {
            document.getElementById("cardPhoto").src = e.target.result;
        };

        reader.readAsDataURL(file);
    }
});