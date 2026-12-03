import Link from "next/link";
import { SITE } from "@/content/site";
import { SERVICES } from "@/content/services";
import { NAV_LINKS } from "@/content/nav";

export function Footer() {
	return (
		<footer className="bg-ink px-[6vw] py-16 text-paper">
			<div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-4">
				<div>
					<p className="font-display text-2xl font-black uppercase">
						Bastuku<span className="text-lime">.</span>
					</p>
					<p className="mt-4 font-body text-sm leading-relaxed text-paper/65">
						Logistics and supply solutions in {SITE.city}, {SITE.country}, since {SITE.foundedYear}.
					</p>
				</div>

				<nav aria-label="Footer">
					<h2 className="font-mono text-xs uppercase tracking-wider text-lime">Company</h2>
					<ul className="mt-4 flex flex-col gap-2">
						{NAV_LINKS.map((l) => (
							<li key={l.href}>
								<Link href={l.href} className="font-body text-sm text-paper/65 hover:text-paper">
									{l.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<nav aria-label="Services">
					<h2 className="font-mono text-xs uppercase tracking-wider text-lime">Services</h2>
					<ul className="mt-4 flex flex-col gap-2">
						{SERVICES.map((s) => (
							<li key={s.slug}>
								<Link
									href={`/services/${s.slug}`}
									className="font-body text-sm text-paper/65 hover:text-paper"
								>
									{s.name}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<div>
					<h2 className="font-mono text-xs uppercase tracking-wider text-lime">Contact</h2>
					<ul className="mt-4 flex flex-col gap-2 font-body text-sm text-paper/65">
						<li>
							<address className="not-italic leading-relaxed">
								{SITE.building}, {SITE.unit}
								<br />
								{SITE.street}, {SITE.city}
							</address>
						</li>
						<li>
							<a href={`tel:${SITE.phoneE164}`} className="hover:text-paper">
								{SITE.phoneDisplay}
							</a>
						</li>
						<li>
							<a href={`tel:${SITE.phone2E164}`} className="hover:text-paper">
								{SITE.phone2Display}
							</a>
						</li>
						<li>
							<a href={`mailto:${SITE.email}`} className="hover:text-paper">
								{SITE.email}
							</a>
						</li>
						<li>
							<a
								href={SITE.facebook}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 hover:text-paper"
							>
								<svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
									<path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4V10.5H8v3h2.5V21h3Z" />
								</svg>
								Facebook
							</a>
						</li>
					</ul>
				</div>
			</div>

			<div className="mx-auto mt-12 max-w-6xl border-t border-paper/15 pt-8 text-center font-body text-sm text-paper/50">
				© {SITE.foundedYear}–{new Date().getFullYear()} {SITE.legalName}. All rights reserved.
			</div>
		</footer>
	);
}
