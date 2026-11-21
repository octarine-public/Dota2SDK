// AUTO-GENERATED - do not edit.
/**
 * Shapeshift: Lycan turns into a wolf, a moment stunned in the change, and runs at `speed` with
 * critical strikes for `duration`: a buff of the fight he starts.
 */
declare class lycan_shapeshift extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_lycan_shapeshift"
	public IsBuff(): this is IBuff
	/** Its speed takes him into the fight: cast as it begins. */
	public get IsCombatBuff(): boolean
	public GetBaseSpeedForLevel(level: number): number
}
