// AUTO-GENERATED - do not edit.
/**
 * Cold Snap: every hurt of more than `damage_trigger` another unit deals its bearer freezes it anew,
 * once a `freeze_cooldown`: `freeze_damage` and a stun of `freeze_duration`.
 */
declare class modifier_invoker_cold_snap extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** Notes that it froze its bearer at the game time `time`. */
	public Froze(time: number): void
	/** The freezes the hurts on their way to its bearer (`Unit.HurtsAhead`) set off as they land. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
}
