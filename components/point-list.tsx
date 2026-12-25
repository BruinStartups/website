export const pointIcons = {
	edit: (
		<>
			<path d="M4 20h4L19 9l-4-4L4 16v4z" />
			<path d="M13.5 6.5l4 4" />
		</>
	),
	doc: (
		<>
			<path d="M7 3h7l4 4v14H7z" />
			<path d="M14 3v4h4" />
		</>
	),
	clock: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v5l3 2" />
		</>
	),
	calendar: (
		<>
			<rect x="4" y="5" width="16" height="15" rx="2" />
			<path d="M4 10h16M9 3v4M15 3v4" />
		</>
	),
	chat: <path d="M4 5h16v11H9l-5 4z" />,
	coin: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v10M9.5 9.5c0-1 1-1.5 2.5-1.5s2.5.5 2.5 1.5-1 1.3-2.5 1.5-2.5.5-2.5 1.5 1 1.5 2.5 1.5 2.5-.5 2.5-1.5" />
		</>
	),
	stage: (
		<>
			<path d="M4 4h16v11H4z" />
			<path d="M12 15v5M8 20h8" />
		</>
	),
	users: (
		<>
			<circle cx="9" cy="8" r="3" />
			<path d="M3 20c0-3 3-5 6-5s6 2 6 5" />
			<path d="M16 5a3 3 0 010 6M18 15c2 .5 3 2.5 3 5" />
		</>
	),
	flag: <path d="M5 21V4M5 4h12l-2 4 2 4H5" />,
};

export type PointIcon = keyof typeof pointIcons;

export function PointList({
	points,
	dark,
}: {
	points: { icon: PointIcon; text: string }[];
	dark: boolean;
}) {
	return (
		<ul className="mt-7 flex flex-col justify-end gap-4 lg:min-h-[170px]">
			{points.map((pt) => (
				<li
					key={pt.text}
					className="flex items-center gap-3.5 text-[18px] leading-snug font-medium sm:text-[19px]"
				>
					<span
						className={`flex h-9 w-9 flex-none items-center justify-center rounded-full ${
							dark ? "bg-paper/15" : "bg-ink/8"
						}`}
					>
						<svg
							viewBox="0 0 24 24"
							className="h-[18px] w-[18px]"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.7"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							{pointIcons[pt.icon]}
						</svg>
					</span>
					{pt.text}
				</li>
			))}
		</ul>
	);
}
