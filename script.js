// ===============================
// STATS NUMBER COUNTER
// ===============================

function countUp(el, target) {

    let count = 0;

    const suffix = el.textContent.replace(/[0-9]/g, '');

    const increment = target / 60;


    const timer = setInterval(() => {

        count += increment;


        if (count >= target) {

            el.textContent = target + suffix;
            clearInterval(timer);

        } else {

            el.textContent = Math.floor(count) + suffix;

        }


    }, 20);

}



document.querySelectorAll('.counter').forEach(stat => {

    const target = Number(stat.dataset.target);


    if (!isNaN(target)) {

        countUp(stat, target);

    }

});

// ===============================
// DIGITAL SIGNATURE PAD
// ===============================

const canvas = document.getElementById("signature-pad");

if (canvas) {

    const ctx = canvas.getContext("2d");

    let drawing = false;
    let signatureConfirmed = false;

    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#000";

    function getPosition(e) {

        const rect = canvas.getBoundingClientRect();

        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };

    }

    canvas.addEventListener("mousedown", e => {

        drawing = true;

        const pos = getPosition(e);

        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);

    });

    canvas.addEventListener("mousemove", e => {

        if (!drawing) return;

        const pos = getPosition(e);

        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();

    });

    canvas.addEventListener("mouseup", () => {

        drawing = false;

    });

    canvas.addEventListener("mouseleave", () => {

        drawing = false;

    });


    // CLEAR BUTTON

    document
        .getElementById("clear-signature")
        .addEventListener("click", () => {

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            signatureConfirmed = false;

            document.getElementById("signature-data").value = "";

            document.getElementById("signature-date").textContent = "";

            localStorage.removeItem("signature");
            localStorage.removeItem("signatureDate");

        });


    // CONFIRM BUTTON

    document
        .getElementById("confirm-signature")
        .addEventListener("click", () => {

            const image = canvas.toDataURL();

            document.getElementById("signature-data").value = image;

            localStorage.setItem("signature", image);

            const today = new Date().toLocaleDateString("en-GB");

            localStorage.setItem("signatureDate", today);

            document.getElementById("signature-date").textContent =
                "Signed on: " + today;

            signatureConfirmed = true;

            alert("Signature confirmed.");

        });

}

// ===============================
// REGISTRATION FORM
// ===============================

const form = document.querySelector('form');

if (form) {

    form.addEventListener('submit', e => {

        e.preventDefault();

        if (!localStorage.getItem("signature")) {

    alert("Please confirm your signature before submitting.");

    return;

}

        const subjects = [];

        document.querySelectorAll('input[name="subject"]:checked')
        .forEach(cb => {
            subjects.push(cb.value);
        });


        const fields = [
            "fullname",
            "phone",
            "email",
            "grade",
            "address",
            "age",
            "parentname",
            "parentphone",
            "parentemail",
            "preferredtime"
        ];


        fields.forEach(field => {

            const input = document.querySelector(`[name="${field}"]`);

            if (input) {
                localStorage.setItem(field, input.value);
            }

        });


        localStorage.setItem(
            "subjects",
            subjects.join(", ")
        );


        const photoFile = document.getElementById("photoInput").files[0];


        if (photoFile) {

            const reader = new FileReader();

            reader.onload = () => {

                localStorage.setItem(
                    "photo",
                    reader.result
                );

                window.location.href = "confirmation.html";

            };

            reader.readAsDataURL(photoFile);

        } else {

            localStorage.setItem("photo", "");

            window.location.href = "confirmation.html";

        }

    });

}


// ===============================
// CONFIRMATION PAGE
// ===============================

const cName = document.getElementById("c-fullname");


if (cName) {


    const ids = [
        "fullname",
        "phone",
        "email",
        "grade",
        "address",
        "age",
        "parentname",
        "parentphone",
        "parentemail",
        "subjects",
        "preferredtime"
    ];


    ids.forEach(id => {

        const element = document.getElementById(
            "c-" + id
        );

        if (element) {

            element.textContent =
            localStorage.getItem(id);

        }

const sign = document.getElementById("c-signature");

if (sign) {

    sign.src = localStorage.getItem("signature");

    document.getElementById("c-sign-date").textContent =
        localStorage.getItem("signatureDate");

}

    });


    const photoData = localStorage.getItem("photo");
    const photo = document.getElementById("c-photo");


    if (photoData && photo) {

        photo.src = photoData;
        photo.style.display = "block";

    }


    const regId =
    "RA-" + Math.floor(
        1000000000 +
        Math.random() *
        9000000000
    );


    document.querySelector(".reg-id").textContent =
    "Registration ID: #" + regId;


    localStorage.setItem(
        "regId",
        regId
    );

}


