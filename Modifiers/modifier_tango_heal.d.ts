// AUTO-GENERATED - do not edit.
/**
 * A Tango's regeneration: `health_regen` health a second of the tango eaten - a shared one's
 * kept after the tango is gone, Tango's own when the SDK never saw it.
 */
declare class modifier_tango_heal extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public get IsPurgable(): boolean
	public IsBuff(): this is IBuff
	public GetTexturePath(): string
}
