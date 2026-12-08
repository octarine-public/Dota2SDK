// AUTO-GENERATED - do not edit.
declare class modifier_jakiro_liquid_ice_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * `bonus_instance_damage_from_other_abilities` on each hit of its caster's: an attack, or an
	 * ability of it that may set others off (`DOTA_ABILITY_BEHAVIOR_DONT_PROC_OTHER_ABILITIES`).
	 */
	public BlowAddedOn(source: Unit, inflictor: Nullable<Ability>): number
}
