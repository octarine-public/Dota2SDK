// AUTO-GENERATED - do not edit.
/**
 * Brilliance Aura as the Dark Carnival plays it: cast at an allied hero, it gives it
 * `mana_amount` mana at once.
 */
declare class crystal_maiden_brilliance_aura_dc extends Ability implements IManaRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public GetManaRestore(_target: Unit): number
	public IsManaRestore(): this is IManaRestore<Unit>
}
