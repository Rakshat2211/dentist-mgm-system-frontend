export interface DashboardData {
    stats: {
        totalPatients: number;
        todayAppointments: number;
        totalRevenue: number;
    };

    todayAppointments: {
        _id: string;
        patientName: string;
        time: string;
        purpose: string;
    }[];

    recentPatients: {
        _id: string;
        name: string;
    }[];

    revenue: {
        today: number;
        pending: number;
        completedBills: number;
        month: number;
    };
}