import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { PreventDefaultForm } from "@/components/prevent-default-form";
import { Label, TextInput, TextArea, Select } from "@/components/form-field";
import { basePath } from "@/lib/base-path";

const segments = [
	{
		title: "Students",
		body: "Find your people before you've figured out what you're building. Browse who else is starting something, and meet them before you commit to anything.",
	},
	{
		title: "Founders",
		body: "Post what you need, whether that's a technical cofounder or your first hire, and get matched to people by skill, not just who you already know.",
	},
	{
		title: "Startups",
		body: "Register once and stay visible. Your team, your progress, and your open roles reach the rest of the community, mentors and recruiters included.",
	},
	{
		title: "Organizations",
		body: "List your club or project next to every other UCLA builder, and reach members who are already looking for a place to plug in.",
	},
];

const responsibilities = [
	{
		title: "Plan events",
		body: "Mixers, fireside chats, and showcases that bring the community together.",
	},
	{
		title: "Run founder matching",
		body: "Pair students, skills, and ideas so new teams can start building.",
	},
	{
		title: "Shape programs",
		body: "Help design the workshops, mentorship, and resources the community runs on.",
	},
];

export default function Join() {
	return (
		<>
			<Hero
				image={{
					src: `${basePath}/ucla-bkgd.jpg`,
					alt: "UCLA campus",
				}}
				heading="Join the community"
			/>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-24">
				<Reveal>
					<p className="mb-12 max-w-[700px] text-[17px] leading-relaxed text-ink-soft">
						Bruin Startups is an exclusive community for UCLA&apos;s most
						driven students, founders, startups, and organizations. Member
						profiles, the startup registry, and open roles all live inside
						the member portal, built to help you find exactly who or what
						you&apos;re looking for.
					</p>
					<div className="grid grid-cols-1 gap-x-8 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
						{segments.map((s) => (
							<div key={s.title}>
								<h3 className="mb-2.5 font-display text-[18px] font-medium tracking-tight text-ink">
									{s.title}
								</h3>
								<p className="text-[14px] leading-relaxed text-ink-soft">
									{s.body}
								</p>
							</div>
						))}
					</div>
				</Reveal>
			</section>

			<section id="join" className="bg-panel py-16 sm:py-20">
				<div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-[1fr_520px] lg:gap-16">
					<Reveal>
						<h2 className="mb-4 text-2xl font-display font-medium tracking-tight text-ink">
							Get on the list
						</h2>
						<p className="mb-6 text-base leading-relaxed text-ink-soft">
							The portal is in the works. Tell us about yourself now,
							including what you&apos;re building or what you&apos;re
							looking for, and we&apos;ll have your profile ready as soon
							as sign-in goes live.
						</p>
					</Reveal>

					<Reveal delay={100}>
						<div className="border border-line bg-paper p-6 sm:p-10">
							<PreventDefaultForm className="flex flex-col gap-4.5">
								<div>
									<Label>Full name</Label>
									<TextInput type="text" placeholder="Jane Bruin" />
								</div>
								<div>
									<Label>UCLA email</Label>
									<TextInput
										type="email"
										placeholder="jbruin@g.ucla.edu"
									/>
								</div>
								<div>
									<Label>I am a...</Label>
									<Select defaultValue="">
										<option value="" disabled>
											Select one
										</option>
										<option value="student">Student</option>
										<option value="founder">Founder</option>
										<option value="startup">Startup</option>
										<option value="organization">
											Organization
										</option>
									</Select>
								</div>
								<div>
									<Label>
										What are you building, or what are you looking
										for?
									</Label>
									<TextArea
										placeholder="A cofounder, a project team, a startup idea, or just a place to start..."
										rows={4}
									/>
								</div>
								<button
									type="submit"
									className="mt-1.5 cursor-pointer border-none bg-accent px-6 py-3.5 text-[14.5px] font-semibold text-paper transition-opacity hover:opacity-85"
								>
									Get early access
								</button>
							</PreventDefaultForm>
						</div>
					</Reveal>
				</div>
			</section>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-24">
				<Reveal className="mb-12 max-w-[700px]">
					<h2 className="mb-4 text-[26px] font-display font-medium tracking-tight text-ink">
						Want to run it instead?
					</h2>
					<p className="text-[17px] leading-relaxed text-ink-soft">
						The Fall Intern Class is a selective quarter each fall for
						students who want hands-on experience running the
						organization. Membership in the community itself is just as
						selective, with applications reviewed year-round.
					</p>
				</Reveal>

				<div className="mb-16 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-line pt-10 sm:grid-cols-3">
					{responsibilities.map((r) => (
						<div key={r.title}>
							<h3 className="mb-2 text-lg font-display font-medium tracking-tight text-ink">
								{r.title}
							</h3>
							<p className="text-[14.5px] leading-relaxed text-ink-soft">
								{r.body}
							</p>
						</div>
					))}
				</div>
			</section>
		</>
	);
}
