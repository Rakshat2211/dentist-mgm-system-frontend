import api from "./axios";

export const downloadBackup = async () => {
    const response = await api.get("/backup", {
        responseType: "blob",
    });

    const rawContentType =
        response.headers["content-type"];
    const contentType = Array.isArray(rawContentType)
        ? rawContentType[0] || "application/json"
        : String(rawContentType ?? "application/json");

    const blob = new Blob([response.data], {
        type: contentType,
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    const rawDisposition =
        response.headers["content-disposition"];
    const disposition = Array.isArray(rawDisposition)
        ? rawDisposition[0]
        : rawDisposition;

    let filename = `clinic-backup-${new Date()
        .toISOString()
        .slice(0, 10)}.json`;

    if (disposition) {
        const match =
            String(disposition).match(
                /filename="?(.+?)"?$/
            );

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

export const importBackup = async (file: File) => {
    const text = await file.text();
    const parsed = JSON.parse(text);

    return api.post("/backup/import", parsed);
};