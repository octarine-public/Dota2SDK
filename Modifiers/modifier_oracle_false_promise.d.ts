// AUTO-GENERATED - do not edit.
/**
 * False Promise: the damage and the heals its bearer takes are held back, and what the damage is more
 * comes on it at once as the promise ends.
 */
declare class modifier_oracle_false_promise extends Modifier implements IBuff {
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * Damage held back so far beyond the heals held, as the ring on the bearer shows it: half its maximum
	 * health for that much and any more.
	 */
	public get DamageHeld(): number
	/** Notes the size of the ring on the bearer. */
	public Rings(size: number): void
	/** The damage held back, all at once as the promise ends, past every resistance and shield. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public PreventsDeath(_damageType: DAMAGE_TYPES): boolean
	public get IsPurgable(): boolean
}
