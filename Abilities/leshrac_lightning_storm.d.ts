// AUTO-GENERATED - do not edit.
declare class leshrac_lightning_storm extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/** The bolt jumps on after its first strike, `jump_count` strikes in all. */
	public get JumpCount(): number
	/** The first strike comes `jump_delay` after the cast too. */
	public GetBaseActivationDelayForLevel(level: number): number
	public get JumpDelay(): number
	public get JumpRadius(): number
	/** Seconds between the single bolts Pulse Nova throws with its talent; 0 without it. */
	public get NovaBoltInterval(): number
	public GetBaseDamageForLevel(level: number): number
}
