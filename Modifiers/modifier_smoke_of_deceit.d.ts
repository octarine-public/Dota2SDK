// AUTO-GENERATED - do not edit.
/**
 * Disguise: invisibility true sight does not pierce, broken by attacking or by coming within
 * {@link VisibilityRadius} of an enemy hero or tower. Smoke of Deceit gives it, and so does the
 * Invisibility Rune once its fade ends, without the speed bonus.
 */
declare class modifier_smoke_of_deceit extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public get ForceVisible(): boolean
	/**
	 * Distance to an enemy hero or tower that breaks it, as the game sends it: Smoke of Deceit's
	 * `visibility_radius`.
	 */
	public get VisibilityRadius(): number
	public IsBuff(): this is IBuff
	public GetTexturePath(): string
	public get IsPurgable(): boolean
}
