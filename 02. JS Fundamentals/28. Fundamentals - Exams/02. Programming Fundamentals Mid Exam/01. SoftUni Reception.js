function softuniReception(arr) {

    let firstEmployee = Number(arr.shift());
    let secondEmployee = Number(arr.shift());
    let thirdEmployee = Number(arr.shift());
    let countStudents = Number(arr.shift());

    let totalStudentsForHour = firstEmployee + secondEmployee + thirdEmployee;
    let hours = 0;

    while (countStudents > 0) {

        hours++;

        if (hours % 4 === 0 && hours !== 0) {

            continue;

        }

        countStudents -= totalStudentsForHour;

    }

    console.log(`Time needed: ${hours}h.`);

}
softuniReception(['5', '6', '4', '20']);
softuniReception(['1', '2', '3', '45']);
softuniReception(['3', '2', '5', '40']);