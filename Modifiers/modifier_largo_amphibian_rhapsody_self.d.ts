// AUTO-GENERATED - do not edit.
/** The buff Largo plays his songs under while the ult is on; its fade time paces the beat windows. */
declare class modifier_largo_amphibian_rhapsody_self extends Modifier {
	/**
	 * Game time the strum window of the next beat opens (the fade time): half the grace before
	 * the beat, set when the previous window closes. -1 before the first song and from a strum
	 * until its window closes. Not the beat itself: see `largo_amphibian_rhapsody.FromBeat`.
	 */
	public get NextWindowAt(): number
	/**
	 * The strums of Fight Song that may come at `victim` in its radius, one a beat. Largo chooses his
	 * song each beat, so they count at the highest roll alone; before the first song, which he plays
	 * when he likes, there is no beat to tell.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
