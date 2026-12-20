function adAstra(arr) {

    let products = arr.shift();
    let pattern = /(#|\|)(?<name>[A-Za-z ]+)\1(?<date>[0-9]{2}\/[0-9]{2}\/[0-9]{2})\1(?<calories>[0-9]{1,4}|10000)\1/gm;
    let totalCalories = 0;
    let exec = pattern.exec(products);
    let foods = [];

    while (exec !== null) {

        let calories = Number(exec.groups.calories)
        totalCalories += calories;

        foods.push({
            'name': exec.groups.name,
            'date': exec.groups.date,
            'calories': exec.groups.calories
        })

        exec = pattern.exec(products);

    }

    console.log(`You have food to last you for: ${Math.floor(totalCalories / 2000)} days!`);

    for (let product of foods) {

        console.log(`Item: ${product.name}, Best before: ${product.date}, Nutrition: ${product.calories}`);

    }
}
adAstra(['#Bread#19/03/21#4000#|Invalid|03/03.20||Apples|08/10/20|200||Carrots|06/08/20|500||Not right|6.8.20|5|']);
adAstra(['$$#@@%^&#Fish#24/12/20#8500#|#Incorrect#19.03.20#450|$5*(@!#Ice Cream#03/10/21#9000#^#@aswe|Milk|05/09/20|2000|']);
adAstra(['Hello|#Invalid food#19/03/20#450|$5*(@']);