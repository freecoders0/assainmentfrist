Title: Generics allow to build reusable components and functions that stay strictly typed regardless of the data structures passed in

Introduction: In typescript If I crate a function that returns whatever I input . For that I have to create boolean function , number function , string function . that's why we need generics to build reuseable components

Body : code : function Hello<T>{name:T}:T{

}

T is a placeholder filed in when we call the function

typescript filled placeholder when we call function .

if type input string it output also string

typescript benefit :

1. reauseable
2. type -safe
3. controllable

Conclusion:Using generics we can input anytype of code without type error .
