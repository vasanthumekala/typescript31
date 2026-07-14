function numberPattern(num: number): string {
    let pattern = '';
    for (let i = 1; i <= num; i++) {
        pattern += i.toString();
    }
    return pattern;
}   

const num = 5;
console.log(numberPattern(num)); // Output: "12345"

