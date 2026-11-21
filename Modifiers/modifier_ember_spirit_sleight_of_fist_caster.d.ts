// AUTO-GENERATED - do not edit.
/**
 * Ember Spirit in Sleight of Fist: his attacks deal `bonus_hero_damage` more to heroes, and
 * `creep_damage_penalty` percent more (less when negative) to other units.
 */
declare class modifier_ember_spirit_sleight_of_fist_caster extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public get IsPurgable(): boolean
	public IsBuff(): this is IBuff
}
