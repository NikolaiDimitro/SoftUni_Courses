function inventory(arr) {

    let list = arr.shift().split(', ');
    let index = 0;
    let isHaveItem;

    while (arr[index] !== 'Craft!') {

        let [command, item] = arr[index].split(' - ');

        isHaveItem = false;

        if (command === 'Collect') {

            for (let product of list) {

                if (product === item) {

                    isHaveItem = true;
                    break;

                }
            }

            if (!isHaveItem) {

                list.push(item);

            }

        } else if (command === 'Drop') {

            let itemIndex = list.indexOf(item);

            if (itemIndex !== -1) {

                list.splice(itemIndex, 1);

            }

        } else if (command === 'Combine Items') {

            let [oldItem, newItem] = item.split(':');
            let oldItemIndex = list.indexOf(oldItem);

            if (oldItemIndex !== -1) {

                list.splice(oldItemIndex + 1, 0, newItem);

            }

        } else if (command === 'Renew') {

            let itemIndex = list.indexOf(item);

            if (itemIndex !== -1) {

                list.push(list.splice(itemIndex, 1)[0]);

            }
        }

        index++;

    }

    console.log(list.join(', '));

}
inventory(['Iron, Wood, Sword', 'Collect - Gold', 'Drop - Wood', 'Craft!']);
inventory(['Iron, Sword', 'Drop - Bronze', 'Combine Items - Sword:Bow', 'Renew - Iron', 'Craft!']);