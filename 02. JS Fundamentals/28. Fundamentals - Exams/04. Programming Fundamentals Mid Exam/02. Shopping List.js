function shopingList(arr) {

    let list = arr.shift().split('!');
    let index = 0;
    let isHaveItem;

    while (arr[index] !== 'Go Shopping!') {

        let [command, first, second] = arr[index].split(' ');

        isHaveItem = false;

        if (command === 'Urgent') {

            for (let product of list) {

                if (product === first) {

                    isHaveItem = true;

                    break;

                }
            }

            if (!isHaveItem) {

                list.unshift(first);

            }

        } else if (command === 'Unnecessary') {

            for (let product of list) {

                if (product === first) {

                    let indx = list.indexOf(product);

                    if (indx !== -1) {

                        list.splice(indx, 1);

                    }
                }
            }

        } else if (command === 'Correct') {

            for (let product of list) {

                if (product === first) {

                    let indx = list.indexOf(product);

                    if (indx !== -1) {

                        list[indx] = second;

                    }
                }
            }

        } else if (command === 'Rearrange') {

            for (let product of list) {

                if (product === first) {

                    let indx = list.indexOf(product);

                    if (indx !== -1) {

                        list.splice(indx, 1);
                        list.push(product);

                    }
                }
            }
        }

        index++;

    }

    console.log(list.join(', '));

}
shopingList(["Tomatoes!Potatoes!Bread", "Unnecessary Milk", "Urgent Tomatoes", "Go Shopping!"]);
shopingList(["Milk!Pepper!Salt!Water!Banana", "Urgent Salt", "Unnecessary Grapes", "Correct Pepper Onion", "Rearrange Grapes", "Correct Tomatoes Potatoes", "Go Shopping!"]);