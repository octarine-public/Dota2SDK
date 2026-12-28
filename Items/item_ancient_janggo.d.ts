// AUTO-GENERATED - do not edit.
declare class item_ancient_janggo extends Item {
	/** Name of the buff Drum of Endurance's active gives: `modifier_item_ancient_janggo_active`. */
	public static readonly ModifierName: string
	/** Name of the modifier of Drum of Endurance's aura: `modifier_item_ancient_janggo_aura`. */
	public static readonly AuraModifierName: string
	public CanBeCasted(bonusMana?: number): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** Its active quickens its bearer and the allies round him by `bonus_movement_speed_pct` percent. */
	public SpeedsUp(caster: Unit): number
}
