"use strict";
let x = [1, 2, 3];
let y = [4, 5, 6];
let z = [7, 8, 9];
let w = [10, 'eleven', 12, 'thirteen'];
let t = [14, 'fifteen', 16, 'seventeen'];
let m = 5;
m = 'mahika';
let abc = { name: 'mahika', age: 22 };
abc.name = 'mahika gupta';
abc.age = 55;
let tz = ['honey', 5, false];
let mm = 10;
mm = 'mahika';
mm = false;
mm = [1, 2, 3];
if (typeof mm === 'string') {
    console.log(mm.toUpperCase());
}
if (Array.isArray(mm)) {
    console.log(mm.length);
}
function abcx(name) {
    console.log('hello ' + name);
}
function scary(name) {
    throw new Error('ooops ' + name);
}
function ts(a) {
    if (typeof a === 'string') {
        return 'string is ' + a;
    }
    else {
        return 'number is ' + a;
    }
}
console.log(w);
console.log(x);
console.log(y);
console.log(z);
console.log(t);
console.log(m);
let rr = {
    name: 'mahika',
    age: 22,
    greet: function () {
        console.log('hello ' + this.name);
    }
};