// ===============================
// STUDENT ID CARD
// ===============================

const idPhoto = document.getElementById("id-photo");


if (idPhoto) {


const comboMap = {

    "Science Combo":
    [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology",
        "Additional Mathematics",
        "Psychology"
    ],

    "Commerce Combo":
    [
        "Mathematics",
        "Accounting",
        "Business Studies",
        "Economics/Enterprise"
    ],

    "Science + Commerce Combo":
    [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology",
        "Additional Mathematics",
        "Accounting",
        "Business Studies",
        "Economics/Enterprise"
    ],

    "Engineering Combo":
    [
        "Mathematics",
        "Physics",
        "Additional Mathematics",
        "Computer Science"
    ],

    "All":
    [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology",
        "Additional Mathematics",
        "Psychology",
        "Accounting",
        "Business Studies",
        "Economics/Enterprise",
        "Computer Science",
        "English Language"
    ]

};



idPhoto.src = localStorage.getItem("photo");


document.getElementById("id-name").textContent =
localStorage.getItem("fullname");


document.getElementById("id-id").textContent =
"ID: #" + localStorage.getItem("regId");



const subjects =
localStorage.getItem("subjects").split(", ");


const fullSubjects = new Set();



subjects.forEach(subject => {

    if(comboMap[subject]) {

        comboMap[subject].forEach(s =>
            fullSubjects.add(s)
        );

    } else {

        fullSubjects.add(subject);

    }

});



const list =
document.getElementById("id-subjects-list");


fullSubjects.forEach(subject => {

    const li = document.createElement("li");

    li.textContent = subject;

    list.appendChild(li);

});


}


// ===============================
// ID CARD FLIP
// ===============================

const flipper =
document.getElementById("idFlipper");


if(flipper) {

const idSign = document.getElementById("id-signature");

if (idSign) {

    idSign.src = localStorage.getItem("signature");

    document.getElementById("id-sign-date").textContent =
        localStorage.getItem("signatureDate");

}

flipper.addEventListener("click", () => {

    flipper.classList.toggle("flipped");

});



document.getElementById("id-back-phone").textContent =
localStorage.getItem("phone");


document.getElementById("id-back-email").textContent =
localStorage.getItem("email");


document.getElementById("id-back-address").textContent =
localStorage.getItem("address");


document.getElementById("id-back-grade").textContent =
"Grade " + localStorage.getItem("grade");



const issue = new Date();

const valid = new Date();

valid.setFullYear(
    valid.getFullYear() + 1
);



document.getElementById("id-issue-date").textContent =
issue.toLocaleDateString("en-GB");


document.getElementById("id-valid-date").textContent =
valid.toLocaleDateString("en-GB");


}

// FAQ ACCORDION

document.querySelectorAll(".faq-question").forEach(question => {

    question.addEventListener("click", () => {

        const item = question.parentElement;

        item.classList.toggle("active");

    });

});

// ===============================
// FEE CALCULATOR
// ===============================

const calcSubjects = document.getElementById("calc-subjects");

if (calcSubjects) {

    const hours = document.getElementById("calc-hours");
    const days = document.getElementById("calc-days");
    const discount = document.getElementById("calc-discount");

    const monthly = document.getElementById("calc-monthly");
    const yearly = document.getElementById("calc-yearly");
    const savings = document.getElementById("calc-savings");

    function calculateFee() {

        const subjects = Number(calcSubjects.value);
        const hrs = Number(hours.value);
        const perWeek = Number(days.value);

        const hourlyRate = 125;

        const monthlyHours = hrs * perWeek * 4.33;

        const normalPrice = subjects * hourlyRate * monthlyHours;

        let discountRate = Number(discount.value);

        // Automatic combo discounts

        if (subjects >= 4 && discountRate === 0) {
            discountRate = 10;
        }

        if (subjects >= 6 && discountRate < 15) {
            discountRate = 15;
        }

        if (subjects >= 8 && discountRate < 20) {
            discountRate = 20;
        }

        const finalPrice =
            normalPrice * (1 - discountRate / 100);

        monthly.textContent =
            "৳" + Math.round(finalPrice);

        yearly.textContent =
            "৳" + Math.round(finalPrice * 12);

        savings.textContent =
            "৳" + Math.round(normalPrice - finalPrice);

    }

    calcSubjects.addEventListener("input", calculateFee);
    hours.addEventListener("input", calculateFee);
    days.addEventListener("input", calculateFee);
    discount.addEventListener("input", calculateFee);

    calculateFee();

}// ===============================
// STATS NUMBER COUNTER
// ===============================

