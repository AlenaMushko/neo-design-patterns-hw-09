import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
    private data: UserData[];

    constructor(path: string) {
        const fileContent = readFileSync(path, "utf-8");
        this.data = this.parseCsv(fileContent);
    }

    private parseCsv(content: string): UserData[] {
        const lines = content.split("\n").filter(line => line.trim() !== "");
        const rows = lines.slice(1);

        return rows.map(row => {
            const [id, name, email, phone] = row.split(",");
            return {
                id: parseInt(id.trim(), 10),
                name: name.trim(),
                email: email.trim(),
                phone: phone.trim()
            }
        });
    }

    *[Symbol.iterator](): Iterator<UserData> {
        for (const item of this.data) {
            yield item;
        }
    }
}
