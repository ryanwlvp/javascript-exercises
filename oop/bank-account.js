class BankAccount {
    #owner;
    #password;
    #balance = 0;
    #blocked = false;
    #failedAttempts = 0;

    constructor(owner, password, balance) {
        this.#owner = owner;

        this.#password = password;

        this.#balance = balance;
    } 
    
    // Getters

    get owner() {
        console.log(this.#owner)
    }

    get isBlocked() {
        const status = (this.#blocked) ? "Your account is blocked" : "Your account is not blocked";
        console.log(status);
    }

    get balance() {
        console.log(this.#balance);
    }

    get profile() {
        console.log(`Name: ${this.#owner} | Balance: $${this.#balance} | Blocked: ${this.#blocked}`);
        
    }

    // Setters

    

    set password(password) {
        if (String(password).length > 3) {
            this.#password = password;
        } else {
            throw new RangeError("The password must have 4 or more characters");
        }
    }

    
    

    // Methods
    verifyIsNumber(number) {
        if (typeof(number) === 'number') {
            return true
        }
    }

    #validatePassword(password) {
        if (this.#blocked) throw new Error ("Your account is blocked. Use the Master Password to unblock.");

        if (password !== this.#password) {
            this.#failedAttempts += 1;
            console.log(`Invalid password.`);

        if (this.#failedAttempts === 3) {
                this.#blocked = true;
            }
        

        } else {
            this.#failedAttempts = 0;
            return true
        }
    }

    deposit(value) {
        if (value <= 0 || !this.verifyIsNumber(value)) throw new Error("Enter a positive number to deposit");
        this.#balance += value;
        console.log(`You deposited $${value} into ${this.#owner}'s account!`);
    }

    withdraw(value, password) {
        if (value <= 0 || !this.verifyIsNumber(value)) throw new Error("Enter a positive number for withdraw.");

        if (value > this.#balance) throw new Error ("Your account balance is less than the withdrawal amount.");

        this.#validatePassword(password);
        
        if (value > 0 && value <= this.#balance && password === this.#password) {
            this.#balance -= value;
            console.log(`Successful withdraw! New balance: $${this.#balance}`);
            return
        }
    }

    unlock(masterPassword) {
        if (this.#blocked === false) {
            console.log("Your account is not blocked!");
            return
        }
        if (masterPassword ===  'ADMIN123') {
            this.#blocked = false;
            this.#failedAttempts = 0;
            console.log("Your account has been unblocked!");
        } else {
            throw new Error("Invalid master password!");
        }
    }

}

const user = new BankAccount("Tulio", 1234, 5);

user.owner = "Ryan"
user.balance = 1000
user.isBlocked = true   

user.profile