function countUp(el, target) {

    let count = 0;

    const suffix = el.textContent.replace(/[0-9]/g, '');

    const increment = target / 60;


    const timer = setInterval(() => {

        count += increment;


        if (count >= target) {

            el.textContent = target + suffix;
            clearInterval(timer);

        } else {

            el.textContent = Math.floor(count) + suffix;

        }


    }, 20);

}



document.querySelectorAll('.counter').forEach(stat => {

    const target = Number(stat.dataset.target);


    if (!isNaN(target)) {

        countUp(stat, target);

    }

});

// ===============================
// DIGITAL SIGNATURE PAD
// ===============================

const canvas = document.getElementById("signature-pad");

if (canvas) {

    const ctx = canvas.getContext("2d");

    let drawing = false;
    let signatureConfirmed = false;

    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#000";

    function getPosition(e) {

        const rect = canvas.getBoundingClientRect();

        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };

    }

    canvas.addEventListener("mousedown", e => {

        drawing = true;

        const pos = getPosition(e);

        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);

    });

    canvas.addEventListener("mousemove", e => {

        if (!drawing) return;

        const pos = getPosition(e);

        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();

    });

    canvas.addEventListener("mouseup", () => {

        drawing = false;

    });

    canvas.addEventListener("mouseleave", () => {

        drawing = false;

    });


    // CLEAR BUTTON

    document
        .getElementById("clear-signature")
        .addEventListener("click", () => {

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            signatureConfirmed = false;

            document.getElementById("signature-data").value = "";

            document.getElementById("signature-date").textContent = "";

            localStorage.removeItem("signature");
            localStorage.removeItem("signatureDate");

        });


    // CONFIRM BUTTON

    document
        .getElementById("confirm-signature")
        .addEventListener("click", () => {

            const image = canvas.toDataURL();

            document.getElementById("signature-data").value = image;

            localStorage.setItem("signature", image);

            const today = new Date().toLocaleDateString("en-GB");

            localStorage.setItem("signatureDate", today);

            document.getElementById("signature-date").textContent =
                "Signed on: " + today;

            signatureConfirmed = true;

            alert("Signature confirmed.");

        });

}

// ===============================
// REGISTRATION FORM
// ===============================

const form = document.querySelector('form');

if (form) {

    form.addEventListener('submit', e => {

        e.preventDefault();

        if (!localStorage.getItem("signature")) {

    alert("Please confirm your signature before submitting.");

    return;

}

        const subjects = [];

        document.querySelectorAll('input[name="subject"]:checked')
        .forEach(cb => {
            subjects.push(cb.value);
        });


        const fields = [
            "fullname",
            "phone",
            "email",
            "grade",
            "address",
            "age",
            "parentname",
            "parentphone",
            "parentemail",
            "preferredtime"
        ];


        fields.forEach(field => {

            const input = document.querySelector(`[name="${field}"]`);

            if (input) {
                localStorage.setItem(field, input.value);
            }

        });


        localStorage.setItem(
            "subjects",
            subjects.join(", ")
        );


        const photoFile = document.getElementById("photoInput").files[0];


        if (photoFile) {

            const reader = new FileReader();

            reader.onload = () => {

                localStorage.setItem(
                    "photo",
                    reader.result
                );

                window.location.href = "confirmation.html";

            };

            reader.readAsDataURL(photoFile);

        } else {

            localStorage.setItem("photo", "");

            window.location.href = "confirmation.html";

        }

    });

}


// ===============================
// CONFIRMATION PAGE
// ===============================

const cName = document.getElementById("c-fullname");


if (cName) {


    const ids = [
        "fullname",
        "phone",
        "email",
        "grade",
        "address",
        "age",
        "parentname",
        "parentphone",
        "parentemail",
        "subjects",
        "preferredtime"
    ];


    ids.forEach(id => {

        const element = document.getElementById(
            "c-" + id
        );

        if (element) {

            element.textContent =
            localStorage.getItem(id);

        }

const sign = document.getElementById("c-signature");

if (sign) {

    sign.src = localStorage.getItem("signature");

    document.getElementById("c-sign-date").textContent =
        localStorage.getItem("signatureDate");

}

    });


    const photoData = localStorage.getItem("photo");
    const photo = document.getElementById("c-photo");


    if (photoData && photo) {

        photo.src = photoData;
        photo.style.display = "block";

    }


    const regId =
    "RA-" + Math.floor(
        1000000000 +
        Math.random() *
        9000000000
    );


    document.querySelector(".reg-id").textContent =
    "Registration ID: #" + regId;


    localStorage.setItem(
        "regId",
        regId
    );

}


