// AUTO-GENERATED - do not edit.
declare class modifier_kunkka_tidebringer extends Modifier {
	/**
	 * Whether Kunkka's swing under way is a Tidebringer cast with autocast off: its attack
	 * animation carries the `tidebringer` activity, so the bonus counts on it.
	 */
	public get IsCastSwing(): boolean
	/**
	 * The cleave of Kunkka's next armed swing at another unit that catches `victim` within
	 * `horizon` seconds (`Unit.CleaveBlows`), `cleave_damage` percent of his attack: one swing a
	 * cooldown, with autocast on or the swing being the cast; none while he is broken.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public PostDataUpdate(): void
}
