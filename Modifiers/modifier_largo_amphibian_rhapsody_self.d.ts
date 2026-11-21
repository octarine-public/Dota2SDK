// AUTO-GENERATED - do not edit.
/** Amphibian Rhapsody on Largo: its beat as the server keeps it (`BeatAt`). */
declare class modifier_largo_amphibian_rhapsody_self extends Modifier {
	/**
	 * The game time of a beat of the rhapsody, as the server shows it (its fade time): the next,
	 * moving on to the one after a quarter of a beat past it. The beats go one every
	 * `rhythm_interval` from it, not from the moment the rhapsody came on.
	 */
	public get BeatAt(): number
	public get IsPurgable(): boolean
}
