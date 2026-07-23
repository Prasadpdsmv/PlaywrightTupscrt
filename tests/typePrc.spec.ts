
import{test} from '@playwright/test';

import { promises as fs } from "fs";

//import{ path } from 'path';

import * as path from 'path';

 

let data: string[]=['peas', 'ds', 'salary', 'department']

const filePath=path.join(process.cwd(), 'testData' , 'companyData.json');

//console.log(company)

test('types validations', async() =>{

    console.log("the value "+data.at(0));

    let firstName =data.at(1);

    console.log(firstName);

    console.log(firstName?.charAt(1))

    const readData= await fs.readFile(filePath, 'utf-8')

    console.log("the data tread from the file"+ readData);

    const json=JSON.parse(readData);
    const Company=json.company;


    console.log("the company names from json file "+ Company);

    console.log("the company details:  " +Company.id)

    console.log("the metadata values from json are:  "+json.metadata.createdBy);

    //console.log("the departmen value from the department arrray is "+company.departments.departmentId);

//    const department =company.departments;

    // the deepartment array contains of departrmets details  and and employees atrray

    //department details array 2 objects

    console.log("the type of department is:  "+typeof Company.departments)

    const departmentDetails1=Company.departments[0];
    const departmentDetails2=Company.departments[1];

    // get the employee details from 2 departments

    const employeeDetails1=departmentDetails1.employees[0];

    console.log("the id value of first employee details are : "+employeeDetails1.employeeId);
    console.log("the designation value of first employee details are : "+employeeDetails1.designation);
    console.log("the skills of first employee: "+ employeeDetails1.skills)
    
    console.log("the employee details from first jason object: "+ departmentDetails1.departmentId);  // expecting 10

    console.log("the employee details from first jason object:  "+ departmentDetails2.departmentId);// expecting 20


    // for xlsx install xlsx mpodule

    const skillsArray:any=employeeDetails1.skills;

    const skills=['java', 'css', 'html','oracle'];

    console.log(skills.filter(valuee => valuee.startsWith('j')));

    console.log(skills.map(deValue => deValue.toUpperCase()));

   
})
 const student={
        id:10,
        Sname:'prasad',
        class:'inter',
        school: 'govt'
    }
test('the object validations', {tag: '@objects'}, async({})=>{

    console.log('the name of student is : '+student.Sname);
    let nameValue='durga';

    console.log(nameValue);

    nameValue=nameValue.concat('vara maruhti ')
    console.log(nameValue);
    function namingFunction(tyupeName:string): string{

        console.log(`my name is ${tyupeName}`);

        return `my name is ${tyupeName}`;
    }
    const name=namingFunction('prasad');
    console.log(name)
})