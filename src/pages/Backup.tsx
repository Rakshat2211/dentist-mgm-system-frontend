import {
    Database,
    Download,
    Upload,
} from "lucide-react";
import { useRef, useState } from "react";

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
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const {
        downloadBackup,
        downloading,
        importBackup,
        restoring,
    } = useBackup();

    const handleBackup = async () => {
        try {
            await downloadBackup();
        } catch (err) {
            console.error(err);
        }
    };

    const handleRestore = async () => {
        if (!selectedFile) {
            return;
        }

        try {
            await importBackup(selectedFile);
            setSelectedFile(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
            alert("Backup restored successfully.");
        } catch (err) {
            console.error(err);
            alert("Restore failed. Please upload a valid clinic backup JSON file.");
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
                    your clinic database or restore
                    it from a previously exported JSON.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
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

                <Card className="dashboard-card max-w-2xl">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Upload className="h-5 w-5" />
                            Restore Backup
                        </CardTitle>

                        <CardDescription>
                            Import a previously exported
                            JSON backup to restore the
                            database data.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <label className="flex cursor-pointer flex-col items-start justify-center rounded-md border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600 transition hover:border-slate-400 hover:bg-slate-100">
                            <span className="mb-2 font-medium text-slate-700">
                                Select backup file
                            </span>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".json,application/json"
                                className="hidden"
                                onChange={(event) => {
                                    const file =
                                        event.target.files?.[0] ?? null;
                                    setSelectedFile(file);
                                }}
                            />
                            <span className="truncate">
                                {selectedFile
                                    ? selectedFile.name
                                    : "No file selected"}
                            </span>
                        </label>

                        <Button
                            onClick={handleRestore}
                            disabled={!selectedFile || restoring}
                        >
                            <Upload className="mr-2 h-4 w-4" />

                            {restoring
                                ? "Restoring..."
                                : "Import Backup"}
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}