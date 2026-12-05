// class student {
//     constructor(name,age,place,number){
//         this.name =name
//         this.age =age
//         this.place=place
//         this.number=number
//     }

// }

// const s1= new student("hari",20,"thiruvar",976744745876)

// console.log (s1) 
// console.log (s1.name)
// console.log (s1.age)
// console.log (s1.place)

// const model1 = new car("innova", 120, 2026 )

// console.log (model1)
// console.log ("initial", model1.speed)
// // console.log (model1.model)
// model1.increseSpeed()
// console.log ("1", model1.speed)
// model1.increseSpeed()
// console.log (model1.speed)
// console.log (car.TEACHER)

// const model2= new car ("hyndai",100,800000)

// console.log (model2)
// console.log ("initial", model2.speed)
// // console.log (model1.model)
// model2.increseSpeed()
// console.log ("1", model2.speed)
// model2.increseSpeed()
// console.log (model2.speed)
// console.log (car.TEACHER)


// class car{
//     constructor(  model, speed,rate) {
//         this.rate=rate
//         this.model=model
//         this.speed=speed
//     }
//    increseSpeed(){

//      this.speed+=100
//      console.log(this.speed)
//    } 
// }

// class sportsCar extends car{
//     constructor(adv, fea){
//         super("bmw", 200, "m4")
//         this.advancedFeatures = adv
//         this.features = fea
//     }
//     getTopSpeed(){
//         console.log("top speed: 1000m/s")
//     }
// }


// const sc1 = new sportsCar("high speed", "automatic");
// console.log(sc1.advancedFeatures)
// console.log(sc1.features)
// sc1.getTopSpeed()
// sc1.increseSpeed()
// console.log(sc1.model)




// class grandfather {
//     constructor(name, age) {
//         this.gname = name
//         this.gage = age

//     }
//     display(){
//         console.log (this.gname)
//         console.log(this.gage)
//     }
// }

// class parent extends grandfather{
//     constructor(name,age){
//         super("jason",89)
//         this.pname=name
//         this.page=age
//     }
//     display(){
//         console.log(this.pname)
//         console.log(this.page)
//     }

// }


// class son extends parent{
//     constructor(name,age){
//         super("andrus",35)
//         this.name=name
//         this.age=age
//     }
//     display(){
//         console.log(this.name)
//         console.log(this.age)
//     }

// }


// const s1=new son ("joe" ,18)
//   console.log( s1.name ,s1.age)
//   console.log(s1.gname,s1.gage )
//   console.log(s1.pname,s1.page)
//   s1.display()

class account {
    constructor(name, password, amount) {
        this.name=name
        this.password=password
        this.amount=amount
    }

    display() {
    console.log(this.name)
    console.log(this.password)
    console.log(this.amount)
}
}


const s7=new account( "marky",452316,5000)
console.log(s7.name,s7.password,s7.amount)


class premiumaccount extends account{
    constructor(name,lifeinsurance, transcationunlimited,framountfree ){
        this.name=name
        this.lifeinsurance=lifeinsurance
        this.transcationunlimited=transcationunlimited
        this.framountfree=framountfree
    }
    display(){
        console.log(this.name)
        console.log(this.lifeinsurance)
        console.log(this.transcationunlimited)
        console.log(this.framountfree)
    }
}


const s1=new account("sanjay",100,"free","free")
console.log(s1.name,s1.lifeinsurance,s1.transcationunlimited,s1.framountfree)



