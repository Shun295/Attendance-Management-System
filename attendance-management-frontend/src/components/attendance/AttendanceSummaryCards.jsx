function AttendanceSummaryCards({ summary }) {

    const cards = [

        {
            title: "Total Attendance",
            value: summary.totalAttendance,
            color: "primary",
            icon: "📋"
        },

        {
            title: "Present Today",
            value: summary.presentToday,
            color: "success",
            icon: "✅"
        },

        {
            title: "Absent Today",
            value: summary.absentToday,
            color: "danger",
            icon: "❌"
        },

        {
            title: "Half Day",
            value: summary.halfDay,
            color: "warning",
            icon: "🕒"
        },

        {
            title: "Attendance %",
            value: `${summary.attendancePercentage}%`,
            color: "info",
            icon: "📊"
        }

    ];

    return (

        <div className="row mb-4">

            {

                cards.map((card, index) => (

                    <div
                        className="col-lg-2 col-md-4 col-sm-6 mb-3"
                        key={index}
                    >

                        <div
                            className={`card border-${card.color} shadow h-100`}
                        >

                            <div className="card-body text-center">

                                <div
                                    style={{
                                        fontSize: "35px"
                                    }}
                                >

                                    {card.icon}

                                </div>

                                <h6
                                    className="mt-2 text-muted"
                                >

                                    {card.title}

                                </h6>

                                <h2
                                    className={`text-${card.color}`}
                                >

                                    {card.value}

                                </h2>

                            </div>

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default AttendanceSummaryCards;