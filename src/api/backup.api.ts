import api from "./axios";

export const downloadBackup = async () => {
    const response = await api.get("/backup", {
        responseType: "blob",
    });

    const blob = new Blob([response.data]);

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    // Try to preserve backend filename
    const disposition =
        response.headers["content-disposition"];

    let filename = `backup-${new Date()
        .toISOString()
        .slice(0, 10)}.zip`;

    if (disposition) {
        const match =
            disposition.match(/filename="?(.+?)"?$/);

        if (match) {
            filename = match[1];
        }
    }

    link.setAttribute("download", filename);

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.URL.revokeObjectURL(url);
};