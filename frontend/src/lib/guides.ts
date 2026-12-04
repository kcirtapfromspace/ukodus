export const solvingGuides = [
	{ href: '/how-to-play/', label: 'How to play' },
	{ href: '/techniques/', label: 'Techniques' },
	{ href: '/difficulty/', label: 'Difficulty' }
];

export function isSolvingGuide(path: string): boolean {
	return solvingGuides.some(guide => guide.href === path);
}
