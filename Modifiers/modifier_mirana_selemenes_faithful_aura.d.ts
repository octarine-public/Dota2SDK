// AUTO-GENERATED - do not edit.
/** Selemene's Faithful on Mirana herself, there from the start: it tells the stars her arrows call down. */
declare class modifier_mirana_selemenes_faithful_aura extends Modifier {
	public get IsPurgable(): boolean
	/**
	 * With Aghanim's Scepter the star of Starstorm her arrow calls down on `victim` once it flies
	 * within `scepter_radius` of it: the whole damage, `HomingTime` after the arrow came that near.
	 * Of several arrows only the first calls stars. An arrow that may strike another unit before
	 * it comes that near counts at the highest roll alone.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
