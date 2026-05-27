function filterEvenNumbers(x: number[]) {
    const res:number[] = []
    x.forEach(element => {
        if (element % 2 === 0) {
            res.push(element)
        }
        
        
    });
    return res

}


function reverseString(va:string) {
    const reverse = va.split('').reverse().join('')
    return reverse
}



type StringOrNumber  = string | number

function checkType (son: StringOrNumber) {
    
    if (typeof son === 'string') {
        return "String"
        
    } else {
        return "Number"
    }
    
}







function getIntersection(arr1: number[], arr2:number[]) {
    const res: number[] = []
    arr1.forEach(element => {
        if (arr2.includes(element)  ) {
            res.push(element)
        }
    });
    return res
}




class Person{
    name: string;
    age: number
    constructor(name: string, age: number) {
        this.name = name,
            this.age = age
        
    }

}

class Student extends Person{
    grade: string
  constructor(name: string , age: number ,grade: string) {
      super(name, age);
      this.grade = grade;
    
    }
    
    getDetails(){
       return( `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}` )
   }
  
}



function getProperty  <o , k extends keyof o > (obj: o, ke: k) {
    return obj[ke]
}



interface Book {
    title: string,
    author: string,
    publishedYear: number
    isRead?: boolean
}

function toggleReadStatus(object: Book) {

    object.isRead= true
    
    return object
    
}




