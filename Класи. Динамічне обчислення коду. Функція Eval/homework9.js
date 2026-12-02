// // # 1

// class Person
// {
//     firstname;
//     lastname;

//     get fullName()
//     {
//         return `${this.firstname} ${this.lastname}`
//     }

//     set fullName(value)
//     {
//         let split = value.split(" ");
//         this.firstname = split[0];
//         this.lastname = split[1];
//     }
// }

// let test = new Person();

// test.fullName = "Micheal Jackson";

// console.log(test.fullName);

// // # 2

// class BankAccount
// {
//     #balance = 0;

//     deposit(amount) {
//         this.#balance += amount;
//     }
//     withdraw(amount)
//     {
//         if (this.#balance - amount > 0) {
//             this.#balance -= amount;
//         }
//     }

//     getBalance()
//     {
//         return this.#balance
//     }
// }

// let test = new BankAccount;

// // test.#balance = 100 <- error

// test.deposit(100);
// test.withdraw(100);
// console.log(test.getBalance());

// // # 3

// class User
// {
//     static createdUsers = 1;
//     id;
//     username;

//     constructor(name = "")
//     {
//         this.id = User.createdUsers++;
//         this.username = name;
//     }

//     getInfo() {
//         return(this.id)
//     }
// }

// let test1 = new User();
// let test2 = new User();
// let test3 = new User();
// let test4 = new User();
// let test5 = new User();

// let tests = [test1,test2,test3,test4,test5];

// for (const item of tests) {
//     console.log(item);
    
// }