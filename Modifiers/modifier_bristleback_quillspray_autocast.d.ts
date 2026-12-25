// AUTO-GENERATED - do not edit.
/** Bristleback's own while he has Quill Spray, which it casts as it is ready with its autocast on. */
declare class modifier_bristleback_quillspray_autocast extends Modifier {
	/**
	 * The sprays autocast as Quill Spray comes off cooldown, then one each cooldown, as long as
	 * Bristleback can cast and his mana pays for them; one that has left him is its own threat.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
