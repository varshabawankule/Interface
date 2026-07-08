const cl= console.log;

const num1 = document.getElementById('num1') as HTMLInputElement;

const num2 = document.getElementById('num2') as HTMLInputElement;
const addBtn = document.getElementById('addBtn') as HTMLElement;

function addnum(n1:number, n2:number): number{
    return n1+n2

}

function onAdd(){
 let result= addnum(+num1.value, +num2.value)
 cl(result)

}

addBtn?.addEventListener('click', onAdd)


//1
interface Iuser{
    fname: string;
    lname: string;
    age: number;
    email:string;
    address:string;
    child?: Ichild[] | null
}

interface Ichild{
    fname: string;
    lname:string;
    age:number;
}

let user1: Iuser = {
    fname: "jhon",
    lname: "Doe",
    age: 40,
    email: "jd@gmail.com",
    address: "pune",
    child: [
{

    fname: "May",
    lname: "Doe",
    age: 12
},
{

    fname: "Jen",
    lname: "Doe",
    age: 10
}

    ]
}

let user2 : Iuser={
    fname: "Rushi",
    lname: "Bhujbal",
    age: 24,
    email: "sb@gmail.com",
    address: "Pune",
    child:null
}



//2
interface IStudent {
  name: string;
  age?: number;
  address: Iaddress | null
}


interface Iaddress{
    city: string;
    state: string;
    pincode: number;

}

let student1 : IStudent={
    name: 'Varsha',
    address: null,
}

let student2: IStudent={
    name: "Prashant",
    age: 24,
    address: {
        city: "Udgir",
        state: "Maharashtra",
        pincode: 442312,
    }
}



//4
interface Iemployee{
    id: number,
    name: string,
    company: Icompany
}

interface Icompany{
    name: string;
    location: string;
}

const employee: Iemployee = {
  id: 101,
  name: "Rahul",
  company: {
    name: "Google",
    location: "Bangalore"
  }
};




//5

interface ICompany{
    name: string;
    department: Idepartment
}


interface Idepartment{
    name: string;
    manager: Imanager;


}
interface Imanager{
    name: string;
    age?:number;
}


const company: ICompany = {
  name: "TCS",
  department: {
    name: "IT",
    manager: {
      name: "Amit",
     age:35,
    }
  }
};


//6
interface University{
    name:string;
    faculty: Ifaculty;
   
}

interface Ifaculty{
    name: string;
    teacher: Iteacher;
  
}
interface Iteacher{
    name: string;
    subject: string
}


const university: University = {
  name: "Mumbai University",
  faculty: {
    name: "Engineering",
    teacher: {
      name: "Rahul Sharma",
      subject: "TypeScript"
    }
  }
};