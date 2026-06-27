const departmentController = require("../controllers/departmentController");
const departmentService = require("../services/departmentService");

jest.mock("../services/departmentService");

describe("Department Controller", () => {

    let req;
    let res;

    beforeEach(() => {

        req = {
            body: {},
            params: {}
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test("Create Department Successfully", async () => {

        req.body = {
            departmentName: "HR"
        };

        departmentService.createDepartment.mockResolvedValue(req.body);

        await departmentController.createDepartment(req, res);

        expect(res.status).toHaveBeenCalledWith(201);

    });

    test("Get All Departments", async () => {

        departmentService.getAllDepartments.mockResolvedValue([
            {
                id: 1,
                departmentName: "HR"
            }
        ]);

        await departmentController.getAllDepartments(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Get Department By Id", async () => {

        req.params.id = 1;

        departmentService.getDepartmentById.mockResolvedValue({
            id: 1,
            departmentName: "HR"
        });

        await departmentController.getDepartmentById(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Department Not Found", async () => {

        req.params.id = 100;

        departmentService.getDepartmentById.mockResolvedValue(null);

        await departmentController.getDepartmentById(req, res);

        expect(res.status).toHaveBeenCalledWith(404);

    });

    test("Update Department", async () => {

        req.params.id = 1;

        req.body = {
            departmentName: "IT"
        };

        departmentService.updateDepartment.mockResolvedValue(req.body);

        await departmentController.updateDepartment(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Delete Department", async () => {

        req.params.id = 1;

        departmentService.deleteDepartment.mockResolvedValue(true);

        await departmentController.deleteDepartment(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

});