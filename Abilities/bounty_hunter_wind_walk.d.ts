// AUTO-GENERATED - do not edit.
/**
 * Shadow Walk: Bounty Hunter fades for `fade_time` and walks hidden and faster until he attacks or
 * casts. The attack that ends it stuns its target (`stun_duration`). A spell or an item cast ends
 * it with no stun, during the fade too, as Shuriken Toss, Blink Dagger and Scythe of Vyse do; Track
 * does not (`KeepsInvisibility`). An attack landing in the fade neither ends it nor stuns; the next
 * one after the fade does.
 */
declare class bounty_hunter_wind_walk extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_bounty_hunter_wind_walk"
	public IsBuff(): this is IBuff
	public get IsInvisibility(): boolean
	/**
	 * Cast as the fight begins: Bounty Hunter walks in hidden and faster, and his first attack
	 * stuns.
	 */
	public get IsCombatBuff(): boolean
	public get RevealStunDuration(): number
	public GetBaseActivationDelayForLevel(level: number): number
	/** Shadow Walk's own effect ends the fade, to the tick. */
	public get FadeLag(): number
	/**
	 * With its talent he takes `damage_reduction_pct` percent less of every blow while hidden: a
	 * barrier with no end taking that share (`BarrierShare`); none without it.
	 */
	public BarrierOn(_target: Unit): number
	public get BarrierShare(): number
	/** Hidden, he walks `bonus_move_speed_pct` percent faster. */
	public SpeedsUp(caster: Unit): number
}
