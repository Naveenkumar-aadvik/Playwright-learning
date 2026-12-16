let fruits = ["apple", "orange","banana"]

for(let fruit of fruits){
    console.log(fruit)
}

for(let fruit in fruits){
    console.log(fruit)
}

fruits.forEach((fruit)=>{
    console.log(fruit)
})

for(let i=0;i<fruits.length;i++){
    console.log(fruits[i])
}