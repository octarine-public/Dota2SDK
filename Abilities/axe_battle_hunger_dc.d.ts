// AUTO-GENERATED - do not edit.
/**
 * Battle Hunger as the Dark Carnival plays it: the allied unit it is cast on heals
 * `heal_per_second` for `duration` under `modifier_axe_battle_hunger_dc`, and its attacks steal
 * `lifesteal_percent` of their damage while that lasts.
 */
declare class axe_battle_hunger_dc extends Ability implements IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public readonly HealthRestoreModifierName = "modifier_axe_battle_hunger_dc"
	/** `heal_per_second` for each second of `duration`; the lifesteal is not counted. */
	public GetHealthRestore(_target: Unit): number
	public IsHealthRestore(): this is IHealthRestore<Unit>
}
