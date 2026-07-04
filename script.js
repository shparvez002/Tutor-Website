function countUp(el, target) {
  let count = 0;
  const suffix = el.textContent.replace(/[0-9]/g, '');
  const increment = target / 50;

  const timer = setInterval(function() {
    count += increment;
    if (count >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(count) + suffix;
    }
  }, 20);
}

const stats = document.querySelectorAll('.stat h2');
stats.forEach(function(stat) {
  const target = parseInt(stat.textContent);
  countUp(stat, target);
});

const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const subjects = [];
    document.querySelectorAll('input[name="subject"]:checked').forEach(function(cb) {
      subjects.push(cb.value);
    });

    localStorage.setItem('fullname', document.querySelector('[name="fullname"]').value);
    localStorage.setItem('phone', document.querySelector('[name="phone"]').value);
    localStorage.setItem('email', document.querySelector('[name="email"]').value);
    localStorage.setItem('grade', document.querySelector('[name="grade"]').value);
    localStorage.setItem('address', document.querySelector('[name="address"]').value);
    localStorage.setItem('age', document.querySelector('[name="age"]').value);
    localStorage.setItem('parentname', document.querySelector('[name="parentname"]').value);
    localStorage.setItem('parentphone', document.querySelector('[name="parentphone"]').value);
    localStorage.setItem('parentemail', document.querySelector('[name="parentemail"]').value);
    localStorage.setItem('subjects', subjects.join(', '));
    localStorage.setItem('preferredtime', document.querySelector('[name="preferredtime"]').value);

    const photoFile = document.getElementById('photoInput').files[0];
    if (photoFile) {
      const reader = new FileReader();
      reader.onload = function() {
        localStorage.setItem('photo', reader.result);
        window.location.href = "confirmation.html";
      };
      reader.readAsDataURL(photoFile);
    } else {
      localStorage.setItem('photo', '');
      window.location.href = "confirmation.html";
    }
  });
}

const cName = document.getElementById('c-fullname');
if (cName) {
  document.getElementById('c-fullname').textContent = localStorage.getItem('fullname');
  document.getElementById('c-phone').textContent = localStorage.getItem('phone');
  document.getElementById('c-email').textContent = localStorage.getItem('email');
  document.getElementById('c-grade').textContent = localStorage.getItem('grade');
  document.getElementById('c-address').textContent = localStorage.getItem('address');
  document.getElementById('c-age').textContent = localStorage.getItem('age');
  document.getElementById('c-parentname').textContent = localStorage.getItem('parentname');
  document.getElementById('c-parentphone').textContent = localStorage.getItem('parentphone');
  document.getElementById('c-parentemail').textContent = localStorage.getItem('parentemail');
  document.getElementById('c-subjects').textContent = localStorage.getItem('subjects');
  document.getElementById('c-preferredtime').textContent = localStorage.getItem('preferredtime');

  const photoData = localStorage.getItem('photo');
  const cPhoto = document.getElementById('c-photo');
  if (photoData && cPhoto) {
    cPhoto.src = photoData;
    cPhoto.style.display = 'block';
  }

const regId = 'RA-' + Math.floor(1000000000 + Math.random() * 9000000000);
  document.querySelector('.reg-id').textContent = 'Registration ID: #' + regId;
  localStorage.setItem('regId', regId);
}

const idPhoto = document.getElementById('id-photo');
if (idPhoto) {

  const comboMap = {
    "Science Combo": ["Mathematics", "Physics", "Chemistry", "Biology", "Additional Mathematics", "Psychology"],
    "Commerce Combo": ["Mathematics", "Accounting", "Business Studies", "Economics/Enterprise"],
    "Science + Commerce Combo": ["Mathematics", "Physics", "Chemistry", "Biology", "Additional Mathematics", "Accounting", "Business Studies", "Economics/Enterprise"],
    "Engineering Combo": ["Mathematics", "Physics", "Additional Mathematics", "Computer Science"],
    "All": ["Mathematics", "Physics", "Chemistry", "Biology", "Additional Mathematics", "Psychology", "Accounting", "Business Studies", "Economics/Enterprise", "Computer Science", "English Language"]
  };

  idPhoto.src = localStorage.getItem('photo');
  document.getElementById('id-name').textContent = localStorage.getItem('fullname');
  document.getElementById('id-id').textContent = 'ID: #' + localStorage.getItem('regId');

  const rawSubjects = localStorage.getItem('subjects').split(', ');
  const fullSubjectList = new Set();

  rawSubjects.forEach(function(sub) {
    if (comboMap[sub]) {
      comboMap[sub].forEach(function(s) {
        fullSubjectList.add(s);
      });
    } else {
      fullSubjectList.add(sub);
    }
  });

  const listEl = document.getElementById('id-subjects-list');
  fullSubjectList.forEach(function(subject) {
    const li = document.createElement('li');
    li.textContent = subject;
    listEl.appendChild(li);
  });
}

const flipper = document.getElementById('idFlipper');
if (flipper) {
  flipper.addEventListener('click', function() {
    this.classList.toggle('flipped');
  });

  document.getElementById('id-back-phone').textContent = localStorage.getItem('phone');
  document.getElementById('id-back-email').textContent = localStorage.getItem('email');
  document.getElementById('id-back-address').textContent = localStorage.getItem('address');
  document.getElementById('id-back-grade').textContent = 'Grade ' + localStorage.getItem('grade');
  const issueDate = new Date();
const validDate = new Date();
validDate.setFullYear(validDate.getFullYear() + 1);

document.getElementById('id-issue-date').textContent = issueDate.toLocaleDateString('en-GB');
document.getElementById('id-valid-date').textContent = validDate.toLocaleDateString('en-GB');
}