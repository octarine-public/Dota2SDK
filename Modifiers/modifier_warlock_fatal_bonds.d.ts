// AUTO-GENERATED - do not edit.
/**
 * Fatal Bonds: of what each unit bound by the same cast is dealt, before its own resistances,
 * `damage_share_percentage` percent is dealt to every other one of them, of the same kind of damage.
 */
declare class modifier_warlock_fatal_bonds extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** Its parent's shares of the hurts on their way to the units bound with it (`Unit.HurtsAhead`). */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
}
