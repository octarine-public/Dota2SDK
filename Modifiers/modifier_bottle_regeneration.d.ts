// AUTO-GENERATED - do not edit.
/**
 * Bottle's restoration: `health_restore` health and `health_restore_pct` percent of its parent's
 * maximum health, spread over its duration.
 */
declare class modifier_bottle_regeneration extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public get IsPurgable(): boolean
	public IsBuff(): this is IBuff
}
