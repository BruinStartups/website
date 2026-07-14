import { PreventDefaultForm } from "@/components/prevent-default-form";
import { Label, TextInput, TextArea } from "@/components/form-field";

const steps = [
	{
		n: "1",
		title: "Fill out the form",
		body: "Tell us a bit about yourself. No experience or startup idea required.",
	},
	{
		n: "2",
		title: "Attend a general meeting",
		body: "Meet the community and see what a quarter of programming looks like.",
	},
	{
		n: "3",
		title: "Get involved",
		body: "Join a project team, attend workshops, or find a mentor, at your own pace.",
	},
];

const timeline = [
	{
		n: "01",
		title: "Info Session",
		date: "Thu, Sept 24",
		body: "Come hear about what we do, meet current members, and get an overview of the process ahead.",
	},
	{
		n: "02",
		title: "Application",
		date: "Sept 24 – Oct 3",
		body: "Submit the membership interest form above. It takes about ten minutes, and no resume is required.",
	},
	{
		n: "03",
		title: "Professional Night",
		date: "Tue, Oct 6",
		badge: "Invite Only",
		body: "Selected applicants meet the exec board and current members in a casual, low-pressure setting.",
	},
	{
		n: "04",
		title: "Coffee Chats",
		date: "Oct 8 – Oct 10",
		badge: "Invite Only",
		body: "One-on-one conversations with current members to get to know you beyond the application.",
	},
	{
		n: "05",
		title: "Interview Round",
		date: "Oct 13 – Oct 15",
		body: "A short interview with two members focused on fit, motivation, and how you think through problems.",
	},
	{
		n: "06",
		title: "Final Decisions",
		date: "Fri, Oct 17",
		body: "Offers go out by email. If you're admitted, welcome to Bruin Startups.",
	},
];

export default function Join() {
	return (
		<>
		<section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 pt-16 pb-14 sm:px-10 sm:pt-22 sm:pb-17.5 lg:grid-cols-2 lg:gap-16">
			<div>
				<h1 className="mb-5 text-pretty text-[30px] leading-[1.2] font-serif font-normal tracking-tight text-ink sm:text-[38px] sm:leading-[1.15]">
					Start building with us.
				</h1>
				<p className="mb-9 text-base leading-relaxed text-ink-secondary">
					Open to every UCLA student, regardless of major or experience. No
					startup idea required, just curiosity about entrepreneurship.
				</p>
				<div className="flex flex-col gap-5">
					{steps.map((s) => (
						<div
							key={s.n}
							className="flex gap-4 border-t border-border pt-4.5"
						>
							<div className="w-5 flex-none text-[13px] font-bold text-ink-faint">
								{s.n}
							</div>
							<div>
								<h3 className="mb-1 text-[15px] font-serif font-normal tracking-tight text-ink">
									{s.title}
								</h3>
								<p className="text-[13.5px] leading-relaxed text-ink-muted">
									{s.body}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>

			<div className="border border-border bg-surface p-6 sm:p-10">
				<h2 className="mb-6 text-lg font-serif font-normal tracking-tight text-ink">
					Membership Interest Form
				</h2>
				<PreventDefaultForm className="flex flex-col gap-4.5">
					<div>
						<Label>Full Name</Label>
						<TextInput type="text" placeholder="Jane Bruin" />
					</div>
					<div>
						<Label>UCLA Email</Label>
						<TextInput type="email" placeholder="jbruin@g.ucla.edu" />
					</div>
					<div>
						<Label>Major &amp; Year</Label>
						<TextInput
							type="text"
							placeholder="Computer Science, 2nd Year"
						/>
					</div>
					<div>
						<Label>What draws you to Bruin Startups?</Label>
						<TextArea
							placeholder="Tell us a bit about yourself..."
							rows={4}
						/>
					</div>
					<button
						type="submit"
						className="mt-1.5 cursor-pointer border-none bg-ink px-6 py-3.5 text-[14.5px] font-bold text-bg transition-opacity hover:opacity-85"
					>
						Submit Application
					</button>
				</PreventDefaultForm>
			</div>
		</section>

		<section className="mx-auto max-w-[1280px] px-6 pb-16 sm:px-10 sm:pb-25">
			<h2 className="mb-11 border-b border-border pb-5 text-[28px] font-serif font-normal tracking-tight text-ink">
				How recruitment works.
			</h2>
			<div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
				{timeline.map((s) => (
					<div key={s.n} className="border-t border-border pt-5">
						<div className="mb-3 flex items-center justify-between gap-3">
							<span className="text-[13px] font-bold text-ink-faint">
								{s.n}
							</span>
							<span className="text-[12px] font-semibold text-ink-muted">
								{s.date}
							</span>
						</div>
						<h3 className="mb-1.5 flex flex-wrap items-center gap-2 text-[17px] font-serif font-normal tracking-tight text-ink">
							{s.title}
							{s.badge && (
								<span className="border border-border px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-ink-faint uppercase">
									{s.badge}
								</span>
							)}
						</h3>
						<p className="text-[13.5px] leading-relaxed text-ink-muted">
							{s.body}
						</p>
					</div>
				))}
			</div>
			<p className="mt-9 text-sm text-ink-faint">
				Dates shown are for Fall 2026 recruitment and subject to change.
				Exact times and locations are emailed to applicants ahead of each
				step.
			</p>
		</section>
		</>
	);
}
