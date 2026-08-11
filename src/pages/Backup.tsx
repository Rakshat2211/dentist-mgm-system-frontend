import {
    Database,
    Download,
} from "lucide-react";

import { useBackup } from "@/hooks/useBackup";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Backup() {
    const {
        downloadBackup,
        downloading,
    } = useBackup();

    const handleBackup = async () => {
        try {
            await downloadBackup();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="page">
            <div>
                <h1 className="page-title">
                    Backup & Restore
                </h1>

                <p className="page-subtitle">
                    Download a complete backup of
                    your clinic database.
                </p>
            </div>

            <Card className="dashboard-card max-w-2xl">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Database className="h-5 w-5" />
                        Database Backup
                    </CardTitle>

                    <CardDescription>
                        Generate and download the
                        latest backup of all
                        patients, appointments,
                        bills and users.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <Button
                        onClick={handleBackup}
                        disabled={downloading}
                    >
                        <Download className="mr-2 h-4 w-4" />

                        {downloading
                            ? "Preparing Backup..."
                            : "Download Backup"}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}