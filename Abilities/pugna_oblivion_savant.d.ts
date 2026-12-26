// AUTO-GENERATED - do not edit.
/**
 * Oblivion Savant, Pugna's innate: his casts leave his channel going (`Unit.CastsIgnoreChanneling`).
 * With Aghanim's Scepter it holds charges: while one is left, the cooldown of each spell of his is
 * cut to `RecastDelay` (`modifier_pugna_oblivion_savant_recast`), and a cast of a spell so cut
 * spends a charge.
 */
declare class pugna_oblivion_savant extends Ability {
	public get ShouldBeDrawable(): boolean
	/** Seconds a spell's cooldown is cut to while a charge is left: `recast_min_cooldown`, Scepter only. */
	public get RecastDelay(): number
}
