// AUTO-GENERATED - do not edit.
declare class centaur_stampede extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_centaur_stampede"
	public IsBuff(): this is IBuff
	/**
	 * Its haste takes Centaur into the fight and its trample slows whom he runs through: cast as
	 * the fight begins, not once he is in it.
	 */
	public get IsCombatBuff(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** What running through a unit deals it: `base_damage` and `strength_damage` times Centaur's strength. */
	public get TrampleDamage(): number
	/** Whether the cast that began at the game time `castAt` has trampled `unit`: each does once. */
	public HasTrampled(unit: Unit, castAt: number): boolean
	/** With Aghanim's Scepter the stampede lets its allies path through everything; without it the slow applies no state. */
	public get AppliesUnitState(): bigint
	/** He runs as fast as a unit may while it lasts: the data names no speed. */
	public SpeedsUp(caster: Unit): number
}
