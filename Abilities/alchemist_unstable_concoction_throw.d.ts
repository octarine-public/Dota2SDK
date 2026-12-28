// AUTO-GENERATED - do not edit.
declare class alchemist_unstable_concoction_throw extends Ability {
	/** The game sends its projectile past any dodge. */
	public get Disjointable(): boolean
	public get ProjectileAttachment(): string
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The brew's damage as the throw leaves Alchemist's hand, brewed on through its cast point; that
	 * of the brew thrown while it flies.
	 */
	public GetRawDamage(_target: Unit): number
	/**
	 * The brew's damage type (`alchemist_unstable_concoction`), physical, so armor cuts it: the
	 * damage is the brew's, and the throw's data gives none.
	 */
	public DamageTypeOf(data: AbilityData): DAMAGE_TYPES
	public get AppliesUnitState(): bigint
	/** The brew's, which stuns: the throw's data marks nothing. */
	public DispellableOf(data: AbilityData): SPELL_DISPELLABLE_TYPES
}
