function bakeryShop(arr) {

    let obj = {};
    let index = 0;
    let total = 0;

    while (arr[index] !== 'Complete') {

        let [command, quantity, food] = arr[index].split(' ');

        quantity = Number(quantity);

        if (command === 'Receive' && quantity >= 0) {

            if (!obj.hasOwnProperty(food)) {

                obj[food] = quantity;


            } else {

                obj[food] += quantity;

            }

        } else if (command === 'Sell') {

            if (!obj.hasOwnProperty(food)) {

                console.log(`You do not have any ${food}.`);

            } else {

                if (quantity > obj[food]) {

                    total += obj[food];
                    console.log(`There aren't enough ${food}. You sold the last ${obj[food]} of them.`);
                    delete obj[food];

                } else if (quantity <= obj[food]) {

                    total += quantity;
                    obj[food] -= quantity;
                    console.log(`You sold ${quantity} ${food}.`);

                    if (obj[food] === 0) {

                        delete obj[food];

                    }
                }
            }
        }

        index++;

    }

    for (let food in obj) {

        console.log(`${food}: ${obj[food]}`);

    }

    console.log(`All sold: ${total} goods`)

}
bakeryShop(['Receive 105 cookies', 'Receive 10 donuts', 'Sell 10 donuts', 'Sell 1 bread', 'Complete']);
bakeryShop(['Receive 10 muffins', 'Receive 23 bagels', 'Sell 5 muffins', 'Sell 10 bagels', 'Complete']);