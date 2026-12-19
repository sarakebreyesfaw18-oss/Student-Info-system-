function calculateCGPA() {

    let name = document.getElementById("name").value;
    let id = document.getElementById("sid").value;
    let dep = document.getElementById("dep").value;

    let totalPoints = 0;
    let totalCredits = 0;

    if (name == "" || id == "" || dep == "") {
        alert("Enter student information!");
        return;
    }

    for (let i = 1; i <= 3; i++) {

        let course = document.getElementById("c" + i).value;
        let credit = Number(document.getElementById("cr" + i).value);
        let gradeText = document.getElementById("g" + i).value;

        if (course == "" ||
            document.getElementById("cr" + i).value == "" ||
            gradeText == "") {
            alert("Complete all course information!");
            return;
        }

        if (credit <= 0 || !Number.isInteger(credit)) {
            alert("Credit must be a positive whole number!");
            return;
        }

        let grade = Number(gradeText);

        totalPoints = totalPoints + (credit * grade);
        totalCredits = totalCredits + credit;
    }

    let cgpa = totalPoints / totalCredits;

    document.getElementById("result").innerHTML =
        "Student: " + name +
        "<br>ID: " + id +
        "<br>Department: " + dep +
        "<br>Total Credits: " + totalCredits +
        "<br><br>Your CGPA is: " + cgpa.toFixed(2);
}



