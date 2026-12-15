function isLucky(eded) {
    let str = String(eded);
    let ilkUcCem = Number(str[0]) + Number(str[1]) + Number(str[2]);
    let sonUcCem = Number(str[3]) + Number(str[4]) + Number(str[5]);
    return ilkUcCem === sonUcCem;
}
console.log(isLucky(234801));
console.log(isLucky(123456));