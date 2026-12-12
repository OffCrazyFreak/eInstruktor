import { Link } from "@tanstack/react-router";
import { Cloud, LogOut } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import LevelForm from "@/components/custom/app-shell/level-form";
import PageShell from "@/components/custom/layout/page-shell";
import { Button } from "@/components/ui/button";
import DeleteAccountDialog from "@/features/account/components/delete-account-dialog";
import ReminderForm from "@/features/account/components/reminder-form";
import useDeleteAccount from "@/features/account/hooks/use-delete-account";
import { NO_CAPTURE_CLASS } from "@/lib/analytics/posthog-config";
import type { IViewer } from "@/lib/auth/auth-status-context";
import useSignOut from "@/lib/auth/use-sign-out";
import { cn } from "@/lib/utils";

interface IAccountPageProps {
	viewer: IViewer;
}

function section(name: string, title: string, children: ReactNode) {
	const id = `account-${name}`;

	return (
		<section
			aria-labelledby={id}
			className="rounded-[0.9rem] border border-border bg-card p-4"
		>
			<h2 id={id} className="font-serif text-xl">
				{title}
			</h2>
			{children}
		</section>
	);
}

export default function AccountPage({ viewer }: IAccountPageProps) {
	const t = useTranslations("account");
	const signOut = useSignOut();
	const deletion = useDeleteAccount();

	return (
		<PageShell>
			<h1 className="font-serif text-3xl leading-tight">{t("title")}</h1>

			<div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1.1fr] lg:items-start">
				<div className="space-y-4">
					<section
						aria-label={t("identity.label")}
						className={cn(
							"rounded-[0.9rem] bg-brand p-4 text-[#eaf3ff] dark:ring-1 dark:ring-white/15",
							NO_CAPTURE_CLASS,
						)}
					>
						<div className="flex items-center gap-4">
							<span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-white/15 font-serif text-2xl text-white">
								{viewer.image ? (
									<img
										src={viewer.image}
										alt=""
										referrerPolicy="no-referrer"
										className="size-full object-cover"
									/>
								) : (
									viewer.name.trim().charAt(0).toUpperCase()
								)}
							</span>
							<span className="min-w-0">
								<span className="block truncate text-[1.1rem] font-semibold text-white">
									{viewer.name}
								</span>
								<span className="block truncate text-[0.9rem] text-[#eaf3ff]/80">
									{viewer.email}
								</span>
							</span>
						</div>

						<p className="mt-4 flex gap-3 border-t border-white/15 pt-4 text-[0.95rem] leading-relaxed">
							<Cloud
								className="mt-1 size-5 shrink-0 text-[#00aef3]"
								aria-hidden="true"
							/>
							{t("identity.description")}
						</p>
					</section>

					{section(
						"podsjetnik",
						t("reminders.title"),
						<>
							<p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">
								{t("reminders.description")}
							</p>
							<ReminderForm />
						</>,
					)}

					{section(
						"odjava",
						t("signOut.title"),
						<>
							<p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">
								{t("signOut.description")}
							</p>
							<Button
								type="button"
								variant="outline"
								onClick={() => signOut()}
								className="mt-4 h-12 w-full rounded-full text-[0.98rem] font-semibold sm:w-auto sm:px-6"
							>
								<LogOut className="size-4" aria-hidden="true" />
								{t("signOut.button")}
							</Button>
						</>,
					)}
				</div>

				<div className="space-y-4">
					{section(
						"priprema",
						t("preparation.title"),
						<>
							<p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">
								{t("preparation.description")}
							</p>
							<LevelForm className="mt-4" />
						</>,
					)}

					{section(
						"brisanje-računa", // The id of the section, kept as it was. i18n-ignore
						t("deletion.title"),
						<>
							<p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">
								{t.rich("deletion.description", {
									link: (chunks) => (
										<Link
											to="/pravila-privatnosti"
											className="font-medium text-ocean underline underline-offset-2 dark:text-[#4cc2ff]"
										>
											{chunks}
										</Link>
									),
								})}
							</p>
							<div className="mt-4">
								<DeleteAccountDialog
									pending={deletion.pending}
									failed={deletion.failed}
									onConfirm={deletion.confirm}
								/>
							</div>
						</>,
					)}
				</div>
			</div>
		</PageShell>
	);
}
