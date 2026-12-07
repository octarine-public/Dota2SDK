// AUTO-GENERATED - do not edit.
/** The buff Largo plays his songs under while the ult is on; its fade time paces the beat windows. */
declare class modifier_largo_amphibian_rhapsody_self extends Modifier {
	/**
	 * Game time the strum window of the next beat opens (the fade time): half the grace before
	 * the beat, set when the previous window closes. -1 before the first song and from a strum
	 * until its window closes. Not the beat itself: see `largo_amphibian_rhapsody.FromBeat`.
	 */
	public get NextWindowAt(): number
	public get IsPurgable(): boolean
}
