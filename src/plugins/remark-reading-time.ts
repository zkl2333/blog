import { toString as mdastToString } from "mdast-util-to-string";

const CJK_CHAR_REGEX = /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g;
const LATIN_WORD_REGEX = /[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g;
const CJK_CHARS_PER_MINUTE = 450;
const LATIN_WORDS_PER_MINUTE = 225;

export function remarkReadingTime() {
	// @ts-expect-error:next-line
	return (tree, { data }) => {
		const textOnPage = mdastToString(tree);
		const cjkMatches = textOnPage.match(CJK_CHAR_REGEX);
		const cjkCount = cjkMatches ? cjkMatches.length : 0;

		const nonCjkText = textOnPage.replace(CJK_CHAR_REGEX, " ");
		const wordMatches = nonCjkText.match(LATIN_WORD_REGEX);
		const wordCount = wordMatches ? wordMatches.length : 0;

		const minutes = Math.max(
			1,
			Math.ceil(cjkCount / CJK_CHARS_PER_MINUTE + wordCount / LATIN_WORDS_PER_MINUTE),
		);
		data.astro.frontmatter.readingTime = `${minutes} min read`;
	};
}
