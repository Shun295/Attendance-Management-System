const authController = require("../controllers/authController");
const authService = require("../services/authService");

jest.mock("../services/authService");

describe("Auth Controller", () => {

    let req;
    let res;

    beforeEach(() => {

        req = {
            body: {}
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

    });

    test("Register Admin Successfully", async () => {

        req.body = {
            username: "admin",
            password: "Admin@123"
        };

        authService.registerAdmin.mockResolvedValue({
            id: 1,
            username: "admin"
        });

        await authController.registerAdmin(req, res);

        expect(res.status).toHaveBeenCalledWith(201);

        expect(res.json).toHaveBeenCalledWith({
            success: true,
            message: "Admin Registered Successfully",
            data: {
                id: 1,
                username: "admin"
            }
        });

    });

    test("Register Admin Failed", async () => {

        req.body = {};

        authService.registerAdmin.mockRejectedValue(
            new Error("Username already exists")
        );

        await authController.registerAdmin(req, res);

        expect(res.status).toHaveBeenCalledWith(400);

    });

    test("Login Successfully", async () => {

        req.body = {
            username: "admin",
            password: "Admin@123"
        };

        authService.login.mockResolvedValue({
            token: "jwt-token"
        });

        await authController.login(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Invalid Login", async () => {

        authService.login.mockRejectedValue(
            new Error("Invalid Password")
        );

        await authController.login(req, res);

        expect(res.status).toHaveBeenCalledWith(401);

    });

});