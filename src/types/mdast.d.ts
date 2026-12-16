import type { Properties } from "hast";

declare module "mdast" {
	interface Data {
		hName?: string | undefined;
		hProperties?: Properties | undefined;
	}
}
