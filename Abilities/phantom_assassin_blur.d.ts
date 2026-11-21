// AUTO-GENERATED - do not edit.
/**
 * Blur, Phantom Assassin's innate, cast at nothing: she fades `fade_duration` after the cast and
 * stays invisible for `duration`, faster by `active_movespeed_bonus` and hidden from True Sight
 * outside `radius` of the enemy heroes - one within it shows her, untargetable, and ends it by
 * staying there; her attacks end it while `break_on_attack` is 1.
 */
declare class phantom_assassin_blur extends Ability {
	public readonly Index: number
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	public get ShouldBeDrawable(): boolean
	public get IsInvisibility(): boolean
	/** The enemy heroes within it end the invisibility. */
	public GetBaseAOERadiusForLevel(level: number): number
	public get RevealedWithin(): number
	/** Phantom Assassin fades `fade_duration` after the cast. */
	public GetBaseActivationDelayForLevel(level: number): number
	/** Blurred, Phantom Assassin is immune to attacks and no enemy can target her. */
	public get AppliesUnitState(): bigint
	/** The states are Phantom Assassin's own. */
	public get StatesOnCaster(): boolean
	/** The immunity comes as the cast goes off; the fade (`ActivationDelay`) is the invisibility's. */
	public get StateDelay(): number
}
