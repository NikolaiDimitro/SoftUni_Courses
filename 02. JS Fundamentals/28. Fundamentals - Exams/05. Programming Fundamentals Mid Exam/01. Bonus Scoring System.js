function bonusScoringSystem(arr) {

    let countStudents = Number(arr.shift());
    let countlectures = Number(arr.shift());
    let bonus = Number(arr.shift());
    let allBonusses = [];
    let maxBonus = 0;
    let maxPresence = 0;

    if (countStudents === 0) {

        console.log('Max Bonus: 0.');
        console.log('The student has attended 0 lectures.');
        return;

    }

    arr.forEach(student => {

        student = Number(student);

        let studentBonuses = countStudents === 0 ? 0 : student / countlectures * (5 + bonus);
        allBonusses.push(studentBonuses);

    });

    maxPresence = Math.max(...arr.map(Number));
    maxBonus = Math.max(...allBonusses);

    console.log(`Max Bonus: ${Math.ceil(maxBonus)}.`);
    console.log(`The student has attended ${Math.ceil(maxPresence)} lectures.`);

}
bonusScoringSystem(['5', '25', '30', '12', '19', '24', '16', '20']);
bonusScoringSystem(['10', '30', '14', '8', '23', '27', '28', '15', '17', '25', '26', '5', '18']);