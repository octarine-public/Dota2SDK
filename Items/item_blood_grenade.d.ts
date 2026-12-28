// AUTO-GENERATED - do not edit.
declare class item_blood_grenade extends Item implements INuke {
	public DamageTypeOf(): DAMAGE_TYPES
	/**
	 * Its burst deals `impact_damage` of magic to the enemies around the point and bleeds them, the
	 * debuff applied before the damage. The data names no damage type, so without this a role read
	 * off the data alone took it for a debuff.
	 */
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** The game times its flight rather than flies it: it lands a tick after a projectile would. */
	public FlightTo(distance: number, hull: number): number
	/**
	 * A circle, not a line: the grenade flies to the point it was cast at and bursts there. Read as
	 * a line, its flight would end a radius and the target's hull short of the point, and the burst
	 * would be expected before it comes.
	 */
	public get SkillShotType(): ESkillShotType
	public GetBaseDamageForLevel(level: number): number
	/**
	 * The units the grenade hits bleed `damage_over_time` each `tick_rate` for `debuff_duration`,
	 * the first a tick after it, the last as it ends; a second one renews the bleeding and
	 * leaves its ticks where they were.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** Any dispel stops its bleeding, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}
