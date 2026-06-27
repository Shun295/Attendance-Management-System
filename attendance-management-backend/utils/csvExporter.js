const { Parser } = require("json2csv");

const exportToCSV = (data) => {
    const fields = [
        "employeeId",
        "attendanceDate",
        "checkInTime",
        "checkOutTime",
        "attendanceStatus"
    ];

    const parser = new Parser({ fields });

    return parser.parse(data);
};

module.exports = exportToCSV;