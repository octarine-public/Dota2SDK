// AUTO-GENERATED - do not edit.
/**
 * Broodmother's webs on an enemy in them: its health restoration cut by `degen` percent while she
 * is in her webs herself, but not at its fountain. The game wants her in the same patch of webs;
 * which patch is hers is not read here.
 */
declare class modifier_broodmother_spin_web_degen extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public get IsPurgable(): boolean
}
