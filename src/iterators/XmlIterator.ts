import { readFileSync } from "fs";
import { UserData } from "../data/UserData";
import { XMLParser } from "fast-xml-parser";

export class XmlIterator implements Iterable<UserData> {
    private data: UserData[];

    constructor(path: string) {
        const content = readFileSync(path, "utf-8");
        const xmlWithoutComments = content.replace(/<!--[\s\S]*?-->/g, "");
        const parser = new XMLParser({
            ignoreAttributes: true,       // атрибути не потрібні
            attributeNamePrefix: "",      // без префіксів для атрибутів
            trimValues: true,             // обрізаємо пробіли в текстових нодах
        });

        const parsed = parser.parse(xmlWithoutComments);
        const raw = parsed?.users?.user;
        const items = Array.isArray(raw) ? raw : raw ? [raw] : [];

        this.data = items
            .map((item: any): UserData | null => {
                const id = Number.parseInt(String(item?.id), 10);
                const name = String(item?.name ?? "");
                const email = String(item?.email ?? "");
                const phone = String(item?.phone ?? "");
                if (!Number.isFinite(id) || !name || !email || !phone) return null;
                return { id, name, email, phone };
            })
            .filter((u): u is UserData => u !== null);
    }

    *[Symbol.iterator](): Iterator<UserData> {
        for (const item of this.data) {
            yield item;
        }
    }
}
