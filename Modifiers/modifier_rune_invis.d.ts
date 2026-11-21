// AUTO-GENERATED - do not edit.
/**
 * The Invisibility Rune's invisibility, broken by attacking or by using an ability or item.
 * Picked up from a rune, it gives its parent Disguise (`modifier_smoke_of_deceit`) at
 * {@link DisguiseAt} unless an enemy hero is near it then.
 */
declare class modifier_rune_invis extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public get ForceVisible(): boolean
	/** Game time its fade into invisibility ends: `CreationTime` plus the fade time the game sends. */
	public get DisguiseAt(): number
	public GetTexturePath(small?: boolean): string
	public get IsPurgable(): boolean
}
