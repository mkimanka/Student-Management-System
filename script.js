document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); 
    const name = document.querySelector('input[placeholder="Enter your name"]').value;
    const email = document.querySelector('input[type="email"]').value;
    const phone = document.querySelector('input[placeholder="Enter phone number"]').value;
    const course = document.querySelector('select').value;

    console.log("Student Data:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Course:", course);

    alert("Registration Successful for " + name);
});