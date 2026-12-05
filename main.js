let a = 10;
let b = 30;

const cal = (op) => {
    switch(op){
        case 'BMW':
            console.log(`${op} matches`);
            break;
        case 'AUDI':
            console.log(`${op} matches`);
            break;
        case 'JAGAUR':
            console.log(`${op} matches`);
            break;
        case 'FERRAI':
            console.log(`${op} matches`);
            break;
        default:
            console.log(" ${op} invalid");
            break;
    }
}
const inp = document.querySelector("#op");
const btn = document.querySelector(".btn");
btn.addEventListener('click', () => {
    const opt = inp.value;
    cal(opt);
})


