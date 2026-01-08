export class Employee {
    employeeId: number;
    name: string;
    city: string;
    state: string;
    emailId: string;
    contactNumber: string;
    address: string;
    zipCode: string;

    constructor() {
        this.employeeId = 0;
        this.name = '';
        this.city = '';
        this.state = '';
        this.emailId = '';
        this.contactNumber = '';
        this.address = '';
        this.zipCode = '';
    }
}