// ===============================
// STUDENT ID CARD
// ===============================

const idPhoto = document.getElementById("id-photo");


if (idPhoto) {


const comboMap = {

    "Science Combo":
    [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology",
        "Additional Mathematics",
        "Psychology"
    ],

    "Commerce Combo":
    [
        "Mathematics",
        "Accounting",
        "Business Studies",
        "Economics/Enterprise"
    ],

    "Science + Commerce Combo":
    [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology",
        "Additional Mathematics",
        "Accounting",
        "Business Studies",
        "Economics/Enterprise"
    ],

    "Engineering Combo":
    [
        "Mathematics",
        "Physics",
        "Additional Mathematics",
        "Computer Science"
    ],

    "All":
    [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology",
        "Additional Mathematics",
        "Psychology",
        "Accounting",
        "Business Studies",
        "Economics/Enterprise",
        "Computer Science",
        "English Language"
    ]

};



idPhoto.src = localStorage.getItem("photo");


document.getElementById("id-name").textContent =
localStorage.getItem("fullname");


document.getElementById("id-id").textContent =
"ID: #" + localStorage.getItem("regId");



const subjects =
localStorage.getItem("subjects").split(", ");


const fullSubjects = new Set();



subjects.forEach(subject => {

    if(comboMap[subject]) {

        comboMap[subject].forEach(s =>
            fullSubjects.add(s)
        );

    } else {

        fullSubjects.add(subject);

    }

});



const list =
document.getElementById("id-subjects-list");


fullSubjects.forEach(subject => {

    const li = document.createElement("li");

    li.textContent = subject;

    list.appendChild(li);

});


}


// ===============================
// ID CARD FLIP
// ===============================

const flipper =
document.getElementById("idFlipper");


if(flipper) {

const idSign = document.getElementById("id-signature");

if (idSign) {

    idSign.src = localStorage.getItem("signature");

    document.getElementById("id-sign-date").textContent =
        localStorage.getItem("signatureDate");

}

flipper.addEventListener("click", () => {

    flipper.classList.toggle("flipped");

});



document.getElementById("id-back-phone").textContent =
localStorage.getItem("phone");


document.getElementById("id-back-email").textContent =
localStorage.getItem("email");


document.getElementById("id-back-address").textContent =
localStorage.getItem("address");


document.getElementById("id-back-grade").textContent =
"Grade " + localStorage.getItem("grade");



const issue = new Date();

const valid = new Date();

valid.setFullYear(
    valid.getFullYear() + 1
);



document.getElementById("id-issue-date").textContent =
issue.toLocaleDateString("en-GB");


document.getElementById("id-valid-date").textContent =
valid.toLocaleDateString("en-GB");


}

// FAQ ACCORDION

document.querySelectorAll(".faq-question").forEach(question => {

    question.addEventListener("click", () => {

        const item = question.parentElement;

        item.classList.toggle("active");

    });

});

// ===============================
// FEE CALCULATOR
// ===============================

const calcSubjects = document.getElementById("calc-subjects");

if (calcSubjects) {

    const hours = document.getElementById("calc-hours");
    const days = document.getElementById("calc-days");
    const discount = document.getElementById("calc-discount");

    const monthly = document.getElementById("calc-monthly");
    const yearly = document.getElementById("calc-yearly");
    const savings = document.getElementById("calc-savings");

    function calculateFee() {

        const subjects = Number(calcSubjects.value);
        const hrs = Number(hours.value);
        const perWeek = Number(days.value);

        const hourlyRate = 125;

        const monthlyHours = hrs * perWeek * 4.33;

        const normalPrice = subjects * hourlyRate * monthlyHours;

        let discountRate = Number(discount.value);

        // Automatic combo discounts

        if (subjects >= 4 && discountRate === 0) {
            discountRate = 10;
        }

        if (subjects >= 6 && discountRate < 15) {
            discountRate = 15;
        }

        if (subjects >= 8 && discountRate < 20) {
            discountRate = 20;
        }

        const finalPrice =
            normalPrice * (1 - discountRate / 100);

        monthly.textContent =
            "৳" + Math.round(finalPrice);

        yearly.textContent =
            "৳" + Math.round(finalPrice * 12);

        savings.textContent =
            "৳" + Math.round(normalPrice - finalPrice);

    }

    calcSubjects.addEventListener("input", calculateFee);
    hours.addEventListener("input", calculateFee);
    days.addEventListener("input", calculateFee);
    discount.addEventListener("input", calculateFee);

    calculateFee();

}
