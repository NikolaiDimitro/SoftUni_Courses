function evenPositionElements(arr) {

    arr = arr.filter((x, index) => {

        if (index % 2 === 0) {

            return x;

        }
    });

    console.log(arr.join(' '));

}
evenPositionElements(['20', '30', '40', '50', '60']);
evenPositionElements(['5', '10']);