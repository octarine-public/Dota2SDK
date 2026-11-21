// AUTO-GENERATED - do not edit.
/**
 * Scarab Metabolism while Nyx Assassin takes no damage: `bonus_movement_speed` speed and
 * `health_regen_pct` / `mana_regen_pct` percent of max health and mana a second, times Burrow's
 * `scarab_metabolism_multiplier` while burrowed and its own `multiplier` otherwise.
 */
declare class modifier_nyx_assassin_scarab_metabolism extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public get IsPurgable(): boolean
	public IsBuff(): this is IBuff
}
