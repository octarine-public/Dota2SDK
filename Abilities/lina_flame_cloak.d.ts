// AUTO-GENERATED - do not edit.
declare class lina_flame_cloak extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_lina_flame_cloak"
	public IsBuff(): this is IBuff
	/**
	 * The cloak takes `magic_resistance` percent off every magical blow while it lasts: a barrier with
	 * no end taking that share (`BarrierShare`).
	 */
	public BarrierOn(_target: Unit): number
	public get BarrierType(): DAMAGE_TYPES
	public get BarrierShare(): number
}
