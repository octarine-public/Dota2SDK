// AUTO-GENERATED - do not edit.
/**
 * Soulbind on a bound unit: it takes `bonus_reflected_spell_damage` percent more damage
 * (`INCOMING_DAMAGE_PERCENTAGE`), none more of an attack's.
 */
declare class modifier_grimstroke_soul_chain extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public get IsPurgable(): boolean
	public IsDebuff(): this is IDebuff
}
