
function openPublicPortal() {
  window.location.href = "public.html";
}
function openClass10() {
  window.location.href = "class10.html";
}
function openMath() {
  window.location.href = "math10.html";
}
function openSchoolPortal(){
  window.location.href = "school.html";
}
function studentLogin() {

  const studentName =
    document.getElementById("studentName").value;

  const studentPassword =
    document.getElementById("studentPassword").value;

  if(studentPassword === studentName) {

    alert("Student Login Successful");

    window.location.href = "student-dashboard.html";

  } else {

    alert("Incorrect Student Password");

  }
}

function teacherLogin() {

  const teacherPassword =
    document.getElementById("teacherPassword").value;

  if(teacherPassword.length > 0) {

    alert("Teacher Login Successful");

    window.location.href = "teacher-dashboard.html";

  } else {

    alert("Enter Teacher Password");

  }
}