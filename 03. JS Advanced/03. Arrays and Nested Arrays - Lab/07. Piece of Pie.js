function pieceOfPie(arrOfPie, flavorsOne, flavorsTwo) {

    let indexForFlavorsOne = arrOfPie.indexOf(flavorsOne);
    let indexForFlavorsTwo = arrOfPie.indexOf(flavorsTwo);
    let newArr = [];

    arrOfPie.map((x, index) => { index >= indexForFlavorsOne && index <= indexForFlavorsTwo ? newArr.push(x) : null });
    return newArr;

}
pieceOfPie(['Pumpkin Pie',
    'Key Lime Pie',
    'Cherry Pie',
    'Lemon Meringue Pie',
    'Sugar Cream Pie'],
    'Key Lime Pie',
    'Lemon Meringue Pie');
pieceOfPie(['Apple Crisp',
    'Mississippi Mud Pie',
    'Pot Pie',
    'Steak and Cheese Pie',
    'Butter Chicken Pie',
    'Smoked Fish Pie'],
    'Pot Pie',
    'Smoked Fish Pie');