let x:number[] = [1,2,3];
let y:Array<number> = [4,5,6];
let z:ReadonlyArray<number> = [7,8,9];
let w:(string | number)[]=[10,'eleven',12,'thirteen'];
let t:Array<string | number>=[14,'fifteen',16,'seventeen'];
let m:string | number=5;
m='mahika';
let abc:{name:string, age:number}={name:'mahika', age:22};
abc.name='mahika gupta';
abc.age=55;
let tz:[string, number, boolean]=['honey',5,false];
let mm:unknown=10;
mm='mahika';
mm=false;
mm=[1,2,3];
if(typeof mm==='string'){
    console.log(mm.toUpperCase());
}
if(Array.isArray(mm)){
    console.log(mm.length);
}
function abcx(name:string):void{
    console.log('hello '+name);
}
function scary(name:string):never{
    throw new Error('ooops '+name);
}
function ts(a:string | number):string{
    if(typeof a ==='string'){
        return 'string is '+a;
    }else{
        return 'number is '+a;
    }
}
console.log(w);
console.log(x);
console.log(y);
console.log(z);
console.log(t);
console.log(m);

let rr:{
    name:string,
    age:number,
    greet:()=>void
}={
    name:'mahika',
    age:22,
    greet:function(){
        console.log('hello '+this.name);
    }
}