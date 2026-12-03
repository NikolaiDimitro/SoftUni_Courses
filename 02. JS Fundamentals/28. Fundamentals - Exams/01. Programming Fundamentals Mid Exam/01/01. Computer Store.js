function computerStore(arr) {

    let totalPriceWithOutTaxes = 0;
    let totalPriceWithTaxes = 0;
    let taxes = 0;
    let index = 0;

    while (arr[index] !== 'special' && arr[index] !== 'regular') {

        let price = Number(arr[index]);

        if (price < 0) {

            console.log('Invalid price!');
            index++;
            continue;

        }

        totalPriceWithOutTaxes += price;

        index++;

    }

    if (totalPriceWithOutTaxes === 0) {

        console.log('Invalid order!');
        return;

    }

    taxes = totalPriceWithOutTaxes * 0.2;
    totalPriceWithTaxes = totalPriceWithOutTaxes + taxes;

    if (arr[index] === 'special') {

        totalPriceWithTaxes *= 0.9;

    }

    console.log('Congratulations you\'ve just bought a new computer!');
    console.log(`Price without taxes: ${totalPriceWithOutTaxes.toFixed(2)}$`);
    console.log(`Taxes: ${taxes.toFixed(2)}$`);
    console.log('-----------')
    console.log(`Total price: ${totalPriceWithTaxes.toFixed(2)}$`);

}
computerStore(['1050', '200', '450', '2', '18.50', '16.86', 'special']);
computerStore(['1023', '15', '-20', '-5.50', '450', '20', '17.66', '19.30', 'regular']);
computerStore(['regular']);