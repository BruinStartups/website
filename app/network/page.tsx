import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { CtaSection, LightButton } from "@/components/cta-section";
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
		body: "Register once and stay visible. Your team, your progress, and your open roles reach the rest of the network, mentors and recruiters included.",
	},
	{
		title: "Organizations",
		body: "List your club or project next to every other UCLA builder, and reach members who are already looking for a place to plug in.",
	},
];

const inside = [
	{
		title: "Member profiles",
		body: "Every person in the network, searchable by skill, major, and what they're looking for next.",
	},
	{
		title: "Startup registry",
		body: "Every UCLA-affiliated startup, who's behind it, and how to reach them.",
	},
	{
		title: "Open roles",
		body: "Cofounder searches, internships, and jobs, posted directly by the members and startups looking for them.",
	},
];

export default function Network() {
	return (
		<>
			<Hero
				image={{
					src: `${basePath}/ucla-bkgd.jpg`,
					alt: "UCLA campus",
				}}
				heading="Every UCLA founder, startup, and opportunity in one place."
			/>

			<section className="mx-auto max-w-[1280px] px-6 pt-16 pb-16 sm:px-10 sm:pt-22 sm:pb-20">
				<Reveal>
					<p className="max-w-[700px] text-[17px] leading-relaxed text-ink-secondary">
						Bruin Startups is the one network for every UCLA student,
						founder, startup, and organization, whether you&apos;re
						already building or just getting curious. Member profiles,
						the startup registry, and open roles all live inside the
						member portal. This page is where you find out what that&apos;s
						worth to you, and get on the list before it opens.
					</p>
				</Reveal>
			</section>

			<section className="bg-surface px-6 py-16 sm:px-10 sm:py-24">
				<div className="mx-auto max-w-[1280px]">
					<Reveal>
						<div className="mb-10 max-w-[560px]">
							<h2 className="mb-5 text-[34px] leading-[1.08] font-serif font-normal tracking-tight text-ink sm:text-[42px]">
								Who it&apos;s for
							</h2>
							<p className="text-[17px] leading-relaxed text-ink-secondary">
								Everyone gets something different out of being here.
							</p>
						</div>
						<div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
							{segments.map((s) => (
								<div key={s.title} className="bg-bg p-7">
									<h3 className="mb-2.5 font-serif text-[19px] font-normal tracking-tight text-ink">
										{s.title}
									</h3>
									<p className="text-[14px] leading-relaxed text-ink-secondary">
										{s.body}
									</p>
								</div>
							))}
						</div>
					</Reveal>
				</div>
			</section>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-24">
				<Reveal>
					<div className="mb-10 max-w-[560px]">
						<h2 className="mb-5 text-[34px] leading-[1.08] font-serif font-normal tracking-tight text-ink sm:text-[42px]">
							What&apos;s inside
						</h2>
						<p className="text-[17px] leading-relaxed text-ink-secondary">
							Three things, built to help you find exactly who or
							what you&apos;re looking for.
						</p>
					</div>
					<div className="grid grid-cols-1 gap-8 border-t border-border pt-10 sm:grid-cols-3 sm:gap-6">
						{inside.map((o) => (
							<div
								key={o.title}
								className="border-border pr-6 sm:border-r sm:last:border-r-0"
							>
								<h3 className="mb-2 text-[16.5px] font-serif font-normal tracking-tight text-ink">
									{o.title}
								</h3>
								<p className="text-sm leading-relaxed text-ink-muted">
									{o.body}
								</p>
							</div>
						))}
					</div>
					<p className="mt-9 max-w-[700px] text-sm text-ink-faint">
						All of it requires signing in with a UCLA Google account.
						There&apos;s no application, and it&apos;s open to every
						UCLA student, founder, organization, and startup.
					</p>
				</Reveal>
			</section>

			<section id="join" className="bg-surface px-6 py-16 sm:px-10 sm:py-20">
				<div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 sm:px-4 lg:grid-cols-2 lg:gap-16">
					<Reveal>
						<h2 className="mb-4 text-2xl font-serif font-normal tracking-tight text-ink">
							Get on the list
						</h2>
						<p className="mb-6 text-base leading-relaxed text-ink-secondary">
							The portal is in the works. Tell us about yourself now,
							including what you&apos;re building or what you&apos;re
							looking for, and we&apos;ll have your profile ready as
							soon as sign-in goes live.
						</p>
						<p className="text-sm text-ink-faint">
							No application and no admission round. Open to every
							UCLA student, founder, organization, and startup.
						</p>
					</Reveal>

					<Reveal delay={100}>
						<div className="border border-border bg-bg p-6 sm:p-10">
							<PreventDefaultForm className="flex flex-col gap-4.5">
								<div>
									<Label>Full Name</Label>
									<TextInput type="text" placeholder="Jane Bruin" />
								</div>
								<div>
									<Label>UCLA Email</Label>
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
									className="mt-1.5 cursor-pointer border-none bg-ink px-6 py-3.5 text-[14.5px] font-bold text-bg transition-opacity hover:opacity-85"
								>
									Get Early Access
								</button>
							</PreventDefaultForm>
						</div>
					</Reveal>
				</div>
			</section>

			<CtaSection
				heading="Want to go deeper?"
				description="Apply to the Fall Intern Class, a selective quarter running the organization itself."
				actions={<LightButton href="/intern">Apply to Intern Class</LightButton>}
			/>
		</>
	);
}
