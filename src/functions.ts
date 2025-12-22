function add(a:number,b:number):void{
    console.log(a + b);
    return;

}

function addNum(a:number,b:number):number{
    console.log(a + b);
    return a + b;

}


function addStr(a:number,b:number):string{
    console.log(a + b);
    return `${a + b}`;

}

function square(num:number){
    return num* num;

}

let abx=square(5);


function greet():never{
    throw new Error("This is an error");
}


function infiniteLoop():never{
    while(true){

    }
}

// optionla paramenter

function greetx(name?:string):string{

    return name ? `hello ${name}`: "hello";



}

