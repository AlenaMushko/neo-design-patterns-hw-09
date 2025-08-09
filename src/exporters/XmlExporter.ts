
import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname } from "path";

export class XmlExporter extends DataExporter {
    protected render(): string {
        const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>\n';
        const rootElement = '<users>\n';
        const closingRootElement = '</users>';

        const userElements = this.data.map(user => {
            return `  <user>\n` +
                   `    <id>${user.id}</id>\n` +
                   `    <name>${user.name}</name>\n` +
                   `    <email>${user.email}</email>\n` +
                   `    <phone>${user.phone}</phone>\n` +
                   `  </user>`;
        }).join('\n');

        return xmlHeader + rootElement + userElements + '\n' + closingRootElement;
    }

    protected afterRender(): void {
        this.result += `\n<!-- Exported on ${new Date().toISOString()} -->`;
    }

    protected save(): void {
        const path = "./dist/users.xml";
        if (!existsSync(dirname(path))) {
            mkdirSync(dirname(path), { recursive: true });
        }
        writeFileSync(path, this.result, "utf8");
    }
}
