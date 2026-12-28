// AUTO-GENERATED - do not edit.
/**
 * Mana Void: `mana_void_damage_per_mana` for each point of mana its target lacks, to the target and
 * to every enemy within `mana_void_aoe_radius` of it; the target alone is stunned, for
 * `mana_void_ministun`.
 */
declare class antimage_mana_void extends Ability implements INuke {
	/** Its ministun, too short for a disable of its own (`AppliesUnitState`). */
	public get HitUnitState(): bigint
	/** The ministun on the unit it is cast at; none on one beside it. */
	public StatesOnAt(target: Unit, time: number): bigint
	public IsNuke(): this is INuke
	/**
	 * Its damage grows with the mana the target lacks: what it is for is the kill. At a target with
	 * full mana it deals none and only stuns, for about 0.3 s.
	 */
	public get IsFinisher(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** By the mana of the unit it is cast at, for one beside that unit too. */
	public GetRawDamage(target: Unit): number
	/** A strong dispel takes off its ministun, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}
