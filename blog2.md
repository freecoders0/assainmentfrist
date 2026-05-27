Title: any labeled a "type safety hole," and unknown the safer choice for handling unpredictable data

Introduction: typescript used to check data type . When we handled unknown data like api and other we can use 2 type of data types:
1.any
2.unknown
both used to store data .
Body :

1. any used as type safety hole , when we used any typescript will not check it type .
   for example : const data: any = "hasan"
   data.fixed(2)
   IN this code data is string .but if we use any . typescript will ignore it real type that gives error in applications .

2. unknown :
   when we used unknown type , in future if we need to used that data we need to check type
   const data :unknown = 56;
   if (typeof data ==="string"){
   data.uppercase()
   }
   if (typeof data === 'number'){
   data.tofixed(2)
   }

   it is best to store unknown data in safest way .

type narrowing : type narrowing means checking variable before using it .type script narrow type variable .

Conclusion: any labeled is type safety hole beacause it disabeld type checking and crate error and unknown is the safer choice for handling unpredictable data beacause it we can handled unknown data safest way .
