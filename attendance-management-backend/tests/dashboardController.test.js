const dashboardController = require("../controllers/dashboardController");
const dashboardService = require("../services/dashboardService");

jest.mock("../services/dashboardService");

describe("Dashboard Controller", () => {

    let req;
    let res;

    beforeEach(() => {

        req = {};

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test("Get Dashboard Successfully", async () => {

        dashboardService.getDashboard.mockResolvedValue({

            totalEmployees: 10,
            activeEmployees: 8,
            presentToday: 6,
            absentToday: 2,
            departmentWiseCount: []

        });

        await dashboardController.getDashboard(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

        expect(res.json).toHaveBeenCalledWith({

            success: true,

            data: {

                totalEmployees: 10,
                activeEmployees: 8,
                presentToday: 6,
                absentToday: 2,
                departmentWiseCount: []

            }

        });

    });

    test("Dashboard Error", async () => {

        dashboardService.getDashboard.mockRejectedValue(
            new Error("Database Error")
        );

        await dashboardController.getDashboard(req, res);

        expect(res.status).toHaveBeenCalledWith(500);

        expect(res.json).toHaveBeenCalledWith({

            success: false,
            message: "Database Error"

        });

    });

});