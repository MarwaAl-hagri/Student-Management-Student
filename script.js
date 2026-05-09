//لازم اسال جوليا ليش ما اشتغل عندي
var students;

if (localStorage.getItem('students') == null) {
    students = [];
} else {
    students = JSON.parse(localStorage.getItem('students'));
}

// تطبيق بصفحة وحدة
function showSection(section) {
    document.getElementById("home-section").style.display = "none";
    document.getElementById("add-section").style.display = "none";
    document.getElementById("view-section").style.display = "none";
    document.getElementById("login-form").style.display = "none";

    if (section === "home") {
        document.getElementById("home-section").style.display = "block";
        document.getElementById("login-form").style.display = "block"; 
    } 
    else if (section === "add") {
        document.getElementById("add-section").style.display = "block";
    } 
    else if (section === "view") {
        document.getElementById("view-section").style.display = "block";
        displayStudents();
    }
}
// login
function handleLogin() {
    const email = document.querySelector('input[name="email"]').value;
    const password = document.querySelector('input[name="password"]').value;

    if (email !== "" && password !== "") {
        showSection('view');
    } else {
        const errorDiv = document.querySelector('.error');
        if(errorDiv) errorDiv.style.display = 'block';
    }
}

//  add student
var myForm = document.getElementById('student-form');
if (myForm) {
    myForm.onsubmit = function(event) {
        event.preventDefault(); 

        var n = document.getElementById('name').value;
        var a = document.getElementById('age').value;
        var s = document.getElementById('Subject').value; 
        var g = document.getElementById('grads').value;
        var id = document.getElementById('edit-index').value;

        var newStudent = { name: n, age: a, subject: s, grads: g };

        if (id === "") {
            students.push(newStudent);
        } else {
            students[id] = newStudent;
            document.getElementById('edit-index').value = "";
            document.getElementById('submit-btn').innerText = "save";
        }

        localStorage.setItem('students', JSON.stringify(students));
        myForm.reset();
        showSection('view');
    };
}



//عشان البحث على طالب
    function search() {
    let input = document.getElementById('search-bar-input').value.toLowerCase();
    let rows = document.querySelectorAll('#student-list tr');

    rows.forEach(row => {
        let name = row.children[0].textContent.toLowerCase();

        if (name.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });

}


// عشان اعرض الطلاب 
function displayStudents() {
    var list = document.getElementById('student-list');
    if (!list) return;
    
    list.innerHTML = ""; 
    if (students.length === 0) {
        list.innerHTML = "<tr><td colspan='5'>No students found.</td></tr>";
        return;
    }

    students.forEach((s, i) => {
        list.innerHTML += `<tr>
            <td>${s.name}</td>
            <td>${s.age}</td>
            <td>${s.subject}</td>
            <td>${s.grads}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${i})">Edit</button>
                <button class="delete-btn" onclick="deleteStudent(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

// عشان لمن احذف الطالب او اعدل
function deleteStudent(index) {
    if (confirm("Do you want to delete this?")) {
        students.splice(index, 1);
        localStorage.setItem('students', JSON.stringify(students));
        displayStudents();
    }
}

function editStudent(index) {
    var s = students[index];
    document.getElementById('name').value = s.name;
    document.getElementById('age').value = s.age;
    document.getElementById('Subject').value = s.subject;
    document.getElementById('grads').value = s.grads;
    document.getElementById('edit-index').value = index;
    document.getElementById('submit-btn').innerText = "Update Data";
    showSection('add');
}

