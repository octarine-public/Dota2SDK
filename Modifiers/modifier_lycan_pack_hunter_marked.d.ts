// AUTO-GENERATED - do not edit.
/**
 * Pack Hunter's mark on an enemy of Lycan: revealed, its stack count the number of Lycan's units
 * whose mark is on it. Each mark adds to their attacks on it (`modifier_lycan_pack_hunter`).
 */
declare class modifier_lycan_pack_hunter_marked extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public get IsPurgable(): boolean
	public IsDebuff(): this is IDebuff
	public GetTexturePath(): string
}
