class Employee {
    #name;
    #cpf;
    #baseSalary;

    constructor(name, cpf, baseSalary) {
        this.#validateName(name);
        this.#validateSalary(baseSalary);
        this.#validateCpf(cpf);

        this.#name = name;
        this.#cpf = cpf;
        this.#baseSalary = baseSalary;
    }
    
    // Getters

    get name() {
        return this.#name
    }

    get cpf() {
        return this.#cpf
    }
    
    get baseSalary() {
        return this.#baseSalary
    }

    

    // Methods

    calculateTotalSalary() {
        return this.#baseSalary
    }

    showSummary() {
        return `Name: ${this.#name} | Role: ${this.constructor.name} | Total Salary: $${this.calculateTotalSalary()}`
    }

    #validateName(name) {
        if(name.trim().length < 3 || typeof name !== "string") {
            throw new Error("Error. Enter a valid name (3 or more characters).")
        }
    }

    #validateSalary(salary) {
        if (salary < 1000 || !Number.isFinite(salary)) {
            throw new Error("Error. Enter a number greater than $1000 for the salary.")
        }
    }

    #validateCpf(cpf) {
        if (!Number.isFinite(cpf) || String(cpf).length !== 11 ) throw new Error("Error. Enter a valid CPF with only 11 numbers.")
    }
}





class Developer extends Employee {
    #language;
    #level;
    #levels = ["Junior", "Pleno", "Senior"];

    constructor(name, cpf, baseSalary, language, level) {
        
        super(name, cpf, baseSalary);
        this.#validateLevel(level);
        this.#language = language;
        this.#level = level;
    }

    calculateTotalSalary() {
        switch(this.#level) {
            case 'Junior':
                return this.baseSalary
                break
            case 'Pleno':
                const plenoBonus = this.baseSalary / 100 * 15;
                return this.baseSalary + plenoBonus
                break
            case 'Senior':
                const seniorBonus = this.baseSalary / 100 * 30;
                return this.baseSalary + seniorBonus
        }
    }
    #validateLevel(level) {
        if (!this.#levels.includes(level)) {
            throw new Error("Please select a valid level: Junior, Pleno or Senior")
        } 
    }
}


class Manager extends Employee {
    #team = [];
    constructor(name, cpf, baseSalary, fixedBonus) {
        super(name, cpf, baseSalary);
        this.fixedBonus = fixedBonus;
    }

    calculateTotalSalary() {
        return this.baseSalary + this.fixedBonus + (this.#team.length * 250)
    }

    showSummary() {
        return super.showSummary() + ` | Team: ${this.#team.length} people`
    }

    addMember(employee) {
        if (employee instanceof Employee && employee.name !== this.name) {
            this.#team.push(employee);
        }
    }
}


const tulio = new Developer('Tulio', 12345678911, 1000, 'Python', 'Junior');
const ryan = new Developer("Ryan", 11111111111, 1500, 'JS', 'Senior');
const souza = new Manager("Souza", 22222222222, 2000, 400);


souza.addMember(tulio);
souza.addMember(ryan);
souza.addMember(souza);
console.log(tulio.showSummary())
console.log(ryan.showSummary())
console.log(souza.showSummary())



