const nisRate = 0.03;
const eduRate = 0.0225;
const nhtRate = 0.02;
const ceiling = 416666.67

let grossPay = 6500000;
let nisDeduct;

if (grossPay >= ceiling) {
    nisDeduct = ceiling * nisRate;
} else {
    nisDeduct = grossPay * nisRate;
}

let statIn = grossPay - nisDeduct;
let eduTax = eduRate*statIn;
let nhtTax = nhtRate*grossPay;

const thres = 158530;
const cap = 500000;

let chargeInc= statIn - thres;


if (chargeInc <= 0) {
    paye = 0;
} else if (chargeInc <= cap) {
    paye = chargeInc * 0.25;
} else {
    paye = (cap * 0.25) + ((chargeInc - cap) * 0.30);
}

let netPay=grossPay-(nisDeduct+nhtTax+eduTax+paye);

console.log(Math.round(netPay))