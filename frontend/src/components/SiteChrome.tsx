import type { ReactNode } from "react";
import { Icon } from "./Icon";

export const REPO_URL = "https://github.com/DanteDeLordran/sorry-not-hired";
const AUTHOR_URL = "https://github.com/DanteDeLordran";

// The "Hard no" stamp from favicon.svg, cropped to the stamp. The letters are
// Archivo Condensed Black outlines, so the mark needs no web font.
const STAMP_LETTERS =
	"M15.84 44.21 13.36 24.07 18.64 23.42 22.75 29.47Q22.93 29.77 23.2 30.14Q23.47 30.52 23.74 30.92Q24.02 31.33 24.21 31.71L24.35 31.67Q24.26 31.04 24.19 30.42Q24.11 29.8 24.05 29.31L23.26 22.85L28.66 22.19L31.13 42.33L25.85 42.98L21.45 36.66Q21.09 36.1 20.81 35.56Q20.52 35.02 20.25 34.51L20.11 34.55Q20.19 35.12 20.26 35.72Q20.33 36.31 20.39 36.79L21.22 43.55ZM42.2 41.33Q39.41 41.67 37.39 40.81Q35.38 39.94 34.13 37.75Q32.89 35.56 32.44 31.95Q32 28.32 32.68 25.9Q33.35 23.48 35.1 22.15Q36.85 20.83 39.64 20.48Q42.44 20.14 44.46 21Q46.49 21.86 47.72 24.05Q48.95 26.24 49.4 29.86Q49.84 33.48 49.18 35.91Q48.51 38.33 46.75 39.66Q45 40.98 42.2 41.33ZM41.62 36.65Q42.39 36.56 42.86 36.21Q43.33 35.86 43.57 35.29Q43.8 34.73 43.84 33.96Q43.87 33.2 43.76 32.29L43.34 28.87Q43.23 27.97 43.01 27.24Q42.79 26.52 42.43 26.02Q42.06 25.52 41.52 25.29Q40.98 25.07 40.21 25.16Q39.45 25.25 38.97 25.6Q38.5 25.96 38.27 26.53Q38.04 27.1 38.01 27.86Q37.97 28.61 38.08 29.52L38.5 32.93Q38.61 33.84 38.83 34.58Q39.05 35.31 39.41 35.8Q39.77 36.29 40.31 36.52Q40.86 36.74 41.62 36.65Z";

function BrandMark() {
	return (
		<svg
			className="brand-mark"
			viewBox="0 10 64 44"
			width="41"
			height="28"
			aria-hidden="true"
			focusable="false"
		>
			<rect
				x="5"
				y="13.5"
				width="54"
				height="37"
				transform="rotate(-7 32 32)"
				fill="none"
				stroke="currentColor"
				strokeWidth="5.5"
			/>
			<path fill="currentColor" d={STAMP_LETTERS} />
		</svg>
	);
}

export function Masthead({ children }: { children?: ReactNode }) {
	return (
		<header className="masthead">
			<a className="wordmark" href="/" aria-label="Sorry, not hired. Home">
				<BrandMark />
				<span>
					sorry, not hired<span className="wordmark-period">.</span>
				</span>
			</a>
			{children}
		</header>
	);
}

export function Colophon() {
	return (
		<footer className="colophon">
			<span>Acme Corp. and Karen are fictional.</span>
			<a
				className="external-link"
				href={AUTHOR_URL}
				target="_blank"
				rel="noopener noreferrer"
			>
				Made by DanteDeLordran <Icon name="arrow" />
			</a>
		</footer>
	);
}
