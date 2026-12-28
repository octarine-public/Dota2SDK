// AUTO-GENERATED - do not edit.
declare class kez_raptor_dance extends Ability {
	/** `lifesteal_pct` percent of what it deals a hero, `lifesteal_from_creeps` off a creep. */
	public HealFromBlow(healed: Unit, target: Unit, damage: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** As the dance starts Kez is invulnerable for a moment. */
	public get AppliesUnitState(): bigint
	/** The invulnerability is Kez's own. */
	public get StatesOnCaster(): boolean
	/** The invulnerability comes as the cast point begins, not as it ends. */
	public get StateDelay(): number
	public GetBaseDamageForLevel(level: number): number
	public GetRawDamage(target: Unit): number
	/** The first strike comes on the ability's first think after the cast point: as soon as the next tick. */
	public GetBaseActivationDelayForLevel(_level: number): number
	/** Seconds from one strike to the next: `strike_interval`, past which the next think strikes. */
	public get StrikePeriod(): number
	/** Each strike after the first looks for the units round Kez anew. */
	public get StrikesOnFor(): number
	/** Each strike after the first strikes as the first (`GetRawDamage`). */
	public TickBonus(target: Unit): number
	/** The strikes after the first, the blow: `strikes` in all, `StrikePeriod` apart. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** As its cast point begins, with the invulnerability, a basic dispel goes on Kez. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}
