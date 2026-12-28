// AUTO-GENERATED - do not edit.
/**
 * Vendetta: Nyx Assassin turns invisible at once (no fade) and walks faster until he attacks or
 * casts; the attack that ends it deals `bonus_damage` more and breaks the target. A spell cast ends
 * it with no bonus and no break: `modifier_nyx_assassin_vendetta_break` does not come on the
 * target.
 */
declare class nyx_assassin_vendetta extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_nyx_assassin_vendetta"
	public IsBuff(): this is IBuff
	public get IsInvisibility(): boolean
	/**
	 * Cast as the fight begins: Nyx walks in hidden and faster, and his first attack deals the
	 * bonus.
	 */
	public get IsCombatBuff(): boolean
	public get RevealBonusDamage(): number
	/**
	 * The attack that ends it, at the roll `context` asks for, the lowest with none named, and its
	 * pure bonus: the cast itself deals nothing. While it lasts his attack brings the bonus already.
	 */
	public GetDamage(target: Unit, context?: IDamageContext): number
	/** Hidden, he walks `movement_speed` percent faster. */
	public SpeedsUp(caster: Unit): number
}
