function Students(firstName, lastName, birthYear, grades = []) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.birthYear = birthYear;
  this.grades = grades;
  this.attendance = new Array(25);
  this.attedanceIndex = 0;
}

Students.prototype.getAge = function () {
  const currentYear = new Date().getFullYear();
  return currentYear - this.birthYear;
};

Students.prototype.getAverageGrade = function () {
  if (this.grades.length === 0) return 0;
  const sum = this.grades.reduce((acc, grade) => acc + grade, 0);
  return sum / this.grades.length;
};

Students.prototype.present = function () {
  if (this.attadanceIndex < 25) {
    this.attandance[this.attadanceIndex] = true;
    this.attadanceIndex++;
  }
};

Students.prototype.absent = function () {
  if (this.attadanceIndex < 25) {
    this.attandance[this.attadanceIndex] = false;
    this.attadanceIndex++;
  }
};

Students.prototype.summary = function () {
  const avgGrade = this.getAverageGrade();
  const attendanceRate = this.attendance.filter((a) => a === true).length;
  const total = this.attendance.filter((a) => a !== undefined).length;
  const avgAttendance = total > 0 ? attendanceRate / total : 0;
  if (avgGrade > 90 && avgAttendance > 0.9) {
    return "Great job";
  } else if (avgGrade > 90 || avgAttendance > 0.9) {
    return "Good, but can be better";
  } else {
    return "Radish";
  }
};

const students = studentsData.map(
  (student, index) =>
    new Students(
      student.firstName,
      student.lastName,
      student.birthYear,
      gradesData[index]
    )
);
students[0].present();
students[0].present();
students[0].absent();

students[1].present();
students[1].present();
students[1].present();

students[2].absent();
students[2].present();

students.forEach((st) => {
  console.log(`${st.firstName} ${st.lastName}, вік: ${st.getAge()}`);
  console.log("Середній бал:", st.getAverageGrade());
  console.log("Оцінка:", st.summary());
  console.log("--------------------");
});
