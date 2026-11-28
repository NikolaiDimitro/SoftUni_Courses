function softuniBarIncome(arr) {

    let pattern = /%(?<client>[A-Z][a-z]+)%[^|$%.]*?<(?<product>\w+)>[^|$%.]*?\|(?<quantity>[0-9]+)\|[^|$%.]*?(?<price>[0-9]+(\.[0-9]+)?)\$/;

    let index = 0;
    let totalIncome = 0;

    while (arr[index] !== 'end of shift') {

        let current = arr[index];
        let exec = pattern.exec(current);

        if (exec) {

            console.log(`${exec.groups.client}: ${exec.groups.product} - ${(Number(exec.groups.quantity) * Number(exec.groups.price)).toFixed(2)}`);
            totalIncome += Number(exec.groups.quantity) * Number(exec.groups.price);

        }

        index++;

    }

    console.log(`Total income: ${totalIncome.toFixed(2)}`);

}
softuniBarIncome(['%George%<Croissant>|2|10.3$',
    '%Peter%<Gum>|1|1.3$',
    '%Maria%<Cola>|1|2.4$',
    'end of shift']
);
softuniBarIncome(['%InvalidName%<Croissant>|2|10.3$',
    '%Peter%<Gum>1.3$',
    '%Maria%<Cola>|1|2.4',
    '%Valid%<Valid>valid|10|valid20$',
    'end of shift']
);