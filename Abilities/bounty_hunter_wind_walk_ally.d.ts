// AUTO-GENERATED - do not edit.
/**
 * Shadow Walk on an ally - Aghanim's Shard: an allied hero, never Bounty Hunter himself; the game
 * turns an order at him down.
 */
declare class bounty_hunter_wind_walk_ally extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_bounty_hunter_wind_walk"
	public IsBuff(): this is IBuff
	/** The ally fades out of sight, `fade_time` after the cast. */
	public get IsInvisibility(): boolean
	/** It leaves Bounty Hunter's own Shadow Walk on ("Does not break Bounty Hunter's invisibility"). */
	public get KeepsInvisibility(): boolean
	public GetBaseActivationDelayForLevel(level: number): number
	/** Shadow Walk's own effect ends the fade, to the tick. */
	public get FadeLag(): number
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
