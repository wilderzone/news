const input = './posts';
const outputPath = './feed';
const output = `${outputPath}/feed.json`;

type Frontmatter = Record<string, string>;
type Post = Frontmatter & { description: string; };

function extractDescription(document: string): string {
	return document
		.split(/---\n/)
		.at(-1)
		?.trim() || '';
}

function extractFrontmatter(document: string): string {
	const pattern = /---[\s]+(\w+\:\s+[^\n]+\n)+---/;
	return document.match(pattern)?.at(0) ?? '';
}

function parseFrontmatter(matter: string): Frontmatter {
	const pattern = /(?<key>\w+)\:\s+(?<value>[^\n]+)/g;
	const matches = matter.matchAll(pattern);
	const entries: Record<string, string> = {};
	for (const match of matches) {
		if (!match.groups) continue;
		let value = match.groups.value;
		if (value.startsWith('"') && value.endsWith('"')) {
			value = value.slice(1, -1);
		}
		entries[match.groups.key] = value;
	}
	return entries;
}

/** Build the `feed.json` file from the Markdown files in the `/posts` directory. */
async function build(): Promise<void> {
	// Read all files in the input directory.
	const files = new Array<string>();
	for await (const entry of Deno.readDir(input)) {
		if (entry.isFile && entry.name.endsWith('.md')) {
			const path = `${input}/${entry.name}`;
			const content = (await Deno.readTextFile(path))
				.replace(/\r\n/g, '\n')
				.replace(/\r/g, '\n');
			files.push(content);
		}
	}

	// Convert the markdown into JSON.
	const posts = files.map(file => {
		const description = extractDescription(file);
		const frontmatter = extractFrontmatter(file);
		const post: Post = {
			...parseFrontmatter(frontmatter),
			description
		};
		return post;
	});
	posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

	// Write to the output file.
	await Deno.mkdir(outputPath, { recursive: true });
	await Deno.writeTextFile(output, JSON.stringify(posts));
}
build();
