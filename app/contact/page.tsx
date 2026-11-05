import { Hero } from "@/components/hero";
import { PreventDefaultForm } from "@/components/prevent-default-form";
import { Label, TextInput, TextArea, Select } from "@/components/form-field";
import { basePath } from "@/lib/base-path";

const contacts = [
	{
		label: "General Inquiries",
		value: "hello@bruinstartups.org",
		href: "mailto:hello@bruinstartups.org",
	},
	{
		label: "Partnerships",
		value: "partnerships@bruinstartups.org",
		href: "mailto:partnerships@bruinstartups.org",
	},
	{
		label: "Instagram",
		value: "@bruinstartups",
		href: "https://instagram.com",
	},
];

export default function Contact() {
	return (
		<>
		<Hero
			image={{
				src: `${basePath}/ucla-field.jpg`,
				alt: "UCLA campus field",
			}}
			heading="Get in touch."
		/>

		<section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 pt-16 pb-16 sm:px-10 sm:pt-22 sm:pb-22.5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
			<div>
				<p className="mb-10 text-base leading-relaxed text-ink-secondary">
					Questions about the network, our programs, the intern class, or
					partnerships. We&apos;d love to hear from you.
				</p>

				<div className="flex flex-col gap-6">
					{contacts.map((c) => (
						<div key={c.label} className="border-t border-border pt-5">
							<div className="mb-2 text-xs font-semibold text-ink-faint">
								{c.label}
							</div>
							<a
								href={c.href}
								className="text-[15.5px] font-semibold text-ink"
							>
								{c.value}
							</a>
						</div>
					))}
				</div>
			</div>

			<div className="border border-border bg-surface p-6 sm:p-10">
				<h2 className="mb-6 text-lg font-serif font-normal tracking-tight text-ink">Send a message</h2>
				<PreventDefaultForm className="flex flex-col gap-4.5">
					<div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2">
						<div>
							<Label>Name</Label>
							<TextInput type="text" placeholder="Your name" />
						</div>
						<div>
							<Label>Email</Label>
							<TextInput type="email" placeholder="you@email.com" />
						</div>
					</div>
					<div>
						<Label>I&apos;m reaching out about</Label>
						<Select>
							<option>Joining the Network</option>
							<option>Fall Intern Class</option>
							<option>Corporate Partnership</option>
							<option>Speaking / Mentorship</option>
							<option>Press</option>
							<option>Other</option>
						</Select>
					</div>
					<div>
						<Label>Message</Label>
						<TextArea placeholder="How can we help?" rows={5} />
					</div>
					<button
						type="submit"
						className="mt-1.5 cursor-pointer border-none bg-ink px-6 py-3.5 text-[14.5px] font-bold text-bg transition-opacity hover:opacity-85"
					>
						Send Message
					</button>
				</PreventDefaultForm>
			</div>
		</section>
		</>
	);
}
