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
// REGISTRATION FORM
// ===============================

const form = document.querySelector('form');

if (form) {

    form.addEventListener('submit', e => {

        e.preventDefault();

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