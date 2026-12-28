// AUTO-GENERATED - do not edit.
declare class ember_spirit_sleight_of_fist extends Ability implements INuke {
	/** Each strike is an attack of Ember Spirit's. */
	public get StrikesAsAttack(): boolean
	/**
	 * Cast the way Ember Spirit stands while he bears `modifier_ember_spirit_fire_remnant`
	 * (`Ability.RequiresFacing`).
	 */
	public get RequiresFacing(): boolean
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/** While he strikes Ember Spirit is invulnerable. */
	public get AppliesUnitState(): bigint
	/** The invulnerability is Ember Spirit's own. */
	public get StatesOnCaster(): boolean
	/** With nobody to strike where it is cast it leaves him as he is. */
	public get NeedsAnchor(): boolean
	/** He comes back where he cast it, wherever he is set down meanwhile. */
	public get KeepsCourse(): boolean
	/**
	 * For Ember Spirit himself: an `attack_interval` for each unit he strikes cast at his spot
	 * (`StatesSpotOf`), none without one; for another unit as the base says.
	 */
	public GetAppliedDuration(target: Unit): number
	/**
	 * Where to cast it for Ember Spirit's invulnerability, which lasts only while he strikes:
	 * toward the enemy within cast range and radius with the most units it strikes round it, no
	 * farther than the cast range. `undefined` with none within reach.
	 */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/**
	 * Ember Spirit's attack at the roll `context` asks for, the lowest with none named, and
	 * `bonus_hero_damage` at a hero.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
}
