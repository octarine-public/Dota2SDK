// AUTO-GENERATED - do not edit.
/**
 * Heavenly Grace: Omniknight blesses a hero of his side, himself too, with magic resistance and
 * health regeneration for `duration`. A buff cast at a unit of his side; a hero who has it already
 * wears `BuffModifierName`.
 */
declare class omniknight_martyr extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_omniknight_martyr"
	public IsBuff(): this is IBuff
	/** The unit it is cast at is immune to debuffs. */
	public get AppliesUnitState(): bigint
}
