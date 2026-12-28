// AUTO-GENERATED - do not edit.
/**
 * Pierce the Veil: Muerta turns into a spirit for `duration` once her `transform_duration` is
 * over. No physical damage lands on her, and her attacks deal magical damage. Cast at nothing.
 */
declare class muerta_pierce_the_veil extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_muerta_pierce_the_veil_buff"
	public IsBuff(): this is IBuff
	/** Her spirit form takes no physical damage; spells land on her as before. */
	public GuardsDamageOf(type: DAMAGE_TYPES): boolean
	/** The form comes once she has transformed: `transform_duration` after the cast. */
	public get StateDelay(): number
	/** Her spirit form's magical attacks serve a fight she starts. */
	public get IsCombatBuff(): boolean
	/** Its cast lays a basic dispel on Muerta. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/** The dispel comes as the cast goes off, ahead of her spirit form (`StateDelay`). */
	public DispelDelay(_target: Unit): number
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
}
