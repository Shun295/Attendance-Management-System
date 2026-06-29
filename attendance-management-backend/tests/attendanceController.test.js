const attendanceController = require("../controllers/attendanceController");
const attendanceService = require("../services/attendanceService");

//changes every function in attendanceService into a fake function.
jest.mock("../services/attendanceService");

describe("Attendance Controller", () => {

    let req;
    let res;

    beforeEach(() => {

        //normally express gives req.body,params,query..this is fake express req
        req = {
            body: {},
            params: {},
            query: {}
        };

        //fake express response
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
            header: jest.fn(),
            attachment: jest.fn(),
            send: jest.fn()
        };

    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test("Mark Attendance Successfully", async () => {

        req.body = {
            employeeId: 1,
            attendanceDate: "2026-06-27"
        };

        attendanceService.markAttendance.mockResolvedValue(req.body);

        await attendanceController.markAttendance(req, res);

        expect(res.status).toHaveBeenCalledWith(201);

    });

    test("Duplicate Attendance", async () => {

        attendanceService.markAttendance.mockRejectedValue(
            new Error("Attendance already marked for this employee today")
        );

        await attendanceController.markAttendance(req, res);

        expect(res.status).toHaveBeenCalledWith(400);

    });

    test("Get Attendance By Id", async () => {

        req.params.id = 1;

        attendanceService.getAttendanceById.mockResolvedValue({
            id: 1
        });

        await attendanceController.getAttendanceById(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Get All Attendance", async () => {

        attendanceService.getAllAttendance.mockResolvedValue({
            attendance: []
        });

        await attendanceController.getAllAttendance(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Update Attendance", async () => {

        req.params.id = 1;

        attendanceService.updateAttendance.mockResolvedValue({
            id: 1
        });

        await attendanceController.updateAttendance(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Delete Attendance", async () => {

        req.params.id = 1;

        attendanceService.deleteAttendance.mockResolvedValue(true);

        await attendanceController.deleteAttendance(req, res);

        expect(res.status).toHaveBeenCalledWith(200);

    });

    test("Export Attendance", async () => {

        attendanceService.exportAttendance.mockResolvedValue("csv data");

        await attendanceController.exportAttendance(req, res);

        expect(res.header).toHaveBeenCalled();

        expect(res.attachment).toHaveBeenCalled();

        expect(res.send).toHaveBeenCalledWith("csv data");

    });

});