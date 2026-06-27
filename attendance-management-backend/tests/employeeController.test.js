const employeeController = require("../controllers/employeeController");
const employeeService = require("../services/employeeService");

jest.mock("../services/employeeService");

describe("Employee Controller", () => {

    let req;
    let res;

    beforeEach(() => {

        req = {
            body: {},
            params: {},
            query: {}
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test("Create Employee Successfully", async () => {

        req.body = {
            employeeCode: "EMP001",
            name: "John"
        };

        employeeService.createEmployee.mockResolvedValue(req.body);

        await employeeController.createEmployee(req, res);

        expect(res.status).toHaveBeenCalledWith(201);

    });

    test("Get Employee By Id", async () => {

        req.params.id = 1;

        employeeService.getEmployeeById.mockResolvedValue({
            id: 1,
            name: "John"
        });

        await employeeController.getEmployeeById(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Employee Not Found", async () => {

        req.params.id = 100;

        employeeService.getEmployeeById.mockResolvedValue(null);

        await employeeController.getEmployeeById(req, res);

        expect(res.status).toHaveBeenCalledWith(404);

    });

    test("Get All Employees", async () => {

        employeeService.getAllEmployees.mockResolvedValue({
            employees: [],
            totalRecords: 0
        });

        await employeeController.getAllEmployees(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Update Employee", async () => {

        req.params.id = 1;

        req.body = {
            name: "Updated"
        };

        employeeService.updateEmployee.mockResolvedValue(req.body);

        await employeeController.updateEmployee(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Delete Employee", async () => {

        req.params.id = 1;

        employeeService.deleteEmployee.mockResolvedValue(true);

        await employeeController.deleteEmployee(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

});