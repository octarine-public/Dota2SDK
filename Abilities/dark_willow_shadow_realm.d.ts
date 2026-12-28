// AUTO-GENERATED - do not edit.
declare class dark_willow_shadow_realm extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_dark_willow_shadow_realm_buff"
	public IsBuff(): this is IBuff
	public GetBaseDamageForLevel(level: number): number
	/** Its attacks reach `attack_range_bonus` farther: its fight starts that far out. */
	public get AttackRangeBonus(): number
	/**
	 * In the realm Dark Willow is immune to attacks, and neither an enemy nor an ally can target
	 * her: the game drops a cast ordered at her.
	 */
	public get AppliesUnitState(): bigint
	/** The states are Dark Willow's own. */
	public get StatesOnCaster(): boolean
	/** She is in the realm `fade_time` after the cast. */
	public GetBaseActivationDelayForLevel(level: number): number
	/** Her fade into the realm dodges the projectiles flying at her. */
	public get Disjoints(): boolean
	/** The dodge comes as the fade ends: `fade_time` after the cast. */
	public get DisjointDelay(): number
}
