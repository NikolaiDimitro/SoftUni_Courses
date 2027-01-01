function addAndRemoveElements(commandArr) {

    let numb = 0;
    let numberArr = [];

    for (let i = 0; i < commandArr.length; i++) {

        let current = commandArr[i];
        numb++;

        if (current === 'add') {

            numberArr.push(numb);

        } else {

            numberArr.pop();

        }
    }

    if (numberArr.length === 0) {

        console.log('Empty');

    } else {

        for (numb of numberArr) {

            console.log(numb);

        }
    }
}
addAndRemoveElements(['add', 'add', 'add', 'add']);
addAndRemoveElements(['add', 'add', 'remove', 'add', 'add']);
addAndRemoveElements(['remove', 'remove', 'remove']);