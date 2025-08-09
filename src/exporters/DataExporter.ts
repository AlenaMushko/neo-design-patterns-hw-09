import { UserData } from "../data/UserData";

export abstract class DataExporter {
    protected data: UserData[] = [];
    protected result: string = "";

    public async export() {
        try {
            await this.load();
            this.transform();
            this.beforeRender();
            this.result = this.render();
            this.afterRender();
            this.save();
        } catch (error) {
            console.error("Error during export process:", error);
        }
    }

    protected async load() {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error(`Failed to fetch data: ${response.statusText}`);
        }
        const users = await response.json();
        this.data = users;
    }

    protected transform() {
        this.data = this.data
            .map(({ id, name, email, phone }) => ({ id, name, email, phone }))
            .sort((a, b) => a.name.localeCompare(b.name));
    }

    protected beforeRender() {
        // hook
    }

    protected afterRender() {
        // hook
    }

    protected abstract render(): string;
    protected abstract save(): void;
}
