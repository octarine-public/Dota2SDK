// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's Fate's Edict: the allied unit it is cast on takes `damage_reduction_pct`
 * percent less damage for `duration`, and none of Purifying Flames'. It disarms no one.
 */
declare class oracle_fates_edict_dc extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_oracle_fates_edict_dc"
	public IsBuff(): this is IBuff
	/** Less damage taken serves its bearer from the first blow of the fight. */
	public get IsCombatBuff(): boolean
}
