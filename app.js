"use strict";
const cl = console.log;
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const addBtn = document.getElementById('addBtn');
function addnum(n1, n2) {
    return n1 + n2;
}
function onAdd() {
    let result = addnum(+num1.value, +num2.value);
    cl(result);
}
addBtn?.addEventListener('click', onAdd);
let user1 = {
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
};
let user2 = {
    fname: "Rushi",
    lname: "Bhujbal",
    age: 24,
    email: "sb@gmail.com",
    address: "Pune",
    child: null
};
let student1 = {
    name: 'Varsha',
    address: null,
};
let student2 = {
    name: "Prashant",
    age: 24,
    address: {
        city: "Udgir",
        state: "Maharashtra",
        pincode: 442312,
    }
};
const employee = {
    id: 101,
    name: "Rahul",
    company: {
        name: "Google",
        location: "Bangalore"
    }
};
const company = {
    name: "TCS",
    department: {
        name: "IT",
        manager: {
            name: "Amit",
            age: 35,
        }
    }
};
const university = {
    name: "Mumbai University",
    faculty: {
        name: "Engineering",
        teacher: {
            name: "Rahul Sharma",
            subject: "TypeScript"
        }
    }
};
