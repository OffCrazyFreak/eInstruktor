interface IReminderNoticeProps {
	text: string;
}

export default function ReminderNotice({ text }: IReminderNoticeProps) {
	return (
		<p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
			{text}
		</p>
	);
}
