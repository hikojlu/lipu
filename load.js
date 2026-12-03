async function loadDictionary() {
    const response = await fetch("./dictionary.json");
    if (!response.ok) throw new Error(`Could not load dictionary: ${response.status}`);

    const entries = await response.json();
    const container = document.querySelector("#dictionary");

    for (const entry of entries) {
        const wrapper = document.createElement("div");
        wrapper.className = "blob dict-entry";

        const heading = document.createElement("h2");
        heading.id = entry.word;

        const link = document.createElement("a");
        link.className = "dict-word";
        link.href = `#${entry.word}`;
        link.textContent = entry.word;

        heading.append(link);
        wrapper.append(heading);

        entry.content.forEach((item, index) => {
            const block = document.createElement("div");
            block.className = `dict-${item.type}`;

            const lines = item.text.split(/<br\s*\/?>/i);
            lines.forEach((line, lineIndex) => {
                block.append(document.createTextNode(line));
                if (lineIndex < lines.length - 1) {
                    block.append(document.createElement("br"));
                }
            });

            block.append(document.createElement("br"));

            wrapper.append(block);
        });

        container.append(wrapper);
    }
}
loadDictionary().catch(console.error)