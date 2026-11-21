// AUTO-GENERATED - do not edit.
/**
 * Liquid Courage while it runs (for `trigger_duration` after Brewmaster takes `damage_threshold`
 * damage, or drunk with Aghanim's Shard): the speed the game sends, `status_resist` percent status
 * resistance and, from the shard's drink, `max_hp_regen` percent of max health a second.
 */
declare class modifier_brewmaster_liquid_courage_passive extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public get IsPurgable(): boolean
	public IsBuff(): this is IBuff
}
