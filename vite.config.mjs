import { defineConfig } from "vite";
import path from "node:path";
import fs from "node:fs";

const root = path.resolve(__dirname);
function getEntries(directories) {
    const entries = {};
    function scan(directory) {
        const files = fs.readdirSync(directory, { withFileTypes: true });
        for (const file of files) {
            const fullPath = path.join(directory, file.name);
            if (file.isDirectory()) {
                scan(fullPath);
            } else if (file.name.endsWith(".html")) {
                const relative = path.relative(root, fullPath);
                const name = relative.replace(/\.html$/, "");
                entries[name] = fullPath;
            }
        }
    }
    for (const directory of directories) {
        scan(path.resolve(root, directory));
    }
    return entries;
}

const pages = {
    main: path.resolve(__dirname, "./index.html"),
    ...getEntries([
        "src/projects",
    ])
};

export default defineConfig({
    base: "/DomzWeb-projects/",
    build: {
        emptyOutDir: true,
        rolldownOptions: { input: pages }
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
            "@assets": path.resolve(__dirname, "./src/assets"),
            "@components": path.resolve(__dirname, "./src/components"),
            "@projects": path.resolve(__dirname, "./src/projects"),
            "@styles": path.resolve(__dirname, "./src/styles"),
            "@utils": path.resolve(__dirname, "./src/utilities"),
        }
    }
});