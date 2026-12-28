// AUTO-GENERATED - do not edit.
declare class juggernaut_omni_slash extends Ability {
	/** Each slash is an attack of Juggernaut's. */
	public get StrikesAsAttack(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** Juggernaut slashes invulnerable and immune to spells for its `duration`. */
	public get AppliesUnitState(): bigint
	/** The states are Juggernaut's own, cast at an enemy (`StatesTargetOf`). */
	public get StatesOnCaster(): boolean
	/** A slash (`TickBonus`) at the roll `context` asks for, the lowest with none named. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** A slash of `raw` strikes as his attack does: through the target's armor and blocks. */
	public DamageOf(raw: number, target: Unit, context?: IDamageContext, _type?: DAMAGE_TYPES): number
	/** A slash: Juggernaut's attack at the roll `strength` and `bonus_damage`. */
	public TickBonus(target: Unit, strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * The slashes after the first, the blow, at a unit alone near: one each attack of Juggernaut
	 * `attack_rate_multiplier` times faster, over `duration`. The bonus attack speed of the slash
	 * and Blade Dance's critical strikes are not weighed.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
