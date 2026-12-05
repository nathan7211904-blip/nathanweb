class account{
    #name;
    #accountnumber;
    #accountbalance
    #savingsamount;
    #extraamount;
    #bankbalance;
  constructor(name,accountnumber,accountbalance,savingsamount,extraamount,bankbalance){
            this.#name=name
            this.#accountnumber=accountnumber
            this.#accountbalance=accountbalance
            this.#savingsamount=savingsamount
            this.#extraamount=extraamount
            this.#bankbalance=bankbalance
  }
  #boiling(){
    console.log("boiling");
  }
  #addingSuger(){
    console.log("adding suger");
  }

  orderTea(){
    this.#boiling()
    this.#addingSuger()

    console.log("tea ready");
  }
  getName(){
    console.log(this.#name);
    console.log(this.#accountnumber);
    console.log(this.#accountbalance);
    console.log(this.#savingsamount);
    console.log(this.#extraamount);
    console.log(this.#bankbalance);
  }
 
      display(){
        console.log(this.name)
        console.log(this.accountnumber)
        console.log(this.accountbalance)
        console.log(this.savingsamount)
        console.log(this.extraamount)
        console.log(this.bankbalance)

      }
}

const s1 = new account ("arun",45133248143,120000,200,1000,4000)
console.log(s1.name,s1.accountnumber,s1.savingsamount,s1.extraamount,s1.bankbalance) 

s1.getName()
s1.orderTea()

const a = {
    "name": "arun",
    "age": 22,
    "gender": "male"
}
