// AUTO-GENERATED - do not edit.
declare class hoodwink_scurry extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_hoodwink_scurry_active"
	public IsBuff(): this is IBuff
	public GetBaseAOERadiusForLevel(level: number): number
	/** She runs `movement_speed_pct` percent faster, through units and trees. */
	public SpeedsUp(caster: Unit): number
}
