// AUTO-GENERATED - do not edit.
/**
 * Heavy Blade's Cleanse: a basic dispel of every unit, ally and enemy, within `radius` of the point
 * it is cast at - its bearer's among them when cast at his own spot; its attacks burn `damage`
 * percent of the target's maximum mana as magical damage.
 */
declare class item_heavy_blade extends Item {
	/** Its cast at its bearer's spot lays a basic dispel on him. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
