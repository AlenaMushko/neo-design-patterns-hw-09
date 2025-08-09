import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname } from "path";

export class CsvExporter extends DataExporter {
    protected render(): string {
        const headers = "id,name,email,phone";
        const rows = this.data.map(user =>
            `${user.id},${user.name},${user.email},${user.phone}`
        ).join("\n");
        return `${headers}\n${rows}`;
    }

    protected save(): void {
        const path = "./dist/users.csv";
        if (!existsSync(dirname(path))) {
            mkdirSync(dirname(path), { recursive: true });
        }
        writeFileSync(path, this.result);
    }
}
